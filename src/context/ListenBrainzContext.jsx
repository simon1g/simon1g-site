import React, { createContext, useContext, useState, useEffect, useRef, useMemo } from 'react';

const API_ENDPOINT = '/api/listenbrainz';
const POLL_INTERVAL_MS = 30000;
const FETCH_TIMEOUT_MS = 12000;
const EMPTY_POLLS_BEFORE_CLEAR = 3;
const CHANNEL_NAME = 'simon1g-listenbrainz';
const LEADER_KEY = 'simon1g-lb-leader';
const LEADER_LEASE_MS = POLL_INTERVAL_MS * 2;
const SNAPSHOT_FALLBACK_MS = 1500;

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

function readLease() {
    try {
        const raw = window.localStorage.getItem(LEADER_KEY);
        return raw ? JSON.parse(raw) : null;
    } catch {
        return null;
    }
}

function writeLease(id) {
    try {
        window.localStorage.setItem(LEADER_KEY, JSON.stringify({ id, ts: Date.now() }));
        return true;
    } catch {
        return false;
    }
}

function clearLease(id) {
    try {
        const lease = readLease();
        if (lease?.id === id) {
            window.localStorage.removeItem(LEADER_KEY);
        }
    } catch {
        // Ignore storage errors (e.g. private browsing)
    }
}

function isLeaseActive(lease) {
    return Boolean(lease?.id && typeof lease.ts === 'number' && Date.now() - lease.ts < LEADER_LEASE_MS);
}

/**
 * Provides ListenBrainz polling state to ListenBrainzBar.
 * Coordinates across open tabs via BroadcastChannel so only one tab polls.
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
        let snapshotTimerId = null;
        let hasReceivedData = false;
        let lastData = null;

        const tabId = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
        const channel = typeof window.BroadcastChannel === 'function'
            ? new window.BroadcastChannel(CHANNEL_NAME)
            : null;

        const applyPayload = (data) => {
            hasReceivedData = true;
            lastData = data;
            const rawAct = data?.active_activity || null;
            const newAct = rawAct ? { ...rawAct, assets: rawAct.assets ? { ...rawAct.assets } : undefined } : null;

            if (!newAct && currentTrackRef.current.id) {
                emptyPollsRef.current += 1;
                // Keep showing the last track until enough empty polls
                if (emptyPollsRef.current < EMPTY_POLLS_BEFORE_CLEAR) {
                    if (active) setLoading(false);
                    return;
                }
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
                setLoading(false);
            }
        };

        const canCoordinateTabs = Boolean(channel) && (() => {
            try {
                const probeKey = `${LEADER_KEY}-probe`;
                window.localStorage.setItem(probeKey, '1');
                window.localStorage.removeItem(probeKey);
                return true;
            } catch {
                return false;
            }
        })();

        const isLeader = () => {
            if (!canCoordinateTabs) return true;
            const lease = readLease();
            if (!isLeaseActive(lease) || lease.id === tabId) {
                return writeLease(tabId);
            }
            return false;
        };

        const fetchData = async ({ force = false } = {}) => {
            if (inFlight || document.visibilityState === 'hidden') return;
            if (!force && !isLeader()) return;

            inFlight = true;
            controller = new AbortController();
            const timeoutId = window.setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);

            try {
                const res = await fetch(API_ENDPOINT, {
                    signal: controller.signal,
                });
                if (!res.ok) throw new Error(`ListenBrainz API returned ${res.status}`);

                const data = await res.json();
                if (channel && readLease()?.id === tabId) {
                    writeLease(tabId);
                    channel.postMessage({ type: 'data', payload: data });
                }
                applyPayload(data);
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
            intervalId = window.setInterval(() => {
                if (isLeader()) {
                    fetchData({ force: true });
                }
            }, POLL_INTERVAL_MS);
        };

        const stopPolling = () => {
            if (intervalId === null) return;
            window.clearInterval(intervalId);
            intervalId = null;
        };

        const clearSnapshotTimer = () => {
            if (snapshotTimerId !== null) {
                window.clearTimeout(snapshotTimerId);
                snapshotTimerId = null;
            }
        };

        const releaseLeadership = () => {
            if (!channel) return;
            const lease = readLease();
            if (lease?.id === tabId) {
                clearLease(tabId);
                channel.postMessage({ type: 'leader-released' });
            }
        };

        const activateTab = () => {
            startPolling();
            if (isLeader()) {
                fetchData({ force: true });
            } else if (channel) {
                channel.postMessage({ type: 'request-snapshot' });
                clearSnapshotTimer();
                snapshotTimerId = window.setTimeout(() => {
                    snapshotTimerId = null;
                    if (active && !hasReceivedData && document.visibilityState !== 'hidden') {
                        fetchData({ force: true });
                    }
                }, SNAPSHOT_FALLBACK_MS);
            }
        };

        const handleMessage = (event) => {
            const msg = event.data;
            if (!msg || typeof msg !== 'object') return;
            if (msg.type === 'data') {
                clearSnapshotTimer();
                applyPayload(msg.payload);
            } else if (msg.type === 'request-snapshot' && lastData && readLease()?.id === tabId) {
                channel.postMessage({ type: 'data', payload: lastData });
            } else if (msg.type === 'leader-released' && document.visibilityState !== 'hidden') {
                if (isLeader()) {
                    fetchData({ force: true });
                }
            }
        };

        const handleVisibilityChange = () => {
            if (document.visibilityState === 'hidden') {
                stopPolling();
                clearSnapshotTimer();
                releaseLeadership();
            } else {
                activateTab();
            }
        };

        channel?.addEventListener('message', handleMessage);
        if (document.visibilityState !== 'hidden') {
            activateTab();
        }
        document.addEventListener('visibilitychange', handleVisibilityChange);
        window.addEventListener('pagehide', releaseLeadership);

        return () => {
            active = false;
            stopPolling();
            clearSnapshotTimer();
            releaseLeadership();
            channel?.removeEventListener('message', handleMessage);
            channel?.close();
            document.removeEventListener('visibilitychange', handleVisibilityChange);
            window.removeEventListener('pagehide', releaseLeadership);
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
