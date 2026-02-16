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
                    const { last_updated, ...oldActivity } = oldData;

                    // JSON stringify is a simple way to compare objects
                    const isSameActivity = JSON.stringify(oldActivity) === JSON.stringify(body);
                    const isRecent = (Date.now() - oldTimestamp) < 300000; // 5 minutes

                    if (isSameActivity && isRecent) {
                        shouldUpdate = false;
                    }
                } catch (e) {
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

                    // Check if the track is actually playing right now
                    if (latestTrack && latestTrack['@attr']?.nowplaying === "true") {
                        // Find the largest available image that isn't an empty string
                        const images = latestTrack.image || [];
                        const bestImage = [...images].reverse().find(img => img['#text'] && img['#text'].length > 0)?.['#text'] || null;

                        const mappedActivity = {
                            active_activity: {
                                name: "On my phone",
                                details: latestTrack.name,
                                state: latestTrack.artist?.['#text'] || "Unknown Artist",
                                assets: {
                                    large_image: bestImage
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
    } catch (err) {
        // Absolute last-resort catch → prevents 1101
        return new Response("Worker error", { status: 500 });
    }
}
