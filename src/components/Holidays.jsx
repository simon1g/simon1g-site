import React, { useMemo } from 'react';
import { useHoliday } from '../hooks/useHoliday';
import '../styles/holidays.css';

const SNOWFLAKE_COUNT = 60;
const holidaySeed = Math.random() * 10000;

const createPrng = (seed) => {
    let value = seed;
    return () => {
        value = (value * 9301 + 49297) % 233280;
        return value / 233280;
    };
};

const Snowfall = () => {
    const flakes = useMemo(() => {
        const random = createPrng(1206);
        const crystalRandom = createPrng(1207);
        return Array.from({ length: SNOWFLAKE_COUNT }, (_, id) => {
            const duration = 10 + random() * 12;
            return {
                id,
                left: random() * 100,
                size: 3 + random() * 7,
                duration,
                delay: -random() * duration,
                drift: -60 + random() * 120,
                opacity: 0.35 + random() * 0.55,
                isCrystal: crystalRandom() < 0.4,
            };
        });
    }, []);

    return (
        <div className="holiday-overlay snowfall" aria-hidden="true">
            {flakes.map((flake) => (
                <div
                    key={flake.id}
                    className={`snowflake${flake.isCrystal ? ' snowflake--crystal' : ''}`}
                    style={{
                        '--left': `${flake.left}%`,
                        '--size': `${flake.size}px`,
                        '--duration': `${flake.duration}s`,
                        '--delay': `${flake.delay}s`,
                        '--drift': `${flake.drift}px`,
                        '--opacity': flake.opacity,
                    }}
                />
            ))}
        </div>
    );
};

const NewYear = () => {
    const { fireworks, confetti } = useMemo(() => {
        const random = createPrng(holidaySeed);
        const fireworkCount = 8 + Math.floor(random() * 5);
        const colors = ['#ffd166', '#ef476f', '#06d6a0', '#118ab2', '#a78bfa'];

        return {
            fireworks: Array.from({ length: fireworkCount }, (_, id) => {
                const particleCount = 16 + Math.floor(random() * 9);
                return {
                    id,
                    x: 8 + random() * 84,
                    y: 12 + random() * 48,
                    delay: -random() * 4,
                    duration: 2.2 + random() * 1.4,
                    scale: 0.7 + random() * 0.6,
                    color: colors[id % colors.length],
                    particles: Array.from({ length: particleCount }, (_, particleId) => {
                        const distance = 42 + random() * 72;
                        return {
                            id: particleId,
                            angle: particleId * (360 / particleCount) + (random() - 0.5) * 18,
                            distance,
                            sway: (random() - 0.5) * 34,
                            size: 0.55 + random() * 0.85,
                            opacity: 0.65 + random() * 0.35,
                        };
                    }),
                };
            }),
            confetti: Array.from({ length: 45 }, (_, id) => ({
                id,
                x: random() * 100,
                delay: -random() * 7,
                duration: 5 + random() * 5,
                color: colors[id % colors.length],
            })),
        };
    }, []);

    return (
        <div className="holiday-overlay new-year" aria-hidden="true">
            {fireworks.map((firework) => (
                <span
                    key={firework.id}
                    className="firework"
                    style={{
                        '--x': `${firework.x}%`,
                        '--y': `${firework.y}%`,
                        '--delay': `${firework.delay}s`,
                        '--duration': `${firework.duration}s`,
                        '--scale': firework.scale,
                        '--firework-color': firework.color,
                    }}
                >
                    {firework.particles.map((particle) => (
                        <span
                            key={particle.id}
                            className="firework-particle"
                            style={{
                                '--angle': `${particle.angle}deg`,
                                '--distance-negative': `-${particle.distance}px`,
                                '--distance-far': `-${particle.distance * 1.15}px`,
                                '--sway': `${particle.sway}px`,
                                '--sway-far': `${particle.sway * 1.25}px`,
                                '--particle-size': `${particle.size * 5}px`,
                                '--particle-opacity': particle.opacity,
                            }}
                        />
                    ))}
                </span>
            ))}
            {confetti.map((piece) => (
                <span
                    key={piece.id}
                    className="confetti"
                    style={{
                        '--x': `${piece.x}%`,
                        '--delay': `${piece.delay}s`,
                        '--duration': `${piece.duration}s`,
                        '--color': piece.color,
                    }}
                />
            ))}
        </div>
    );
};

const Easter = () => {
    const emotes = useMemo(() => {
        const random = createPrng(holidaySeed + 1);
        const count = 8 + Math.floor(random() * 5);

        return Array.from({ length: count }, (_, id) => ({
            id,
            duration: 9 + random() * 8,
            delay: -random() * 14,
            bottom: 0.5 + random() * 2.5,
            size: 2 + random() * 2.5,
            curve: (random() - 0.5) * 70,
            curveTwo: (random() - 0.5) * 95,
            curveThree: (random() - 0.5) * 65,
            hop: 24 + random() * 28,
            hopDuration: 0.65 + random() * 0.7,
            tilt: (random() - 0.5) * 14,
        }));
    }, []);

    return (
        <div className="holiday-overlay easter" aria-hidden="true">
            {emotes.map((emote) => (
                <span
                    key={emote.id}
                    className="easter-crossing"
                    style={{
                        '--duration': `${emote.duration}s`,
                        '--delay': `${emote.delay}s`,
                        '--bottom': `${emote.bottom}rem`,
                        '--curve': `${emote.curve}px`,
                        '--curve-two': `${emote.curveTwo}px`,
                        '--curve-three': `${emote.curveThree}px`,
                        '--hop': `${emote.hop}px`,
                        '--hop-negative': `-${emote.hop}px`,
                        '--hop-duration': `${emote.hopDuration}s`,
                        '--tilt': `${emote.tilt}deg`,
                    }}
                >
                    <span
                        className="easter-emote easter-bunny"
                        style={{ '--size': `${emote.size}rem` }}
                    >
                        🐇
                    </span>
                </span>
            ))}
        </div>
    );
};

const PumpkinPatch = ({ side }) => (
    <div className={`pumpkin-patch pumpkin-patch-${side}`} aria-hidden="true">
        {Array.from({ length: 5 }, (_, id) => (
            <span
                key={id}
                className="pumpkin"
                style={{
                    '--x': `${8 + id * 20}%`,
                    '--bottom': `${(id % 3) * 0.35}rem`,
                    '--size': `${2.2 + (id % 2) * 0.5}rem`,
                    '--rotation': `${-8 + id * 4}deg`,
                }}
            >
                🎃
            </span>
        ))}
    </div>
);

const Halloween = () => {
    const bats = useMemo(() => {
        const random = createPrng(holidaySeed + 2);
        const count = 4 + Math.floor(random() * 5);

        return Array.from({ length: count }, (_, id) => ({
            id,
            top: 8 + random() * 58,
            duration: 7 + random() * 7,
            delay: -random() * 14,
            size: 1.8 + random() * 2.2,
            path: (random() - 0.5) * 42,
            pathTwo: (random() - 0.5) * 54,
            pathThree: (random() - 0.5) * 38,
        }));
    }, []);

    return (
        <div className="holiday-overlay halloween" aria-hidden="true">
            <PumpkinPatch side="left" />
            <PumpkinPatch side="right" />
            {bats.map((bat) => (
                <span
                    key={bat.id}
                    className="halloween-bat"
                    style={{
                        '--top': `${bat.top}%`,
                        '--duration': `${bat.duration}s`,
                        '--delay': `${bat.delay}s`,
                        '--size': `${bat.size}rem`,
                        '--path': `${bat.path}px`,
                        '--path-two': `${bat.pathTwo}px`,
                        '--path-three': `${bat.pathThree}px`,
                    }}
                >
                    🦇
                </span>
            ))}
        </div>
    );
};

const Christmas = () => {
    const gifts = [
        { id: 0, left: 10, bottom: 0.4, size: 2.4, rotation: -9 },
        { id: 1, left: 25, bottom: 1.8, size: 3.2, rotation: 7 },
        { id: 2, left: 39, bottom: 0.2, size: 2.8, rotation: -4 },
        { id: 3, left: 53, bottom: 1.1, size: 3.6, rotation: 11 },
        { id: 4, left: 68, bottom: 0.6, size: 2.6, rotation: -12 },
        { id: 5, left: 82, bottom: 1.9, size: 3.1, rotation: 5 },
        { id: 6, left: 91, bottom: 0.1, size: 2.3, rotation: 13 },
    ];

    return (
        <div className="holiday-overlay christmas" aria-hidden="true">
            <div className="christmas-scene">
                <span className="christmas-tree">🎄</span>
                <div className="christmas-gifts">
                    {gifts.map((gift) => (
                        <span
                            key={gift.id}
                            className="christmas-gift"
                            style={{
                                '--gift-left': `${gift.left}%`,
                                '--gift-bottom': `${gift.bottom}rem`,
                                '--gift-size': `${gift.size}rem`,
                                '--gift-rotation': `${gift.rotation}deg`,
                            }}
                        >
                            🎁
                        </span>
                    ))}
                </div>
            </div>
        </div>
    );
};

const Holidays = () => {
    const holiday = useHoliday();

    if (holiday === 'snow') return <Snowfall />;
    if (holiday === 'christmas') {
        return (
            <>
                <Snowfall />
                <Christmas />
            </>
        );
    }
    if (holiday === 'new-year') return <NewYear />;
    if (holiday === 'easter') return <Easter />;
    if (holiday === 'halloween') return <Halloween />;
    return null;
};

export default Holidays;
