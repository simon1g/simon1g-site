import React from 'react';
import { Link } from 'react-router-dom';
import { useSound } from '../context/SoundContext';
import { useTranslation } from 'react-i18next';
import { useHoliday } from '../hooks/useHoliday';
import SiteButtons from '../components/ui/SiteButtons';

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

            <div className="home-actions">
                <div className="home-links">
                    <Link to="/pixelart" className="home-btn" onMouseEnter={playHover} onClick={playClick}>{t('nav.pixelArt')}</Link>
                    <Link to="/photography" className="home-btn" onMouseEnter={playHover} onClick={playClick}>{t('nav.photography')}</Link>
                    <Link to="/astropics" className="home-btn" onMouseEnter={playHover} onClick={playClick}>{t('nav.astrophotography')}</Link>
                    <Link to="/about" className="home-btn" onMouseEnter={playHover} onClick={playClick}>{t('nav.about')}</Link>
                    <Link to="/guestbook" className="home-btn" onMouseEnter={playHover} onClick={playClick}>{t('nav.guestbook')}</Link>
                    <Link to="/send-message" className="home-btn" onMouseEnter={playHover} onClick={playClick}>{t('nav.sendMessage')}</Link>
                </div>

                <SiteButtons />
            </div>
        </div>
    );
}
