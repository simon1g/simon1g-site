import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { NavLink } from 'react-router-dom';
import { Menu, X, Volume2, VolumeX } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import LanguageToggle from './LanguageToggle';
import { useSound } from '../context/SoundContext';
import { useListenBrainz } from '../context/ListenBrainzContext';
import { useTranslation } from 'react-i18next';
import '../styles/navbar.css';

const MOBILE_BREAKPOINT = 768;

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [isMobile, setIsMobile] = useState(false);
    const { isOnline } = useListenBrainz();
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
        if (!isOpen) return;
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') setIsOpen(false);
        };
        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [isOpen]);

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
                    key={item.path}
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
                                aria-label={isOnline ? t('nav.online') : t('nav.offline')}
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

                        <button
                            type="button"
                            className="hamburger"
                            onClick={toggleMenu}
                            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
                            aria-expanded={isOpen}
                            aria-controls="mobile-nav-menu"
                        >
                            {isOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </nav>

            {isMobile &&
                createPortal(
                    <div
                        id="mobile-nav-menu"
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
