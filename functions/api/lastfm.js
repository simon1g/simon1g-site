const LASTFM_USER = "simon1g";
const LASTFM_API_KEY = "5a8eb143fc9244b8a8bd54f3472e3119";
const isPlaceholder = (url) => url && url.includes("2a96cbd8b46e442fc41c2b86b821562f");

// Helper to fetch artwork from iTunes Music API without needing any API key
async function fetchArtworkFallback(artist, track) {
    try {
        const query = encodeURIComponent(`${artist} ${track}`);
        const res = await fetch(`https://itunes.apple.com/search?term=${query}&media=music&entity=song&limit=1`);
        if (res.ok) {
            const data = await res.json();
            if (data.resultCount > 0 && data.results?.[0]?.artworkUrl100) {
                // Get high quality 300x300 artwork
                return data.results[0].artworkUrl100.replace("100x100bb", "300x300bb");
            }
        }
    } catch {
        // Ignore fallback errors
    }
    return null;
}

export async function onRequest({ request }) {
    try {
        if (request.method === "OPTIONS") {
            return new Response(null, {
                headers: {
                    "Access-Control-Allow-Origin": "*",
                    "Access-Control-Allow-Methods": "GET, OPTIONS",
                    "Access-Control-Allow-Headers": "Content-Type"
                }
            });
        }

        if (request.method !== "GET") {
            return new Response("Method not allowed", { status: 405 });
        }

        try {
            const lastFmRes = await fetch(
                `https://ws.audioscrobbler.com/2.0/?method=user.getrecenttracks&user=${LASTFM_USER}&api_key=${LASTFM_API_KEY}&format=json&limit=1`
            );

            if (lastFmRes.ok) {
                const lastFmData = await lastFmRes.json();
                const latestTrack = lastFmData.recenttracks?.track?.[0];

                if (latestTrack && latestTrack['@attr']?.nowplaying === "true") {
                    const artistName = latestTrack.artist?.['#text'] || "Unknown Artist";
                    const trackName = latestTrack.name;

                    // 1. Try track image from Last.fm
                    let artwork = latestTrack.image?.[latestTrack.image.length - 1]?.['#text'];

                    // 2. If Last.fm doesn't have it (very common), query iTunes API
                    if (!artwork || artwork === "" || isPlaceholder(artwork)) {
                        artwork = await fetchArtworkFallback(artistName, trackName);
                    }

                    // 3. Fallback to artist info from Last.fm
                    if (!artwork || artwork === "" || isPlaceholder(artwork)) {
                        try {
                            const artistRes = await fetch(
                                `https://ws.audioscrobbler.com/2.0/?method=artist.getinfo&artist=${encodeURIComponent(artistName)}&api_key=${LASTFM_API_KEY}&format=json`
                            );
                            if (artistRes.ok) {
                                const artistData = await artistRes.json();
                                artwork = artistData.artist?.image?.[artistData.artist.image.length - 1]?.['#text'];
                            }
                        } catch {
                            // ignore fallback error
                        }
                    }

                    const mappedActivity = {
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

                    return new Response(JSON.stringify(mappedActivity), {
                        headers: {
                            "content-type": "application/json",
                            "Access-Control-Allow-Origin": "*",
                            "Cache-Control": "public, max-age=15, s-maxage=15"
                        }
                    });
                }
            }
        } catch (error) {
            console.error("Last.fm fetch error", error);
        }

        return new Response(
            JSON.stringify({ active_activity: null }),
            {
                headers: {
                    "content-type": "application/json",
                    "Access-Control-Allow-Origin": "*"
                }
            }
        );
    } catch {
        return new Response("Worker error", { status: 500 });
    }
}
