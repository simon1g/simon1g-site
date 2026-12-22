import React, { useMemo } from 'react';
import '../styles/background.css';

const PARABOLA_YMIN = 0.15;
const PARABOLA_YSPREAD = 0.55;
const PARABOLA_XRANGE = [0.06, 0.94];

// Deterministic seed for SSR/initial hydration; randomized after mount on the client.
const DEFAULT_SEED = 1337;

// Simple pure deterministic pseudo-random generator
const createPrng = (seed) => {
    let s = seed;
    return () => {
        const x = Math.sin(s++) * 10000;
        return x - Math.floor(x);
    };
};

/** Random point on a parabola (percent 0–1): vertex at center top, arc across width. */
const randomPointOnParabola = (prng, yOffset = 0) => {
    const t = prng();
    const x = PARABOLA_XRANGE[0] + t * (PARABOLA_XRANGE[1] - PARABOLA_XRANGE[0]);
    const xNorm = x - 0.5;
    const y = PARABOLA_YMIN + PARABOLA_YSPREAD * (xNorm * xNorm) + yOffset;
    return { x: x * 100, y: y * 100 };
};

/** Random clouds on the same parabolic band as the sun (safe area %). */
const randomCloudsOnParabola = (prng, count = 10) =>
    Array.from({ length: count }, (_, i) => {
        const { x, y } = randomPointOnParabola(prng, (prng() - 0.5) * 0.04);
        return {
            id: i,
            left: x,
            top: y,
            scale: 0.5 + prng() * 0.9,
            opacity: 0.4 + prng() * 0.5,
        };
    });

const Background = () => {
    const [seed, setSeed] = React.useState(DEFAULT_SEED);
    const bgRef = React.useRef(null);
    const targetPos = React.useRef({ x: 0, y: 0 });
    const currentPos = React.useRef({ x: 0, y: 0 });

    React.useEffect(() => {
        const rafId = requestAnimationFrame(() => {
            setSeed(Math.random() * 10000);
        });
        return () => cancelAnimationFrame(rafId);
    }, []);

    React.useEffect(() => {
        let rafId;

        const update = () => {
            // Smooth interpolation (lerp)
            currentPos.current.x += (targetPos.current.x - currentPos.current.x) * 0.1;
            currentPos.current.y += (targetPos.current.y - currentPos.current.y) * 0.1;

            if (bgRef.current) {
                bgRef.current.style.setProperty('--mouse-x', currentPos.current.x.toString());
                bgRef.current.style.setProperty('--mouse-y', currentPos.current.y.toString());
            }
            rafId = requestAnimationFrame(update);
        };

        const handleMouseMove = (e) => {
            targetPos.current = {
                x: (e.clientX / window.innerWidth) * 2 - 1,
                y: (e.clientY / window.innerHeight) * 2 - 1
            };
        };

        const handleOrientation = (e) => {
            if (e.gamma === null || e.beta === null) return;
            // Normalize to roughly -1 to 1. Gamma is tilt L/R, Beta is tilt F/B.
            targetPos.current = {
                x: Math.max(-1, Math.min(1, e.gamma / 30)),
                y: Math.max(-1, Math.min(1, (e.beta - 45) / 30))
            };
        };

        rafId = requestAnimationFrame(update);
        window.addEventListener('mousemove', handleMouseMove);

        const requestPermission = () => {
            if (typeof DeviceOrientationEvent.requestPermission === 'function') {
                DeviceOrientationEvent.requestPermission()
                    .then(response => {
                        if (response === 'granted') {
                            window.addEventListener('deviceorientation', handleOrientation);
                        }
                    })
                    .catch(console.error);
            }
            window.removeEventListener('click', requestPermission);
            window.removeEventListener('touchstart', requestPermission);
        };

        if (window.DeviceOrientationEvent) {
            window.addEventListener('deviceorientation', handleOrientation);
            window.addEventListener('click', requestPermission);
            window.addEventListener('touchstart', requestPermission);
        }

        return () => {
            cancelAnimationFrame(rafId);
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('deviceorientation', handleOrientation);
            window.removeEventListener('click', requestPermission);
            window.removeEventListener('touchstart', requestPermission);
        };
    }, []);

    const stars = useMemo(() => {
        const prng = createPrng(seed + 1);
        return Array.from({ length: 150 }).map((_, i) => ({
            id: i,
            top: `${prng() * 100}%`,
            left: `${prng() * 100}%`,
            size: prng() * 2 + 1,
            duration: `${prng() * 3 + 2}s`,
            delay: `${prng() * 5}s`,
            parallax: prng() * 15 + 5,
        }));
    }, [seed]);

    const shootingStars = useMemo(() => {
        const prng = createPrng(seed + 2);
        return Array.from({ length: 3 }).map((_, i) => ({
            id: i,
            top: `${prng() * 50}%`,
            left: `${prng() * 80 + 20}%`,
            delay: `${prng() * 20}s`,
            duration: `${prng() * 2 + 3}s`,
        }));
    }, [seed]);

    const sunPosition = useMemo(() => {
        const prng = createPrng(seed + 3);
        const pos = randomPointOnParabola(prng);
        return { ...pos, parallax: 15 };
    }, [seed]);

    const clouds = useMemo(() => {
        const prng = createPrng(seed + 4);
        const baseClouds = randomCloudsOnParabola(prng, 10);
        return baseClouds.map(c => ({
            ...c,
            parallax: prng() * 20 + 10
        }));
    }, [seed]);

    return (
        <div className="background" ref={bgRef}>
            <div className="star-container">
                {stars.map((star) => (
                    <div
                        key={star.id}
                        className="star twinkle"
                        style={{
                            top: star.top,
                            left: star.left,
                            width: `${star.size}px`,
                            height: `${star.size}px`,
                            '--duration': star.duration,
                            '--parallax': star.parallax,
                            animationDelay: star.delay,
                            transform: `translate(calc(var(--mouse-x) * var(--parallax) * 1px), calc(var(--mouse-y) * var(--parallax) * 1px))`
                        }}
                    />
                ))}
                {shootingStars.map((sStar) => (
                    <div
                        key={sStar.id}
                        className="shooting-star"
                        style={{
                            top: sStar.top,
                            left: sStar.left,
                            animationDelay: sStar.delay,
                            animationDuration: sStar.duration,
                        }}
                    />
                ))}
            </div>
            <div className="light-sun-wrap" aria-hidden="true">
                <div className="light-sun-layer">
                    <div
                        className="sun"
                        style={{
                            left: `${sunPosition.x}%`,
                            top: `${sunPosition.y}%`,
                            '--parallax': sunPosition.parallax,
                            transform: `translate(calc(-50% + var(--mouse-x) * var(--parallax) * 1px), calc(-50% + var(--mouse-y) * var(--parallax) * 1px))`,
                        }}
                    />
                </div>
                <div className="light-clouds-layer">
                    {clouds.map((cloud) => (
                        <div
                            key={cloud.id}
                            className="cloud"
                            style={{
                                left: `${cloud.left}%`,
                                top: `${cloud.top}%`,
                                '--parallax': cloud.parallax,
                                transform: `translate(calc(-50% + var(--mouse-x) * var(--parallax) * 1px), calc(-50% + var(--mouse-y) * var(--parallax) * 1px)) scale(${cloud.scale})`,
                                opacity: cloud.opacity,
                            }}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Background;
