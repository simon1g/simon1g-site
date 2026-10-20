import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { NavLink } from 'react-router-dom';
import { Menu, X, Volume2, VolumeX } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import LanguageToggle from './LanguageToggle';
import { useSound } from '../context/SoundContext';
import { useTranslation } from 'react-i18next';
import '../styles/navbar.css';

const MOBILE_BREAKPOINT = 768;
const LASTFM_USER = 'simon1g';
const LASTFM_API_KEY = '5a8eb143fc9244b8a8bd54f3472e3119';
const LASTFM_CHECK = `https://ws.audioscrobbler.com/2.0/?method=user.getrecenttracks&user=${LASTFM_USER}&api_key=${LASTFM_API_KEY}&format=json&limit=1`;

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [isOnline, setIsOnline] = useState(false);
    const [isMobile, setIsMobile] = useState(false);
    const { playHover, playClick, isEnabled, toggleSound } = useSound();
    const { t } = useTranslation();

    useEffect(() => {
        const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT}px)`);
        const update = () => setIsMobile(mql.matches);
        update();
        mql.addEventListener('change', update);
        return () => mql.removeEventListener('change', update);
    }, []);

    useEffect(() => {
        const fetchStatus = async () => {
            try {
                const res = await fetch(LASTFM_CHECK);
                if (res.ok) {
                    const data = await res.json();
                    const track = data?.recenttracks?.track?.[0];
                    setIsOnline(track?.['@attr']?.nowplaying === 'true');
                }
            } catch (error) {
                console.error("Last.fm status error", error);
            }
        };

        fetchStatus();
        const interval = setInterval(fetchStatus, 30000);
        return () => clearInterval(interval);
    }, []);

    const toggleMenu = () => setIsOpen(!isOpen);

    const navItems = [
        { name: t('nav.home'), path: '/' },
        { name: t('nav.pixelArt'), path: '/pixelart' },
        { name: t('nav.photography'), path: '/photography' },
        { name: t('nav.astrophotography'), path: '/astropics' },
        { name: t('nav.about'), path: '/about' },
        { name: t('nav.games'), path: '/games' },
        { name: t('nav.sendMessage'), path: '/send-message' },
    ];

    const navLinksContent = (
        <>
            {navItems.map((item) => (
                <NavLink
                    key={item.name}
                    to={item.path}
                    className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                    onClick={() => {
                        playClick();
                        setIsOpen(false);
                    }}
                    onMouseEnter={playHover}
                >
                    {item.name}
                </NavLink>
            ))}
        </>
    );

    return (
        <>
            <nav className="navbar">
                <div className="navbar-container">
                    <NavLink
                        to="/"
                        className="brand"
                        onClick={() => {
                            playClick();
                            setIsOpen(false);
                        }}
                        onMouseEnter={playHover}
                    >
                        simon1g
                    </NavLink>

                    {!isMobile && <div className="nav-links">{navLinksContent}</div>}

                    <div className="mobile-right-group">
                        <div className="nav-actions">
                            <span
                                className={`status-indicator ${isOnline ? 'status-online' : ''}`}
                                title={isOnline ? t('nav.online') : t('nav.offline')}
                                aria-label={isOnline ? `${t('nav.online')}: ${isOnline ? t('nav.online') : t('nav.offline')}` : `${t('nav.online')}: ${t('nav.offline')}`}
                            />

                            <button
                                className="theme-toggle"
                                onClick={() => {
                                    playClick();
                                    toggleSound();
                                }}
                                onMouseEnter={playHover}
                                title={isEnabled ? t('nav.mute') : t('nav.unmute')}
                                aria-label={isEnabled ? t('nav.mute') : t('nav.unmute')}
                            >
                                {isEnabled ? <Volume2 size={20} /> : <VolumeX size={20} />}
                            </button>

                            <ThemeToggle />
                            <LanguageToggle />
                        </div>

                        <div className="hamburger" onClick={toggleMenu}>
                            {isOpen ? <X size={24} /> : <Menu size={24} />}
                        </div>
                    </div>
                </div>
            </nav>

            {isMobile &&
                createPortal(
                    <div
                        className={`mobile-menu-portal ${isOpen ? 'mobile-menu-portal--open' : ''}`}
                        onClick={() => setIsOpen(false)}
                        aria-hidden={!isOpen}
                    >
                        <div className="mobile-menu-glass" onClick={(e) => e.stopPropagation()}>
                            {navLinksContent}
                        </div>
                    </div>,
                    document.body
                )}
        </>
    );
}
