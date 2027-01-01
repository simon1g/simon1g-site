import games from '../data/games.json';
import { useSound } from '../context/SoundContext';
import { useTranslation } from 'react-i18next';
import { useEffect, useRef, useState } from 'react';
import LazyImage from '../components/ui/LazyImage';

const gameIconLoaders = Object.fromEntries(
    Object.entries(import.meta.glob('../assets/games/*.webp', {
        import: 'default',
    })).map(([path, loader]) => [path.split('/').pop(), loader])
);

function GameCard({ game }) {
    const cardRef = useRef(null);
    const [iconSrc, setIconSrc] = useState(null);
    const { playHover, playClick } = useSound();

    useEffect(() => {
        const card = cardRef.current;
        if (!card) return undefined;

        let cancelled = false;
        const loadIcon = async () => {
            const iconName = game.icon.split('/').pop();
            const loadIconUrl = gameIconLoaders[iconName];
            if (!loadIconUrl) return;

            const url = await loadIconUrl();
            if (!cancelled) setIconSrc(url);
        };

        if (!('IntersectionObserver' in window)) {
            loadIcon();
            return () => {
                cancelled = true;
            };
        }

        const observer = new IntersectionObserver((entries) => {
            if (entries.some((entry) => entry.isIntersecting)) {
                observer.disconnect();
                loadIcon();
            }
        }, { rootMargin: '300px 0px' });

        observer.observe(card);
        return () => {
            cancelled = true;
            observer.disconnect();
        };
    }, [game.icon]);

    return (
        <a
            ref={cardRef}
            href={game.url}
            target="_blank"
            rel="noopener noreferrer"
            className="game-card"
            aria-label={`Open ${game.name} page`}
            title={game.name}
            onMouseEnter={playHover}
            onClick={playClick}
        >
            {iconSrc && (
                <LazyImage
                    src={iconSrc}
                    alt={game.name}
                    className="game-icon"
                    loading="lazy"
                />
            )}
        </a>
    );
}

export default function Games() {
    const { t } = useTranslation();

    return (
        <div className="container section">
            <h2 className="section-title">{t('games.title')}</h2>
            <div className="games-grid">
                {games.map((game) => (
                    <GameCard key={game.name} game={game} />
                ))}
            </div>
        </div>
    );
}
