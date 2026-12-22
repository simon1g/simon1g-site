import React from 'react';
import { Link } from 'react-router-dom';
import { Telescope, Code, Palette, Gamepad2, Mountain, Bike, Star, Tv, Music, PawPrint, Utensils } from 'lucide-react';
import discordLogo from '../assets/logos/discord-svgrepo-com.svg';
import listenBrainzLogo from '../assets/logos/listenbrainz-mark.svg';
import redditLogo from '../assets/logos/reddit-svgrepo-com.svg';
import soundcloudLogo from '../assets/logos/soundcloud-svgrepo-com.svg';
import steamLogo from '../assets/logos/steam-svgrepo-com.svg';
import youtubeLogo from '../assets/logos/youtube-svgrepo-com.svg';
import { useSound } from '../context/SoundContext';
import { useTranslation } from 'react-i18next';
import '../styles/interests.css';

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

    const interests = [
        { name: t('about.interests.astronomy.name'), icon: <Star size={32} />, description: t('about.interests.astronomy.description') },
        { name: t('about.interests.astrophotography.name'), icon: <Telescope size={32} />, description: t('about.interests.astrophotography.description') },
        { name: t('about.interests.programming.name'), icon: <Code size={32} />, description: t('about.interests.programming.description') },
        { name: t('about.interests.pixelArt.name'), icon: <Palette size={32} />, description: t('about.interests.pixelArt.description') },
        { id: 'gaming', name: t('about.interests.gaming.name'), icon: <Gamepad2 size={32} />, description: t('about.interests.gaming.description') },
        { name: t('about.interests.hiking.name'), icon: <Mountain size={32} />, description: t('about.interests.hiking.description') },
        { name: t('about.interests.cycling.name'), icon: <Bike size={32} />, description: t('about.interests.cycling.description') },
        { name: t('about.interests.anime.name'), icon: <Tv size={32} />, description: t('about.interests.anime.description') },
        { name: t('about.interests.music.name'), icon: <Music size={32} />, description: t('about.interests.music.description') },
        { name: t('about.interests.animals.name'), icon: <PawPrint size={32} />, description: t('about.interests.animals.description') },
        { name: t('about.interests.cooking.name'), icon: <Utensils size={32} />, description: t('about.interests.cooking.description') },
    ];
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
                        {activeInterest.id === 'gaming' && (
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
                    const isActive = activeInterest?.name === item.name;
                    return (
                        <div className="interest-item-wrapper" key={item.name}>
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
                            {item.id === 'gaming' && isActive && (
                                <div className="about-games-link about-games-link--mobile">
                                    {renderGamesLink()}
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>

            <p className="about-links-text">
                {t('about.socialsLinks')}
            </p>

            <div className="about-socials">
                <a href="https://discord.com/users/385106645052686339" target="_blank" rel="noopener noreferrer" className="about-social-link discord" onMouseEnter={playHover} onClick={playClick}>
                    <SocialLogo src={discordLogo} />
                    <span>Discord</span>
                </a>
                <a href="https://www.youtube.com/@imon1G" target="_blank" rel="noopener noreferrer" className="about-social-link youtube" onMouseEnter={playHover} onClick={playClick}>
                    <SocialLogo src={youtubeLogo} />
                    <span>YouTube</span>
                </a>
                <a href="https://soundcloud.com/simon1g-xyz" target="_blank" rel="noopener noreferrer" className="about-social-link soundcloud" onMouseEnter={playHover} onClick={playClick}>
                    <SocialLogo src={soundcloudLogo} />
                    <span>SoundCloud</span>
                </a>
                <a href="https://www.reddit.com/user/_ssSimon_/" target="_blank" rel="noopener noreferrer" className="about-social-link reddit" onMouseEnter={playHover} onClick={playClick}>
                    <SocialLogo src={redditLogo} />
                    <span>Reddit</span>
                </a>
                <a href="https://steamcommunity.com/id/simon1g/" target="_blank" rel="noopener noreferrer" className="about-social-link steam" onMouseEnter={playHover} onClick={playClick}>
                    <SocialLogo src={steamLogo} />
                    <span>Steam</span>
                </a>
                <a href="https://listenbrainz.org/user/simon1g/" target="_blank" rel="noopener noreferrer" className="about-social-link listenbrainz" onMouseEnter={playHover} onClick={playClick}>
                    <SocialLogo src={listenBrainzLogo} />
                    <span>ListenBrainz</span>
                </a>
            </div>
            <div className="glass-card about-card bio">
                <p className="about-card-text">
                    {t('about.bio').split('(POLSKA GUROM)').map((part, i, arr) => (
                        <React.Fragment key={i}>
                            {part}
                            {i < arr.length - 1 && (
                                <a href="https://tenor.com/view/polska-gurom-polska-gurom-pudzian-pudzianowski-gif-21488300" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent-color)' }}>POLSKA GUROM</a>
                            )}
                        </React.Fragment>
                    ))}
                </p>
            </div>
        </div>
    );
}
