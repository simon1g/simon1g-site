import React from 'react';
import { Link } from 'react-router-dom';
import { useSound } from '../context/SoundContext';
import { useTranslation } from 'react-i18next';
import { useHoliday } from '../hooks/useHoliday';

export default function Home() {
    const { playHover, playClick } = useSound();
    const { t } = useTranslation();
    const holiday = useHoliday();
    const isBirthday = holiday === 'birthday';

    return (
        <div className="container section home-page">
            <h1 className="home-title">
                {t('home.title')}{' '}
                <span className={isBirthday ? 'birthday-name' : undefined}>
                    simon1g
                    {isBirthday && <span className="party-hat" aria-hidden="true" />}
                </span>
                {isBirthday && <span className="party-popper" aria-hidden="true">🎉</span>}
            </h1>
            <p className="home-description">
                {t('home.description')}
            </p>

            <div className="home-links">
                <Link to="/pixelart" className="home-btn" onMouseEnter={playHover} onClick={playClick}>{t('nav.pixelArt')}</Link>
                <Link to="/photography" className="home-btn" onMouseEnter={playHover} onClick={playClick}>{t('nav.photography')}</Link>
                <Link to="/astropics" className="home-btn" onMouseEnter={playHover} onClick={playClick}>{t('nav.astrophotography')}</Link>
                <Link to="/about" className="home-btn" onMouseEnter={playHover} onClick={playClick}>{t('nav.about')}</Link>
                <Link to="/guestbook" className="home-btn" onMouseEnter={playHover} onClick={playClick}>{t('nav.guestbook')}</Link>
                <Link to="/send-message" className="home-btn" onMouseEnter={playHover} onClick={playClick}>{t('nav.sendMessage')}</Link>
            </div>

           {/* <p style={{ marginTop: '3rem', color: 'var(--text-secondary)', fontSize: '1.2rem' }}>
               {t('home.question')} <a href="https://ngl.link/simon1g" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent-color)', textDecoration: 'none', fontWeight: '600' }} onMouseEnter={playHover} onClick={playClick}>ngl</a> {t('home.toMe')}
            </p>*/}
        </div>
    );
}
