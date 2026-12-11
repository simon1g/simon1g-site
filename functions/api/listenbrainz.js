// "Now listening" endpoint, backed by ListenBrainz (public API, no key needed).
const LB_USER = "simon1g"; // <-- your ListenBrainz username (change if it differs)
const UPSTREAM_TIMEOUT_MS = 5000;

async function fetchWithTimeout(url) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), UPSTREAM_TIMEOUT_MS);
    try {
        return await fetch(url, { signal: controller.signal });
    } finally {
        clearTimeout(timeoutId);
    }
}

// Cover Art Archive fallback for listens without a matching iTunes result
function artworkFromCAA(info) {
    const mbid = info?.release_mbid;
    return mbid ? `https://coverartarchive.org/release/${mbid}/front-500` : null;
}

// Fallback: Search iTunes/Apple Music for official high-res covers
async function fetchArtworkITunes(artist, track) {
    try {
        const query = encodeURIComponent(`${artist} ${track}`);
        const res = await fetchWithTimeout(`https://itunes.apple.com/search?term=${query}&media=music&entity=song&limit=1`);
        if (res.ok) {
            const data = await res.json();
            if (data.resultCount > 0 && data.results?.[0]?.artworkUrl100) {
                return data.results[0].artworkUrl100.replace("100x100bb", "300x300bb");
            }
        }
    } catch {
        // Ignore fallback errors
    }
    return null;
}

const ALLOWED_ORIGINS = new Set([
    "https://simon1g.xyz",
    "https://www.simon1g.xyz"
]);

function getAllowedOrigin(request) {
    const origin = request.headers.get("Origin");
    if (!origin) return null;
    if (ALLOWED_ORIGINS.has(origin)) return origin;

    try {
        const url = new URL(origin);
        if (
            (url.protocol === "http:" || url.protocol === "https:") &&
            (url.hostname === "localhost" || url.hostname === "127.0.0.1")
        ) {
            return origin;
        }
        if (url.protocol === "https:" && url.hostname.endsWith(".simon1g-site.pages.dev")) {
            return origin;
        }
    } catch {
        return null;
    }

    return null;
}

function withCorsHeaders(response, allowedOrigin) {
    const headers = new Headers(response.headers);
    headers.set("Vary", "Origin");
    headers.set("X-Content-Type-Options", "nosniff");
    if (allowedOrigin) {
        headers.set("Access-Control-Allow-Origin", allowedOrigin);
    } else {
        headers.delete("Access-Control-Allow-Origin");
    }
    return new Response(response.body, {
        status: response.status,
        statusText: response.statusText,
        headers
    });
}

function jsonResponse(data, cacheable = true) {
    return new Response(JSON.stringify(data), {
        headers: {
            "content-type": "application/json",
            "Cache-Control": cacheable ? "public, max-age=15, s-maxage=15" : "no-store"
        }
    });
}

export async function onRequest({ request, waitUntil }) {
    try {
        const allowedOrigin = getAllowedOrigin(request);

        if (request.method === "OPTIONS") {
            const headers = {
                "Access-Control-Allow-Methods": "GET, OPTIONS",
                "Access-Control-Allow-Headers": "Content-Type",
                "Vary": "Origin"
            };
            if (allowedOrigin) {
                headers["Access-Control-Allow-Origin"] = allowedOrigin;
            }
            return new Response(null, { status: 204, headers });
        }

        if (request.method !== "GET") {
            return new Response("Method not allowed", { status: 405 });
        }

        // Cache by path only, so adding ?random=123 can't bypass it
        const cache = caches.default;
        const cacheKey = new Request(new URL(request.url).origin + "/api/listenbrainz");
        const cached = await cache.match(cacheKey);
        if (cached) return withCorsHeaders(cached, allowedOrigin);

        let payload = { active_activity: null };
        let shouldCache = false;

        try {
            const lbRes = await fetchWithTimeout(
                `https://api.listenbrainz.org/1/user/${encodeURIComponent(LB_USER)}/playing-now`
            );

            if (lbRes.ok) {
                shouldCache = true;
                const lbData = await lbRes.json();
                const listen = lbData.payload?.listens?.[0];
                const meta = listen?.track_metadata;

                if (listen && meta?.track_name) {
                    const artistName = meta.artist_name || "Unknown Artist";
                    const trackName = meta.track_name;
                    const info = meta.additional_info;

                    // Prefer a directly hosted thumbnail; some CAA release pages have no front cover.
                    const artwork = await fetchArtworkITunes(artistName, trackName)
                        || artworkFromCAA(info);

                    const detailsUrl = info?.recording_mbid
                        ? `https://musicbrainz.org/recording/${info.recording_mbid}`
                        : `https://listenbrainz.org/user/${encodeURIComponent(LB_USER)}/`;

                    payload = {
                        active_activity: {
                            name: "ListenBrainz",
                            details: trackName,
                            state: artistName,
                            is_now_playing: true,
                            assets: {
                                large_image: artwork || null
                            },
                            details_url: detailsUrl
                        }
                    };
                }
            }
        } catch (error) {
            console.error("ListenBrainz fetch error", error);
        }

        const response = jsonResponse(payload, shouldCache);
        if (shouldCache) {
            waitUntil(cache.put(cacheKey, response.clone()));
        }
        return withCorsHeaders(response, allowedOrigin);
    } catch {
        return new Response("Worker error", { status: 500 });
    }
}
