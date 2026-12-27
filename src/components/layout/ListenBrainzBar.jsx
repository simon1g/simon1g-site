import React, { useState, useRef, useLayoutEffect } from 'react';
import { Music, Activity } from 'lucide-react';
import { useListenBrainz } from '../../context/ListenBrainzContext';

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
    const contentRef = useRef(null);

    useLayoutEffect(() => {
        const el = contentRef.current;
        if (!el) return;

        const fit = () => {
            for (let level = 0; level <= 3; level++) {
                el.dataset.level = level;
                const overflowing = [...el.querySelectorAll('.listenbrainz-name, .listenbrainz-state')]
                    .some((node) => node.scrollWidth > node.clientWidth);
                if (!overflowing) break;
            }
        };

        const observer = new ResizeObserver(fit);
        observer.observe(el);
        fit();
        return () => observer.disconnect();
    });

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
            <div className="listenbrainz-content" ref={contentRef}>
                <span className="listenbrainz-label">
                    <span className="lb-extra">Now </span>Listening<span className="lb-extra"> to</span>
                </span>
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