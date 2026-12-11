import React, { createContext, useContext, useState, useEffect, useRef } from 'react';

const API_ENDPOINT = '/api/listenbrainz';
const POLL_INTERVAL_MS = 20000;

const ListenBrainzContext = createContext({ activity: null, loading: true, isOnline: false });

/**
 * Shares a single ListenBrainz polling loop across Navbar and ListenBrainzBar.
 */
export const ListenBrainzProvider = ({ children }) => {
    const [activity, setActivity] = useState(null);
    const [loading, setLoading] = useState(true);
    // Sticky cover ref: locks the artwork for the current song so it never flips mid-song
    const currentTrackRef = useRef({ id: null, artwork: null });

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await fetch(API_ENDPOINT);
                if (!res.ok) throw new Error(`ListenBrainz API returned ${res.status}`);

                const data = await res.json();
                const newAct = data?.active_activity || null;

                if (newAct) {
                    const songId = `${newAct.details}-${newAct.state}`;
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

                setActivity(newAct);
            } catch (error) {
                console.error('ListenBrainz fetch error', error);
                currentTrackRef.current = { id: null, artwork: null };
                setActivity(null);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
        const interval = setInterval(fetchData, POLL_INTERVAL_MS);

        return () => clearInterval(interval);
    }, []);

    const isOnline = activity?.is_now_playing === true;

    return (
        <ListenBrainzContext.Provider value={{ activity, loading, isOnline }}>
            {children}
        </ListenBrainzContext.Provider>
    );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useListenBrainz = () => useContext(ListenBrainzContext);
