import React, { createContext, useContext, useState, useEffect, useRef, useMemo } from 'react';

const API_ENDPOINT = '/api/listenbrainz';
const POLL_INTERVAL_MS = 10000;
const FETCH_TIMEOUT_MS = 12000;
const EMPTY_POLLS_BEFORE_CLEAR = 3;

const ListenBrainzContext = createContext({ activity: null, loading: true, isOnline: false });

function isSameActivity(prev, next) {
    if (prev === next) return true;
    if (!prev || !next) return false;
    return (
        prev.details === next.details &&
        prev.state === next.state &&
        prev.details_url === next.details_url &&
        prev.is_now_playing === next.is_now_playing &&
        (prev.assets?.large_image || null) === (next.assets?.large_image || null)
    );
}

/**
 * Provides ListenBrainz polling state to ListenBrainzBar.
 */
export const ListenBrainzProvider = ({ children }) => {
    const [activity, setActivity] = useState(null);
    const [loading, setLoading] = useState(true);
    // Sticky cover ref: locks the artwork for the current song so it never flips mid-song
    const currentTrackRef = useRef({ id: null, artwork: null });
    // Counts empty responses in a row, so a short gap doesn't flash "offline"
    const emptyPollsRef = useRef(0);

    useEffect(() => {
        let active = true;
        let inFlight = false;
        let controller;
        let intervalId = null;

        const fetchData = async () => {
            if (inFlight || document.visibilityState === 'hidden') return;
            inFlight = true;
            controller = new AbortController();
            const timeoutId = window.setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);

            try {
                const res = await fetch(API_ENDPOINT, {
                    signal: controller.signal,
                    cache: 'no-store',
                });
                if (!res.ok) throw new Error(`ListenBrainz API returned ${res.status}`);

                const data = await res.json();
                const newAct = data?.active_activity || null;

                if (!newAct && currentTrackRef.current.id) {
                    emptyPollsRef.current += 1;
                    // Keep showing the last track until enough empty polls
                    if (emptyPollsRef.current < EMPTY_POLLS_BEFORE_CLEAR) return;
                }
                emptyPollsRef.current = 0;

                if (newAct) {
                    const songId = `${newAct.details || ''}\u0000${newAct.state || ''}`;
                    if (currentTrackRef.current.id === songId && currentTrackRef.current.artwork) {
                        newAct.assets = {
                            ...newAct.assets,
                            large_image: currentTrackRef.current.artwork,
                        };
                    } else {
                        currentTrackRef.current = {
                            id: songId,
                            artwork: newAct.assets?.large_image || null,
                        };
                    }
                } else {
                    currentTrackRef.current = { id: null, artwork: null };
                }

                if (active) {
                    setActivity((prev) => (isSameActivity(prev, newAct) ? prev : newAct));
                }
            } catch (error) {
                if (active && error.name !== 'AbortError') {
                    console.error('ListenBrainz fetch error', error);
                }
            } finally {
                window.clearTimeout(timeoutId);
                inFlight = false;
                if (active) setLoading(false);
            }
        };

        const startPolling = () => {
            if (intervalId !== null) return;
            intervalId = window.setInterval(fetchData, POLL_INTERVAL_MS);
        };

        const stopPolling = () => {
            if (intervalId === null) return;
            window.clearInterval(intervalId);
            intervalId = null;
        };

        const handleVisibilityChange = () => {
            if (document.visibilityState === 'hidden') {
                stopPolling();
            } else {
                fetchData();
                startPolling();
            }
        };

        if (document.visibilityState !== 'hidden') {
            fetchData();
            startPolling();
        }
        document.addEventListener('visibilitychange', handleVisibilityChange);

        return () => {
            active = false;
            stopPolling();
            document.removeEventListener('visibilitychange', handleVisibilityChange);
            controller?.abort();
        };
    }, []);

    const isOnline = activity?.is_now_playing === true;
    const value = useMemo(() => ({ activity, loading, isOnline }), [activity, loading, isOnline]);

    return (
        <ListenBrainzContext.Provider value={value}>
            {children}
        </ListenBrainzContext.Provider>
    );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useListenBrainz = () => useContext(ListenBrainzContext);