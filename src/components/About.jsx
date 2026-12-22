import React from 'react';
import { Link } from 'react-router-dom';
import { Telescope, Code, Palette, Gamepad2, Mountain, Bike, Star, Tv, Youtube, Music, PawPrint, Cloud, Utensils, MessageCircle, AudioWaveform } from 'lucide-react';
import { useSound } from '../context/SoundContext';
import { useTranslation } from 'react-i18next';
import '../styles/interests.css';

const SteamIcon = ({ size = 24 }) => (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="currentColor">
        <path d="M18.102 12.129c0-0 0-0 0-0.001 0-1.564 1.268-2.831 2.831-2.831s2.831 1.268 2.831 2.831c0 1.564-1.267 2.831-2.831 2.831-0 0-0 0-0.001 0h0c-0 0-0 0-0.001 0-1.563 0-2.83-1.267-2.83-2.83 0-0 0-0 0-0.001v0zM24.691 12.135c0-2.081-1.687-3.768-3.768-3.768s-3.768 1.687-3.768 3.768c0 2.081 1.687 3.768 3.768 3.768v0c2.080-0.003 3.765-1.688 3.768-3.767v-0zM10.427 23.76l-1.841-0.762c0.524 1.078 1.611 1.808 2.868 1.808 1.317 0 2.448-0.801 2.93-1.943l0.008-0.021c0.155-0.362 0.246-0.784 0.246-1.226 0-1.757-1.424-3.181-3.181-3.181-0.405 0-0.792 0.076-1.148 0.213l0.022-0.007 1.903 0.787c0.852 0.364 1.439 1.196 1.439 2.164 0 1.296-1.051 2.347-2.347 2.347-0.324 0-0.632-0.066-0.913-0.184l0.015 0.006zM15.974 1.004c-7.857 0.001-14.301 6.046-14.938 13.738l-0.004 0.054 8.038 3.322c0.668-0.462 1.495-0.737 2.387-0.737 0.001 0 0.002 0 0.002 0h-0c0.079 0 0.156 0.005 0.235 0.008l3.575-5.176v-0.074c0.003-3.12 2.533-5.648 5.653-5.648 3.122 0 5.653 2.531 5.653 5.653s-2.531 5.653-5.653 5.653h-0.131l-5.094 3.638c0 0.065 0.005 0.131 0.005 0.199 0 0.001 0 0.002 0 0.003 0 2.342-1.899 4.241-4.241 4.241-2.047 0-3.756-1.451-4.153-3.38l-0.005-0.027-5.755-2.383c1.841 6.345 7.601 10.905 14.425 10.905 8.281 0 14.994-6.713 14.994-14.994s-6.713-14.994-14.994-14.994c-0 0-0.001 0-0.001 0h0z" />
    </svg>
);

const RedditIcon = ({ size = 24 }) => (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="currentColor">
        <path d="M12.606 20.986c-0.225 0.001-0.407 0.183-0.407 0.408 0 0.112 0.045 0.214 0.118 0.288l-0-0c0.952 0.716 2.155 1.146 3.457 1.146 0.085 0 0.17-0.002 0.255-0.006l-0.012 0c0.081 0.004 0.175 0.006 0.27 0.006 1.294 0 2.488-0.431 3.445-1.158l-0.014 0.010c0.077-0.081 0.124-0.19 0.124-0.311 0-0.101-0.033-0.194-0.089-0.269l0.001 0.001c-0.074-0.074-0.177-0.119-0.29-0.119s-0.215 0.045-0.29 0.119l0-0c-0.799 0.575-1.798 0.919-2.877 0.919-0.092 0-0.184-0.003-0.275-0.007l0.013 0.001c-0.082 0.005-0.178 0.008-0.274 0.008-1.075 0-2.070-0.345-2.88-0.93l0.014 0.010c-0.074-0.073-0.175-0.119-0.287-0.119-0.001 0-0.002 0-0.003 0h0zM19.436 16c-0.861 0.001-1.56 0.699-1.56 1.561s0.699 1.561 1.561 1.561 1.561-0.699 1.561-1.561v0c-0.002-0.862-0.7-1.56-1.562-1.561h-0zM12.563 16c0.861 0 1.56 0.699 1.56 1.56s-0.699 1.56-1.56 1.56-1.56-0.699-1.56-1.56c0-0.861 0.698-1.56 1.56-1.56h0zM22.261 6.933c0.852 0.006 1.54 0.698 1.54 1.551 0 0.857-0.694 1.551-1.551 1.551-0.828 0-1.505-0.65-1.549-1.467l-0-0.004-3.245-0.684-1 4.682c2.185 0.049 4.201 0.737 5.878 1.884l-0.037-0.024c0.38-0.379 0.905-0.614 1.485-0.614 0.008 0 0.017 0 0.025 0h-0.001c1.21 0.001 2.191 0.982 2.192 2.192v0c-0.007 0.88-0.513 1.64-1.249 2.011l-0.013 0.006c0.033 0.191 0.052 0.412 0.052 0.637 0 0.005 0 0.009-0 0.014v-0.001c0 3.367-3.911 6.086-8.752 6.086s-8.752-2.719-8.752-6.086c0-0.001 0-0.003 0-0.005 0-0.234 0.020-0.463 0.057-0.687l-0.003 0.024c-0.771-0.35-1.298-1.114-1.298-2.001 0-1.21 0.981-2.191 2.191-2.191 0 0 0.001 0 0.001 0h-0c0.586 0.006 1.116 0.238 1.509 0.613l-0.001-0.001c1.66-1.148 3.711-1.841 5.924-1.858l0.004-0 1.106-5.226c0.028-0.103 0.090-0.189 0.173-0.245l0.002-0.001c0.063-0.037 0.139-0.059 0.22-0.059 0.027 0 0.054 0.003 0.080 0.007l-0.003-0 3.631 0.771c0.247-0.522 0.77-0.876 1.375-0.876 0.003 0 0.007 0 0.010 0h-0.001zM16 1.004c0 0 0 0-0 0-8.282 0-14.996 6.714-14.996 14.996s6.714 14.996 14.996 14.996c8.282 0 14.996-6.714 14.996-14.996 0-4.141-1.678-7.89-4.392-10.604v0c-2.714-2.714-6.463-4.392-10.604-4.392v0z" />
    </svg>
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
                    <MessageCircle size={24} />
                    <span>Discord</span>
                </a>
                <a href="https://www.youtube.com/@imon1G" target="_blank" rel="noopener noreferrer" className="about-social-link youtube" onMouseEnter={playHover} onClick={playClick}>
                    <Youtube size={24} />
                    <span>YouTube</span>
                </a>
              {/*  <a href="https://ngl.link/simon1g" target="_blank" rel="noopener noreferrer" className="about-social-link ngl" onMouseEnter={playHover} onClick={playClick}>
                    <NGLIcon size={24} />
                    <span>NGL</span>
                </a> */}
                <a href="https://soundcloud.com/simon1g-xyz" target="_blank" rel="noopener noreferrer" className="about-social-link soundcloud" onMouseEnter={playHover} onClick={playClick}>
                    <Cloud size={24} />
                    <span>SoundCloud</span>
                </a>
                <a href="https://www.reddit.com/user/_ssSimon_/" target="_blank" rel="noopener noreferrer" className="about-social-link reddit" onMouseEnter={playHover} onClick={playClick}>
                    <RedditIcon size={24} />
                    <span>Reddit</span>
                </a>
                <a href="https://steamcommunity.com/id/simon1g/" target="_blank" rel="noopener noreferrer" className="about-social-link steam" onMouseEnter={playHover} onClick={playClick}>
                    <SteamIcon size={24} />
                    <span>Steam</span>
                </a>
                <a href="https://listenbrainz.org/user/simon1g/" target="_blank" rel="noopener noreferrer" className="about-social-link listenbrainz" onMouseEnter={playHover} onClick={playClick}>
                    <AudioWaveform size={24} />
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
