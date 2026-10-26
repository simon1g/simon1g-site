const LASTFM_USER = "simon1g";
const isPlaceholder = (url) => url && url.includes("2a96cbd8b46e442fc41c2b86b821562f");

// Fallback: Search iTunes/Apple Music for official high-res covers
async function fetchArtworkITunes(artist, track) {
    try {
        const query = encodeURIComponent(`${artist} ${track}`);
        const res = await fetch(`https://itunes.apple.com/search?term=${query}&media=music&entity=song&limit=1`);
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

function jsonResponse(data) {
    return new Response(JSON.stringify(data), {
        headers: {
            "content-type": "application/json",
            "Access-Control-Allow-Origin": "https://simon1g.xyz",
            "Cache-Control": "public, max-age=15, s-maxage=15"
        }
    });
}

export async function onRequest({ request, env, waitUntil }) {
    try {
        if (request.method === "OPTIONS") {
            return new Response(null, {
                headers: {
                    "Access-Control-Allow-Origin": "https://simon1g.xyz",
                    "Access-Control-Allow-Methods": "GET, OPTIONS",
                    "Access-Control-Allow-Headers": "Content-Type"
                }
            });
        }

        if (request.method !== "GET") {
            return new Response("Method not allowed", { status: 405 });
        }

        const apiKey = env.LASTFM_API_KEY;
        if (!apiKey) {
            console.error("LASTFM_API_KEY is not set");
            return jsonResponse({ active_activity: null });
        }

        // Cache by path only, so adding ?random=123 can't bypass it
        const cache = caches.default;
        const cacheKey = new Request(new URL(request.url).origin + "/api/lastfm");
        const cached = await cache.match(cacheKey);
        if (cached) return cached;

        let payload = { active_activity: null };

        try {
            const lastFmRes = await fetch(
                `https://ws.audioscrobbler.com/2.0/?method=user.getrecenttracks&user=${LASTFM_USER}&api_key=${apiKey}&format=json&limit=1`
            );

            if (lastFmRes.ok) {
                const lastFmData = await lastFmRes.json();
                const latestTrack = lastFmData.recenttracks?.track?.[0];

                if (latestTrack && latestTrack['@attr']?.nowplaying === "true") {
                    const artistName = latestTrack.artist?.['#text'] || "Unknown Artist";
                    const trackName = latestTrack.name;

                    // 1. Last.fm track image
                    let artwork = latestTrack.image?.[latestTrack.image.length - 1]?.['#text'];

                    // 2. iTunes / Apple Music (Official releases)
                    if (!artwork || artwork === "" || isPlaceholder(artwork)) {
                        artwork = await fetchArtworkITunes(artistName, trackName);
                    }

                    // 3. Fallback to Last.fm Artist Artwork
                    if (!artwork || artwork === "" || isPlaceholder(artwork)) {
                        try {
                            const artistRes = await fetch(
                                `https://ws.audioscrobbler.com/2.0/?method=artist.getinfo&artist=${encodeURIComponent(artistName)}&api_key=${apiKey}&format=json`
                            );
                            if (artistRes.ok) {
                                const artistData = await artistRes.json();
                                artwork = artistData.artist?.image?.[artistData.artist.image.length - 1]?.['#text'];
                            }
                        } catch {
                            // ignore fallback error
                        }
                    }

                    payload = {
                        active_activity: {
                            name: "Last.fm",
                            details: trackName,
                            state: artistName,
                            is_now_playing: true,
                            assets: {
                                large_image: artwork && artwork !== "" && !isPlaceholder(artwork) ? artwork : null
                            },
                            details_url: latestTrack.url
                        }
                    };
                }
            }
        } catch (error) {
            console.error("Last.fm fetch error", error);
        }

        const response = jsonResponse(payload);
        waitUntil(cache.put(cacheKey, response.clone()));
        return response;
    } catch {
        return new Response("Worker error", { status: 500 });
    }
}