import React from 'react';
import { Link } from 'react-router-dom';
import {
    Telescope,
    Code,
    Palette,
    Gamepad2,
    Mountain,
    Bike,
    Star,
    Tv,
    Music,
    PawPrint,
    Utensils,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useSound } from '../context/SoundContext';
import discordLogo from '../assets/logos/discord-svgrepo-com.svg';
import listenBrainzLogo from '../assets/logos/listenbrainz-mark.svg';
import redditLogo from '../assets/logos/reddit-svgrepo-com.svg';
import soundcloudLogo from '../assets/logos/soundcloud-svgrepo-com.svg';
import steamLogo from '../assets/logos/steam-svgrepo-com.svg';
import youtubeLogo from '../assets/logos/youtube-svgrepo-com.svg';

const SOCIAL_LINKS = [
    { name: 'Discord', className: 'discord', href: 'https://discord.com/users/385106645052686339', logo: discordLogo },
    { name: 'YouTube', className: 'youtube', href: 'https://www.youtube.com/@imon1G', logo: youtubeLogo },
    { name: 'SoundCloud', className: 'soundcloud', href: 'https://soundcloud.com/simon1g-xyz', logo: soundcloudLogo },
    { name: 'Reddit', className: 'reddit', href: 'https://www.reddit.com/user/_ssSimon_/', logo: redditLogo },
    { name: 'Steam', className: 'steam', href: 'https://steamcommunity.com/id/simon1g/', logo: steamLogo },
    { name: 'ListenBrainz', className: 'listenbrainz', href: 'https://listenbrainz.org/user/simon1g/', logo: listenBrainzLogo },
];

const INTEREST_DEFS = [
    { key: 'astronomy', icon: Star },
    { key: 'astrophotography', icon: Telescope },
    { key: 'programming', icon: Code },
    { key: 'pixelArt', icon: Palette },
    { key: 'gaming', icon: Gamepad2, hasGamesLink: true },
    { key: 'hiking', icon: Mountain },
    { key: 'cycling', icon: Bike },
    { key: 'anime', icon: Tv },
    { key: 'music', icon: Music },
    { key: 'animals', icon: PawPrint },
    { key: 'cooking', icon: Utensils },
];

const POLSKA_GUROM_URL = 'https://tenor.com/view/polska-gurom-polska-gurom-pudzian-pudzianowski-gif-21488300';

const SocialLogo = ({ src }) => (
    <span
        className="about-social-logo"
        aria-hidden="true"
        style={{ maskImage: `url("${src}")`, WebkitMaskImage: `url("${src}")` }}
    />
);

export default function About() {
    const { playHover, playClick } = useSound();
    const { t } = useTranslation();
    const [activeInterest, setActiveInterest] = React.useState(null);

    const interests = INTEREST_DEFS.map(({ key, icon, hasGamesLink }) => ({
        id: key,
        hasGamesLink,
        name: t(`about.interests.${key}.name`),
        description: t(`about.interests.${key}.description`),
        icon: React.createElement(icon, { size: 32 }),
    }));

    const renderGamesLink = () => (
        <Link to="/about/games" className="home-btn" onMouseEnter={playHover} onClick={playClick}>
            <Gamepad2 size={20} />
            {t('about.gamesLink')}
        </Link>
    );

    return (
        <div className="container section">
            <h2 className="section-title">{t('about.title')}</h2>

            <div className="glass-card about-card intro">
                <p className="about-card-text">
                    {t('about.intro')}
                </p>
                <p className="about-card-text about-card-bio">
                    {t('about.bio').split('(POLSKA GUROM)').map((part, i, arr) => (
                        <React.Fragment key={i}>
                            {part}
                            {i < arr.length - 1 && (
                                <a
                                    href={POLSKA_GUROM_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    style={{ color: 'var(--accent-color)' }}
                                >
                                    POLSKA GUROM
                                </a>
                            )}
                        </React.Fragment>
                    ))}
                </p>
            </div>

            <p className="about-links-text">
                {t('about.socialsLinks')}
            </p>

            <div className="about-socials">
                {SOCIAL_LINKS.map((social) => (
                    <a
                        key={social.name}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`about-social-link ${social.className}`}
                        onMouseEnter={playHover}
                        onClick={playClick}
                    >
                        <SocialLogo src={social.logo} />
                        <span>{social.name}</span>
                    </a>
                ))}
            </div>

            <div className="mobile-hint">
                <p>{t('about.mobileHint')}</p>
            </div>

            <div className={`interest-detail-view ${activeInterest ? 'visible' : ''}`}>
                {activeInterest ? (
                    <div className="detail-content">
                        <div className="detail-header">
                            {activeInterest.icon}
                            <h3>{activeInterest.name}</h3>
                        </div>
                        <p>{activeInterest.description}</p>
                        {activeInterest.hasGamesLink && (
                            <div className="about-games-link about-games-link--desktop">
                                {renderGamesLink()}
                            </div>
                        )}
                    </div>
                ) : (
                    <div className="detail-placeholder">
                        <p>{t('about.detailPlaceholder')}</p>
                    </div>
                )}
            </div>

            <div className="interests-container">
                {interests.map((item) => {
                    const isActive = activeInterest?.id === item.id;
                    return (
                        <div className="interest-item-wrapper" key={item.id}>
                            <button
                                type="button"
                                className={`interest-item ${isActive ? 'active' : ''}`}
                                aria-expanded={isActive}
                                onClick={() => {
                                    playClick();
                                    setActiveInterest(isActive ? null : item);
                                }}
                                onMouseEnter={playHover}
                            >
                                <div className="interest-header">
                                    <div className="interest-icon">
                                        {item.icon}
                                    </div>
                                    <span className="interest-name">{item.name}</span>
                                </div>
                                <div className={`interest-inline-description ${isActive ? 'visible' : ''}`}>
                                    <p>{item.description}</p>
                                </div>
                            </button>
                            {item.hasGamesLink && isActive && (
                                <div className="about-games-link about-games-link--mobile">
                                    {renderGamesLink()}
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
