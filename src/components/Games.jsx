import games from '../games.json';
import { useSound } from '../context/SoundContext';
import { useTranslation } from 'react-i18next';
import LazyImage from './LazyImage';
import '../styles/games.css';

const gameIcons = Object.fromEntries(
    Object.entries(import.meta.glob('../assets/games/*.webp', {
        eager: true,
        import: 'default',
    })).map(([path, url]) => [path.split('/').pop(), url])
);

export default function Games() {
    const { playHover, playClick } = useSound();
    const { t } = useTranslation();

    return (
        <div className="container section">
            <h2 className="section-title">{t('games.title')}</h2>
            <div className="games-grid">
                {games.map((game) => (
                    <a
                        key={game.name}
                        href={game.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="game-card"
                        aria-label={`Open ${game.name} page`}
                        title={game.name}
                        onMouseEnter={playHover}
                        onClick={playClick}
                    >
                        <LazyImage
                            src={gameIcons[game.icon.split('/').pop().replace(/\.[^.]+$/, '.webp')]}
                            alt={game.name}
                            className="game-icon"
                            loading="lazy"
                        />
                    </a>
                ))}
            </div>
        </div>
    );
}
