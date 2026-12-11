import React, { useState, useEffect } from 'react';
import { Music, Activity } from 'lucide-react';
import { useListenBrainz } from '../context/ListenBrainzContext';
import '../styles/listenbrainz.css';

const ActivityContent = ({ activity }) => {
    const artwork = activity.assets?.large_image;
    const track = activity.details || '';
    const artist = activity.state || '';
    const trackKey = `${track}\u0000${artist}`;
    const [failedArtwork, setFailedArtwork] = useState(null);
    const [lookup, setLookup] = useState({ trackKey: null, artwork: null });
    const shouldLookup = !artwork || failedArtwork === artwork;

    useEffect(() => {
        if (!shouldLookup || lookup.trackKey === trackKey || !track || !artist) return;

        const controller = new AbortController();
        const params = new URLSearchParams({
            term: `${artist} ${track}`,
            media: 'music',
            entity: 'song',
            limit: '5'
        });

        fetch(`https://itunes.apple.com/search?${params}`, { signal: controller.signal })
            .then((response) => {
                if (!response.ok) throw new Error(`Apple artwork search returned ${response.status}`);
                return response.json();
            })
            .then((data) => {
                const results = Array.isArray(data.results) ? data.results : [];
                const normalize = (value) => value?.toLocaleLowerCase().replace(/[‘’]/g, "'").trim();
                const result = results.find((item) =>
                    normalize(item.artistName) === normalize(artist)
                    && normalize(item.trackName) === normalize(track)
                ) || results[0];
                const fallbackArtwork = result?.artworkUrl100?.replace('100x100bb', '300x300bb') || null;

                setLookup({ trackKey, artwork: fallbackArtwork });
            })
            .catch((error) => {
                if (error.name !== 'AbortError') {
                    console.error('Apple artwork lookup error', error);
                    setLookup({ trackKey, artwork: null });
                }
            });

        return () => controller.abort();
    }, [artist, lookup.trackKey, shouldLookup, track, trackKey]);

    const resolvedArtwork = artwork && failedArtwork !== artwork
        ? artwork
        : lookup.trackKey === trackKey ? lookup.artwork : null;

    return (
        <>
            {resolvedArtwork ? (
                <img
                    src={resolvedArtwork}
                    alt={`${track || 'Track'} cover art`}
                    className="listenbrainz-icon"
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
