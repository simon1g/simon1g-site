const MAX_BODY_BYTES = 4096;
const MAX_NAME_LENGTH = 32;
const MAX_MESSAGE_LENGTH = 500;
const RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000;
const MAX_SUBMISSIONS_PER_WINDOW = 3;
const MAX_ENTRIES = 100;
const MAX_STORED_ENTRIES = 10000;
const TURNSTILE_TIMEOUT_MS = 5000;
const TURNSTILE_VERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";

function jsonResponse(data, status = 200) {
    return new Response(JSON.stringify(data), {
        status,
        headers: {
            "Content-Type": "application/json; charset=utf-8",
            "Cache-Control": "no-store",
            "X-Content-Type-Options": "nosniff"
        }
    });
}

async function readBoundedBody(request) {
    const reader = request.body?.getReader();
    if (!reader) throw new Error("invalid_body");

    const chunks = [];
    let size = 0;
    while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        size += value.byteLength;
        if (size > MAX_BODY_BYTES) {
            await reader.cancel();
            throw new Error("body_too_large");
        }
        chunks.push(value);
    }

    const body = new Uint8Array(size);
    let offset = 0;
    for (const chunk of chunks) {
        body.set(chunk, offset);
        offset += chunk.byteLength;
    }

    try {
        return new TextDecoder("utf-8", { fatal: true }).decode(body);
    } catch {
        throw new Error("invalid_body");
    }
}

function validateEntry(value) {
    if (!value || typeof value !== "object" || Array.isArray(value)) return null;
    if (typeof value.name !== "string" || typeof value.message !== "string") return null;

    const name = value.name.normalize("NFC").trim();
    const message = value.message.replace(/\r\n?/g, "\n").normalize("NFC").trim();
    if (!name || !message) return null;
    if ([...name].length > MAX_NAME_LENGTH || [...message].length > MAX_MESSAGE_LENGTH) return null;
    const hasControlCharacters = (text, allowLineBreaks = false) => [...text].some((character) => {
        const code = character.codePointAt(0);
        return (code <= 0x1f && (!allowLineBreaks || (code !== 0x09 && code !== 0x0a))) || code === 0x7f;
    });
    if (hasControlCharacters(name) || hasControlCharacters(message, true)) return null;

    return { name, message };
}

async function verifyTurnstile(token, secret, address, hostname) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), TURNSTILE_TIMEOUT_MS);

    try {
        const response = await fetch(TURNSTILE_VERIFY_URL, {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body: new URLSearchParams({
                secret,
                response: token,
                remoteip: address
            }),
            signal: controller.signal
        });
        if (!response.ok) throw new Error(`Turnstile Siteverify returned ${response.status}`);

        const result = await response.json();
        if (typeof result.success !== "boolean") {
            throw new Error("Turnstile Siteverify returned an invalid response");
        }

        return result.success && result.hostname === hostname && result.action === "guestbook";
    } finally {
        clearTimeout(timeoutId);
    }
}

async function hashAddress(address, secret) {
    const encoder = new TextEncoder();
    const key = await crypto.subtle.importKey(
        "raw",
        encoder.encode(secret),
        { name: "HMAC", hash: "SHA-256" },
        false,
        ["sign"]
    );
    const digest = await crypto.subtle.sign("HMAC", key, encoder.encode(`guestbook-ip-hash:${address}`));
    return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

async function getEntries(env) {
    const { results } = await env.GUESTBOOK_DB.prepare(
        "SELECT id, name, message, created_at FROM guestbook_entries ORDER BY created_at DESC, id DESC LIMIT ?"
    ).bind(MAX_ENTRIES).all();
    return jsonResponse({
        entries: results,
        turnstileSiteKey: env.TURNSTILE_SITE_KEY || env.VITE_TURNSTILE_SITE_KEY || ""
    });
}

async function createEntry(request, env) {
    if (request.headers.get("Origin") !== new URL(request.url).origin) {
        return jsonResponse({ error: "origin" }, 403);
    }
    const mediaType = request.headers.get("Content-Type")?.split(";")[0].trim().toLowerCase();
    if (mediaType !== "application/json") {
        return jsonResponse({ error: "content_type" }, 415);
    }

    const contentLength = Number(request.headers.get("Content-Length"));
    if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
        return jsonResponse({ error: "body_too_large" }, 413);
    }

    let payload;
    try {
        payload = JSON.parse(await readBoundedBody(request));
    } catch (error) {
        return jsonResponse({ error: error.message === "body_too_large" ? "body_too_large" : "invalid_body" },
            error.message === "body_too_large" ? 413 : 400);
    }

    const entry = validateEntry(payload);
    if (!entry) return jsonResponse({ error: "invalid_entry" }, 400);

    if (!env.TURNSTILE_SECRET_KEY) {
        console.error("Guestbook Turnstile secret is not configured");
        return jsonResponse({ error: "turnstile_unavailable" }, 503);
    }
    if (typeof payload.turnstileToken !== "string" ||
        !payload.turnstileToken.trim() ||
        payload.turnstileToken.length > 2048) {
        return jsonResponse({ error: "turnstile_required" }, 400);
    }

    const address = request.headers.get("CF-Connecting-IP");
    if (!address) return jsonResponse({ error: "unavailable" }, 503);

    let turnstileValid;
    try {
        turnstileValid = await verifyTurnstile(
            payload.turnstileToken,
            env.TURNSTILE_SECRET_KEY,
            address,
            new URL(request.url).hostname
        );
    } catch (error) {
        console.error("Guestbook Turnstile verification error", error);
        return jsonResponse({ error: "turnstile_unavailable" }, 503);
    }
    if (!turnstileValid) return jsonResponse({ error: "turnstile_failed" }, 400);

    const now = Date.now();
    const cutoff = now - RATE_LIMIT_WINDOW_MS;
    const ipHashSecret = env.GUESTBOOK_IP_HASH_SECRET || env.TURNSTILE_SECRET_KEY;
    const ipHash = await hashAddress(address, ipHashSecret);

    await env.GUESTBOOK_DB.prepare(
        "DELETE FROM guestbook_rate_limits WHERE created_at <= ?"
    ).bind(cutoff).run();

    const rateLimit = await env.GUESTBOOK_DB.prepare(
        `INSERT INTO guestbook_rate_limits (ip_hash, created_at)
         SELECT ?, ?
         WHERE (SELECT COUNT(*) FROM guestbook_rate_limits WHERE ip_hash = ? AND created_at > ?) < ?`
    ).bind(ipHash, now, ipHash, cutoff, MAX_SUBMISSIONS_PER_WINDOW).run();

    if (rateLimit.meta.changes === 0) {
        return jsonResponse({ error: "rate_limited" }, 429);
    }

    const rateLimitId = rateLimit.meta.last_row_id;
    let result;
    try {
        result = await env.GUESTBOOK_DB.prepare(
            `INSERT INTO guestbook_entries (name, message, created_at)
             SELECT ?, ?, ? WHERE (SELECT COUNT(*) FROM guestbook_entries) < ?`
        ).bind(entry.name, entry.message, now, MAX_STORED_ENTRIES).run();
    } catch (error) {
        await env.GUESTBOOK_DB.prepare("DELETE FROM guestbook_rate_limits WHERE id = ?")
            .bind(rateLimitId).run().catch(() => {});
        throw error;
    }

    if (result.meta.changes === 0) {
        await env.GUESTBOOK_DB.prepare("DELETE FROM guestbook_rate_limits WHERE id = ?")
            .bind(rateLimitId).run().catch(() => {});
        return jsonResponse({ error: "unavailable" }, 503);
    }

    return jsonResponse({
        entry: { id: result.meta.last_row_id, ...entry, created_at: now }
    }, 201);
}

export async function onRequest({ request, env }) {
    if (!env.GUESTBOOK_DB) {
        return jsonResponse({ error: "unavailable" }, 503);
    }

    try {
        if (request.method === "GET") return await getEntries(env);
        if (request.method === "POST") return await createEntry(request, env);
        return jsonResponse({ error: "method_not_allowed" }, 405);
    } catch (error) {
        console.error("Guestbook API error", error);
        return jsonResponse({ error: "server_error" }, 500);
    }
}
