import React, { useState, useEffect, useRef } from 'react';
import { Music, Activity } from 'lucide-react';
import '../styles/lastfm.css';

const LASTFM_USER = 'simon1g';
const LASTFM_API_KEY = '5a8eb143fc9244b8a8bd54f3472e3119';
const API_ENDPOINT = '/api/lastfm';
const DIRECT_LASTFM = `https://ws.audioscrobbler.com/2.0/?method=user.getrecenttracks&user=${LASTFM_USER}&api_key=${LASTFM_API_KEY}&format=json&limit=1`;

const ActivityContent = ({ activity }) => (
    <>
        {activity.assets?.large_image ? (
            <img src={activity.assets.large_image} alt={activity.name} className="lastfm-icon" />
        ) : (
            <div className="lastfm-icon-placeholder-wrapper">
                <Music size={20} className="lastfm-icon-placeholder" />
            </div>
        )}
        <div className="lastfm-details">
            {activity.details && <span className="lastfm-name">{activity.details}</span>}
            {activity.state && <span className="lastfm-state">{activity.state}</span>}
        </div>
    </>
);

export default function LastFmBar() {
    const [activity, setActivity] = useState(null);
    const [loading, setLoading] = useState(true);
    // Sticky cover ref: locks the artwork for the current song so it never flips mid-song
    const currentTrackRef = useRef({ id: null, artwork: null });

    useEffect(() => {
        let interval;

        const fetchData = async () => {
            try {
                // Try backend Cloudflare API first
                let res = await fetch(API_ENDPOINT).catch(() => null);
                if (res && res.ok) {
                    const data = await res.json();
                    const newAct = data?.active_activity || null;

                    if (newAct) {
                        const songId = `${newAct.details}-${newAct.state}`;
                        // If it's the exact same song and we already have artwork, keep it pinned
                        if (currentTrackRef.current.id === songId && currentTrackRef.current.artwork) {
                            newAct.assets = {
                                ...newAct.assets,
                                large_image: currentTrackRef.current.artwork
                            };
                        } else {
                            currentTrackRef.current = {
                                id: songId,
                                artwork: newAct.assets?.large_image || null
                            };
                        }
                    } else {
                        currentTrackRef.current = { id: null, artwork: null };
                    }

                    setActivity(newAct);
                    return;
                }

                // Dev fallback: Direct client query to Last.fm + iTunes artwork search
                const directRes = await fetch(DIRECT_LASTFM);
                if (directRes.ok) {
                    const directData = await directRes.json();
                    const track = directData?.recenttracks?.track?.[0];
                    if (track && track['@attr']?.nowplaying === 'true') {
                        const songId = `${track.name}-${track.artist?.['#text']}`;

                        let artwork = null;
                        if (currentTrackRef.current.id === songId && currentTrackRef.current.artwork) {
                            artwork = currentTrackRef.current.artwork;
                        } else {
                            artwork = track.image?.[track.image.length - 1]?.['#text'] || null;

                            if (!artwork || artwork === '' || artwork.includes('2a96cbd8b46e442fc41c2b86b821562f')) {
                                try {
                                    const term = encodeURIComponent(`${track.artist?.['#text']} ${track.name}`);
                                    const itunesRes = await fetch(`https://itunes.apple.com/search?term=${term}&media=music&entity=song&limit=1`);
                                    if (itunesRes.ok) {
                                        const itunesData = await itunesRes.json();
                                        if (itunesData.resultCount > 0 && itunesData.results?.[0]?.artworkUrl100) {
                                            artwork = itunesData.results[0].artworkUrl100.replace('100x100bb', '300x300bb');
                                        }
                                    }
                                } catch {
                                    // fallback error ignored
                                }
                            }
                            currentTrackRef.current = { id: songId, artwork };
                        }

                        setActivity({
                            name: 'Last.fm',
                            details: track.name,
                            state: track.artist?.['#text'] || 'Unknown Artist',
                            is_now_playing: true,
                            assets: {
                                large_image: artwork || null
                            },
                            details_url: track.url
                        });
                        return;
                    }
                }
                currentTrackRef.current = { id: null, artwork: null };
                setActivity(null);
            } catch (error) {
                console.error("Last.fm fetch error", error);
                setActivity(null);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
        interval = setInterval(fetchData, 20000); // Check every 20s

        return () => clearInterval(interval);
    }, []);

    if (!activity && !loading) return (
        <div className="lastfm-container">
            <div className="lastfm-content">
                <span className="lastfm-label">OFFLINE</span>
                <div className="lastfm-offline">
                    <Activity size={16} />
                </div>
            </div>
        </div>
    );

    if (loading) return (
        <div className="lastfm-container">
            <div className="lastfm-content">
                <span className="lastfm-label">OFFLINE</span>
                <div className="lastfm-offline">
                    <span>Checking activity...</span>
                </div>
            </div>
        </div>
    );

    return (
        <div className="lastfm-container">
            <div className="lastfm-content">
                <span className="lastfm-label">Now listening to</span>
                <div className="lastfm-activity-wrapper">
                    {activity.details_url ? (
                        <a
                            href={activity.details_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="lastfm-activity is-clickable"
                        >
                            <ActivityContent activity={activity} />
                        </a>
                    ) : (
                        <div className="lastfm-activity">
                            <ActivityContent activity={activity} />
                        </div>
                    )}
                    <div className="lastfm-platform">
                        <span>on Last.fm</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
