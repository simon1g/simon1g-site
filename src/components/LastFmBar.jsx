import React, { useState, useEffect, useRef } from 'react';
import { Music, Activity } from 'lucide-react';
import '../styles/lastfm.css';

const API_ENDPOINT = '/api/lastfm';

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
                const res = await fetch(API_ENDPOINT);
                if (!res.ok) throw new Error(`Last.fm API returned ${res.status}`);

                const data = await res.json();
                const newAct = data?.active_activity || null;

                if (newAct) {
                    const songId = `${newAct.details}-${newAct.state}`;
                    // Keep the artwork stable while the same song is playing.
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
            } catch (error) {
                console.error("Last.fm fetch error", error);
                currentTrackRef.current = { id: null, artwork: null };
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
