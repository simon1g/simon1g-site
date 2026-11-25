import React, { useState, useEffect, useRef } from 'react';
import { Music, Activity } from 'lucide-react';
import '../styles/listenbrainz.css';

const API_ENDPOINT = '/api/listenbrainz';

const ActivityContent = ({ activity }) => {
    const artwork = activity.assets?.large_image;
    const [failedArtwork, setFailedArtwork] = useState(null);

    return (
        <>
            {artwork && failedArtwork !== artwork ? (
                <img
                    src={artwork}
                    alt={`${activity.details || 'Track'} cover art`}
                    className="listenbrainz-icon"
                    onError={() => setFailedArtwork(artwork)}
                />
            ) : (
                <div className="listenbrainz-icon-placeholder-wrapper">
                    <Music size={20} className="listenbrainz-icon-placeholder" />
                </div>
            )}
            <div className="listenbrainz-details">
                {activity.details && <span className="listenbrainz-name">{activity.details}</span>}
                {activity.state && <span className="listenbrainz-state">{activity.state}</span>}
            </div>
        </>
    );
};

export default function ListenBrainzBar() {
    const [activity, setActivity] = useState(null);
    const [loading, setLoading] = useState(true);
    // Sticky cover ref: locks the artwork for the current song so it never flips mid-song
    const currentTrackRef = useRef({ id: null, artwork: null });

    useEffect(() => {
        let interval;

        const fetchData = async () => {
            try {
                const res = await fetch(API_ENDPOINT);
                if (!res.ok) throw new Error(`ListenBrainz API returned ${res.status}`);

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
                console.error("ListenBrainz fetch error", error);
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
        <div className="listenbrainz-container">
            <div className="listenbrainz-content">
                <span className="listenbrainz-label">OFFLINE</span>
                <div className="listenbrainz-offline">
                    <Activity size={16} />
                </div>
            </div>
        </div>
    );

    if (loading) return (
        <div className="listenbrainz-container">
            <div className="listenbrainz-content">
                <span className="listenbrainz-label">OFFLINE</span>
                <div className="listenbrainz-offline">
                    <span>Checking activity...</span>
                </div>
            </div>
        </div>
    );

    return (
        <div className="listenbrainz-container">
            <div className="listenbrainz-content">
                <span className="listenbrainz-label">Now listening to</span>
                <div className="listenbrainz-activity-wrapper">
                    {activity.details_url ? (
                        <a
                            href={activity.details_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="listenbrainz-activity is-clickable"
                        >
                            <ActivityContent activity={activity} />
                        </a>
                    ) : (
                        <div className="listenbrainz-activity">
                            <ActivityContent activity={activity} />
                        </div>
                    )}
                    <div className="listenbrainz-platform">
                        <span>on ListenBrainz</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
