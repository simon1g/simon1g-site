import React, { useEffect, useSyncExternalStore } from 'react';
import { Sun, Moon } from 'lucide-react';
import { useSound } from '../../context/SoundContext';

const THEME_EVENT = 'simon1g-theme-change';
let fallbackTheme = 'dark';

function getStoredTheme() {
    try {
        const localTheme = window.localStorage.getItem('theme');
        if (localTheme === 'light' || localTheme === 'dark') {
            fallbackTheme = localTheme;
            return localTheme;
        }
    } catch {
        // Storage can be unavailable in restricted browser contexts.
    }

    return fallbackTheme;
}

function subscribeTheme(callback) {
    window.addEventListener('storage', callback);
    window.addEventListener(THEME_EVENT, callback);
    return () => {
        window.removeEventListener('storage', callback);
        window.removeEventListener(THEME_EVENT, callback);
    };
}

function getThemeSnapshot() {
    return getStoredTheme();
}

function getServerThemeSnapshot() {
    return 'dark';
}

export default function ThemeToggle() {
    const { playHover, playSuccess } = useSound();
    const theme = useSyncExternalStore(subscribeTheme, getThemeSnapshot, getServerThemeSnapshot);

    useEffect(() => {
        const root = document.documentElement;
        const meta = document.getElementById('theme-color-meta');
        if (theme === 'light') {
            root.setAttribute('data-theme', 'light');
            if (meta) meta.setAttribute('content', '#ffffff');
        } else {
            root.removeAttribute('data-theme');
            if (meta) meta.setAttribute('content', '#000000');
        }
    }, [theme]);

    const toggleTheme = () => {
        playSuccess(); // Success sound for theme toggle
        const nextTheme = theme === 'light' ? 'dark' : 'light';
        fallbackTheme = nextTheme;
        try {
            window.localStorage.setItem('theme', nextTheme);
        } catch {
            // Keep the toggle usable when storage is unavailable.
        }
        window.dispatchEvent(new Event(THEME_EVENT));
    };

    return (
        <button
            onClick={toggleTheme}
            onMouseEnter={playHover}
            className="theme-toggle"
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
        >
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
        </button>
    );
}
