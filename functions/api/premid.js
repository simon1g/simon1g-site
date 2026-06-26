export async function onRequest({ request, env }) {
    try {
        // --- CORS ---
        if (request.method === "OPTIONS") {
            return new Response(null, {
                headers: {
                    "Access-Control-Allow-Origin": "*",
                    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
                    "Access-Control-Allow-Headers": "Content-Type"
                }
            });
        }

        // --- POST (PreMiD sends activity here) ---
        if (request.method === "POST") {
            let body;
            try {
                body = await request.json();
            } catch {
                return new Response("Invalid JSON", { status: 400 });
            }

            if (!env.PREMID_STORE) {
                return new Response("KV not bound", { status: 500 });
            }

            // --- Optimization: Only write if data changed or 5 mins passed ---
            const existingValue = await env.PREMID_STORE.get("activity");
            let shouldUpdate = true;

            if (existingValue) {
                try {
                    const oldData = JSON.parse(existingValue);
                    const oldTimestamp = oldData.last_updated || 0;

                    // Create a copy for comparison without the timestamp
                    const { last_updated: _last_updated, ...oldActivity } = oldData;

                    // JSON stringify is a simple way to compare objects
                    const isSameActivity = JSON.stringify(oldActivity) === JSON.stringify(body);
                    const isRecent = (Date.now() - oldTimestamp) < 300000; // 5 minutes

                    if (isSameActivity && isRecent) {
                        shouldUpdate = false;
                    }
                } catch {
                    // If parsing fails, just update anyway
                    shouldUpdate = true;
                }
            }

            if (shouldUpdate) {
                const storedData = {
                    ...body,
                    last_updated: Date.now()
                };

                await env.PREMID_STORE.put(
                    "activity",
                    JSON.stringify(storedData)
                );
            }

            return new Response(shouldUpdate ? "Updated" : "Ignored (No Change)", {
                status: 200,
                headers: { "Access-Control-Allow-Origin": "*" }
            });
        }

        // --- GET (your site / widgets read from here) ---
        if (request.method === "GET") {
            const LASTFM_USER = "simon1g";
            const LASTFM_API_KEY = "5a8eb143fc9244b8a8bd54f3472e3119";
            const isPlaceholder = (url) => url && url.includes("2a96cbd8b46e442fc41c2b86b821562f");

            let premidActivity = null;

            if (env.PREMID_STORE) {
                const value = await env.PREMID_STORE.get("activity");
                if (value) {
                    try {
                        const data = JSON.parse(value);
                        // 15-minute inactivity timeout for PreMiD (PC usually updates more frequently)
                        if (Date.now() - data.last_updated < 900000) {
                            premidActivity = data;
                        }
                    } catch (e) {
                        console.error("KV parse error", e);
                    }
                }
            }

            // If PreMiD is active, return it immediately
            if (premidActivity && premidActivity.active_activity) {
                // Filter placeholder from PreMiD data too
                if (premidActivity.active_activity.assets?.large_image && isPlaceholder(premidActivity.active_activity.assets.large_image)) {
                    premidActivity.active_activity.assets.large_image = null;
                }

                return new Response(JSON.stringify(premidActivity), {
                    headers: {
                        "content-type": "application/json",
                        "Access-Control-Allow-Origin": "*",
                        "Cache-Control": "public, max-age=15, s-maxage=15"
                    }
                });
            }

            // --- FALLBACK: Check Last.fm (for Mobile/Phone) ---
            try {
                const lastFmRes = await fetch(
                    `https://ws.audioscrobbler.com/2.0/?method=user.getrecenttracks&user=${LASTFM_USER}&api_key=${LASTFM_API_KEY}&format=json&limit=1`
                );

                if (lastFmRes.ok) {
                    const lastFmData = await lastFmRes.json();
                    const latestTrack = lastFmData.recenttracks?.track?.[0];

                    if (latestTrack && latestTrack['@attr']?.nowplaying === "true") {
                        const artistName = latestTrack.artist?.['#text'];
                        const trackName = latestTrack.name;

                        // 1. Try to get Track Artwork
                        let artwork = latestTrack.image?.[latestTrack.image.length - 1]?.['#text'];

                        // 2. FALLBACK: If track artwork is missing, try Artist Artwork
                        if (!artwork || artwork === "") {
                            try {
                                const artistRes = await fetch(
                                    `https://ws.audioscrobbler.com/2.0/?method=artist.getinfo&artist=${encodeURIComponent(artistName)}&api_key=${LASTFM_API_KEY}&format=json`
                                );
                                if (artistRes.ok) {
                                    const artistData = await artistRes.json();
                                    artwork = artistData.artist?.image?.[artistData.artist.image.length - 1]?.['#text'];
                                }
                            } catch (e) {
                                console.error("Artist art fallback failed", e);
                            }
                        }

                        const mappedActivity = {
                            active_activity: {
                                name: "Last FM",
                                details: trackName,
                                state: artistName || "Unknown Artist",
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

            // If everything is offline
            return new Response(
                JSON.stringify({ active_activity: null }),
                {
                    headers: {
                        "content-type": "application/json",
                        "Access-Control-Allow-Origin": "*"
                    }
                }
            );
        }

        return new Response("Method not allowed", { status: 405 });
    } catch {
        // Absolute last-resort catch → prevents 1101
        return new Response("Worker error", { status: 500 });
    }
}
