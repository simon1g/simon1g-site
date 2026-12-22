import React, { useState } from 'react';
import { Music, Activity } from 'lucide-react';
import { useListenBrainz } from '../context/ListenBrainzContext';
import '../styles/listenbrainz.css';

const ActivityContent = ({ activity }) => {
    const artwork = activity.assets?.large_image;
    const track = activity.details || '';
    const [failedArtwork, setFailedArtwork] = useState(null);
    const resolvedArtwork = artwork && failedArtwork !== artwork ? artwork : null;

    return (
        <>
            {resolvedArtwork ? (
                <img
                    src={resolvedArtwork}
                    alt={`${track || 'Track'} cover art`}
                    className="listenbrainz-icon"
                    width={52}
                    height={52}
                    decoding="async"
                    onError={() => setFailedArtwork(resolvedArtwork)}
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
    const { activity, loading } = useListenBrainz();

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
