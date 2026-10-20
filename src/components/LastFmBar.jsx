import React, { useState, useEffect } from 'react';
import { Music, Activity } from 'lucide-react';
import '../styles/lastfm.css';

// Fallback to direct audioscrobbler in dev if pages.dev API is not local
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

    useEffect(() => {
        let interval;

        const fetchData = async () => {
            try {
                // Try backend API first
                let res = await fetch(API_ENDPOINT).catch(() => null);
                if (res && res.ok) {
                    const data = await res.json();
                    setActivity(data?.active_activity || null);
                    return;
                }

                // Dev fallback: Direct client query to Last.fm
                const directRes = await fetch(DIRECT_LASTFM);
                if (directRes.ok) {
                    const directData = await directRes.json();
                    const track = directData?.recenttracks?.track?.[0];
                    if (track) {
                        const isNowPlaying = track['@attr']?.nowplaying === 'true';
                        const artwork = track.image?.[track.image.length - 1]?.['#text'] || null;
                        setActivity({
                            name: 'Last.fm',
                            details: track.name,
                            state: track.artist?.['#text'] || 'Unknown Artist',
                            is_now_playing: isNowPlaying,
                            assets: {
                                large_image: artwork && !artwork.includes('2a96cbd8b46e442fc41c2b86b821562f') ? artwork : null
                            },
                            details_url: track.url
                        });
                        return;
                    }
                }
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
                <span className="lastfm-label">LAST.FM</span>
                <div className="lastfm-offline">
                    <Activity size={16} />
                    <span>No recent activity</span>
                </div>
            </div>
        </div>
    );

    if (loading) return (
        <div className="lastfm-container">
            <div className="lastfm-content">
                <span className="lastfm-label">LAST.FM</span>
                <div className="lastfm-offline">
                    <span>Checking music...</span>
                </div>
            </div>
        </div>
    );

    return (
        <div className="lastfm-container">
            <div className="lastfm-content">
                <span className="lastfm-label">
                    {activity.is_now_playing ? 'Now listening to' : 'Last played on'}
                </span>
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
