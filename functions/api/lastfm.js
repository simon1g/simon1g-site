// "Now listening" endpoint, backed by ListenBrainz (public API, no key needed).
// Filename kept as lastfm.js so the frontend still calls /api/lastfm unchanged.
const LB_USER = "simon1g"; // <-- your ListenBrainz username (change if it differs)

// Cover art: Cover Art Archive if the listen carries a release MBID, otherwise iTunes
function artworkFromCAA(info) {
    const mbid = info?.release_mbid;
    return mbid ? `https://coverartarchive.org/release/${mbid}/front-500` : null;
}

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

export async function onRequest({ request, waitUntil }) {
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

        // Cache by path only, so adding ?random=123 can't bypass it
        const cache = caches.default;
        const cacheKey = new Request(new URL(request.url).origin + "/api/lastfm");
        const cached = await cache.match(cacheKey);
        if (cached) return cached;

        let payload = { active_activity: null };

        try {
            const lbRes = await fetch(
                `https://api.listenbrainz.org/1/user/${encodeURIComponent(LB_USER)}/playing-now`
            );

            if (lbRes.ok) {
                const lbData = await lbRes.json();
                const listen = lbData.payload?.listens?.[0];
                const meta = listen?.track_metadata;

                if (listen && meta?.track_name) {
                    const artistName = meta.artist_name || "Unknown Artist";
                    const trackName = meta.track_name;
                    const info = meta.additional_info;

                    // 1. Cover Art Archive (if the listen has a release MBID)
                    let artwork = artworkFromCAA(info);

                    // 2. iTunes / Apple Music
                    if (!artwork) {
                        artwork = await fetchArtworkITunes(artistName, trackName);
                    }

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

        const response = jsonResponse(payload);
        waitUntil(cache.put(cacheKey, response.clone()));
        return response;
    } catch {
        return new Response("Worker error", { status: 500 });
    }
}
