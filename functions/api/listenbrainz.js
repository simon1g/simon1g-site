// "Now listening" endpoint, backed by ListenBrainz (public API, no key needed).
const LB_USER = "simon1g"; // <-- your ListenBrainz username (change if it differs)
const UPSTREAM_TIMEOUT_MS = 5000;

async function fetchWithTimeout(url, options = {}) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), UPSTREAM_TIMEOUT_MS);
    try {
        return await fetch(url, { ...options, signal: controller.signal });
    } finally {
        clearTimeout(timeoutId);
    }
}

// Cover Art Archive fallback for listens without a matching iTunes result
function artworkFromCAA(info) {
    const mbid = info?.release_mbid;
    return mbid ? `https://coverartarchive.org/release/${mbid}/front-250` : null;
}

function normalizeText(value) {
    return value?.toLocaleLowerCase().replace(/[‘’]/g, "'").trim() || "";
}

// Fallback: Search iTunes/Apple Music for official covers with normalized matching
async function fetchArtworkITunes(artist, track, country) {
    try {
        const params = new URLSearchParams({
            term: `${artist} ${track}`,
            media: "music",
            entity: "song",
            limit: "5",
            country
        });
        const res = await fetchWithTimeout(`https://itunes.apple.com/search?${params}`);
        if (res.ok) {
            const data = await res.json();
            const results = Array.isArray(data.results) ? data.results : [];
            const normalizedArtist = normalizeText(artist);
            const normalizedTrack = normalizeText(track);
            const match = results.find((item) =>
                normalizeText(item.artistName) === normalizedArtist
                && normalizeText(item.trackName) === normalizedTrack
            ) || results[0];
            if (match?.artworkUrl100) {
                return match.artworkUrl100.replace("100x100bb", "200x200bb");
            }
        }
    } catch {
        // Ignore fallback errors
    }
    return null;
}

async function fetchArtworkDeezer(artist, track) {
    try {
        const params = new URLSearchParams({ q: `${artist} ${track}`, limit: "1" });
        const res = await fetchWithTimeout(`https://api.deezer.com/search?${params}`);
        if (res.ok) {
            const data = await res.json();
            return data.data?.[0]?.album?.cover_medium || null;
        }
    } catch {
        // Try the next source
    }
    return null;
}

// Cover Art Archive, using the client's release ID or one looked up on ListenBrainz
async function fetchArtworkCAA(artist, track, info) {
    try {
        let releaseInfo = info;
        if (!releaseInfo?.release_mbid) {
            const params = new URLSearchParams({ artist_name: artist, recording_name: track });
            const res = await fetchWithTimeout(`https://api.listenbrainz.org/1/metadata/lookup/?${params}`);
            if (res.ok) releaseInfo = await res.json();
        }
        const url = artworkFromCAA(releaseInfo);
        // Many releases have no cover, so check before returning a broken link
        if (url && (await fetchWithTimeout(url, { method: "HEAD" })).ok) return url;
    } catch {
        // Try the next source
    }
    return null;
}

// Last resort for YouTube / YouTube Music: the video thumbnail
function artworkFromYouTube(info) {
    const id = info?.origin_url?.match(/(?:youtu\.be\/|[?&]v=)([\w-]{11})/)?.[1];
    return id ? `https://i.ytimg.com/vi/${id}/mqdefault.jpg` : null;
}

async function findArtwork(artist, track, info) {
    return await fetchArtworkITunes(artist, track, "PL")
        || await fetchArtworkITunes(artist, track, "US")
        || await fetchArtworkDeezer(artist, track)
        || await fetchArtworkCAA(artist, track, info);
}

async function resolveArtworkCached(cache, origin, artist, track, info, waitUntil) {
    const artworkKeyUrl = new URL("/api/listenbrainz/_artwork2", origin);
    artworkKeyUrl.searchParams.set("artist", normalizeText(artist));
    artworkKeyUrl.searchParams.set("track", normalizeText(track));
    const artworkCacheKey = new Request(artworkKeyUrl.toString());

    const cachedArtwork = await cache.match(artworkCacheKey);
    if (cachedArtwork) {
        const data = await cachedArtwork.json();
        return data.artwork || artworkFromYouTube(info);
    }

    const found = await findArtwork(artist, track, info);
    const maxAge = found ? 86400 : 3600;
    waitUntil(
        cache.put(
            artworkCacheKey,
            new Response(JSON.stringify({ artwork: found }), {
                headers: {
                    "content-type": "application/json",
                    "Cache-Control": `public, max-age=${maxAge}, s-maxage=${maxAge}`
                }
            })
        )
    );

    return found || artworkFromYouTube(info);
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
            "Cache-Control": cacheable
                ? "public, max-age=30, s-maxage=60"
                : "no-store"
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
        const origin = new URL(request.url).origin;
        const cacheKey = new Request(origin + "/api/listenbrainz");
        const cached = await cache.match(cacheKey);
        if (cached) return withCorsHeaders(cached, allowedOrigin);

        let payload = { active_activity: null };
        let shouldCache = false;

        try {
            const lbRes = await fetchWithTimeout(
                `https://api.listenbrainz.org/1/user/${encodeURIComponent(LB_USER)}/playing-now`
            );

            if (!lbRes.ok) {
                console.error("ListenBrainz returned", lbRes.status);
                return withCorsHeaders(
                    new Response(JSON.stringify({ error: "ListenBrainz unavailable" }), {
                        status: 502,
                        headers: {
                            "content-type": "application/json",
                            "Cache-Control": "no-store"
                        }
                    }),
                    allowedOrigin
                );
            }

            shouldCache = true;
            const lbData = await lbRes.json();
            const listen = lbData.payload?.listens?.[0];
            const meta = listen?.track_metadata;

            if (listen?.playing_now === true && meta?.track_name) {
                const artistName = meta.artist_name || "Unknown Artist";
                const trackName = meta.track_name;
                const info = meta.additional_info;

                // Prefer a directly hosted thumbnail; cache artwork lookup per track.
                const artwork = await resolveArtworkCached(
                    cache,
                    origin,
                    artistName,
                    trackName,
                    info,
                    waitUntil
                );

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
        } catch (error) {
            console.error("ListenBrainz fetch error", error);
            return withCorsHeaders(
                new Response(JSON.stringify({ error: "ListenBrainz unavailable" }), {
                    status: 502,
                    headers: {
                        "content-type": "application/json",
                        "Cache-Control": "no-store"
                    }
                }),
                allowedOrigin
            );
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