import React, { useMemo } from 'react';
import { createSinePrng } from '../../utils/prng';

const PARABOLA_YMIN = 0.15;
const PARABOLA_YSPREAD = 0.55;
const PARABOLA_XRANGE = [0.06, 0.94];

// Deterministic seed for SSR/initial hydration to avoid mismatch and mount-time re-render.
const DEFAULT_SEED = 1337;
const STAR_COUNT = 150;
const LERP_FACTOR = 0.1;
const SETTLE_EPSILON = 0.001;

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
    const canvasRef = React.useRef(null);
    const lightWrapRef = React.useRef(null);
    const sunRef = React.useRef(null);
    const cloudRefs = React.useRef([]);
    const targetPos = React.useRef({ x: 0, y: 0 });
    const currentPos = React.useRef({ x: 0, y: 0 });

    React.useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext('2d');
        if (!canvas || !ctx) return undefined;

        const seed = Math.random() * 10000;

        // Randomize sun & clouds on every refresh without triggering a React re-render or hydration mismatch.
        const sunPrng = createSinePrng(seed + 3);
        const nextSun = randomPointOnParabola(sunPrng);
        if (sunRef.current) {
            sunRef.current.style.left = `${nextSun.x}%`;
            sunRef.current.style.top = `${nextSun.y}%`;
        }

        const cloudPrng = createSinePrng(seed + 4);
        const nextClouds = randomCloudsOnParabola(cloudPrng, 10);
        nextClouds.forEach((cloud, i) => {
            const el = cloudRefs.current[i];
            if (!el) return;
            const parallax = cloudPrng() * 20 + 10;
            el.style.left = `${cloud.left}%`;
            el.style.top = `${cloud.top}%`;
            el.style.setProperty('--parallax', String(parallax));
            el.style.transform = `translate(calc(-50% + var(--mouse-x, 0) * var(--parallax) * 1px), calc(-50% + var(--mouse-y, 0) * var(--parallax) * 1px)) scale(${cloud.scale})`;
            el.style.opacity = String(cloud.opacity);
        });

        const prng = createSinePrng(seed + 1);
        const stars = Array.from({ length: STAR_COUNT }, () => {
            const duration = prng() * 3 + 2;
            return {
                x: prng(),
                y: prng(),
                radius: (prng() * 2 + 1) * 0.5,
                phase: prng() * Math.PI * 2,
                speed: (Math.PI * 2) / (duration * 1000),
                parallax: prng() * 15 + 5,
            };
        });

        let width = window.innerWidth;
        let height = window.innerHeight;
        let rafId = null;
        let isLight = document.documentElement.getAttribute('data-theme') === 'light';
        let isHidden = document.visibilityState === 'hidden';
        const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
        let reducedMotion = motionQuery.matches;

        const resizeCanvas = () => {
            width = window.innerWidth;
            height = window.innerHeight;
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            canvas.width = Math.round(width * dpr);
            canvas.height = Math.round(height * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        };

        const applyLightParallax = () => {
            if (!lightWrapRef.current) return;
            lightWrapRef.current.style.setProperty('--mouse-x', currentPos.current.x.toFixed(4));
            lightWrapRef.current.style.setProperty('--mouse-y', currentPos.current.y.toFixed(4));
        };

        const drawStars = (now) => {
            ctx.clearRect(0, 0, width, height);
            const mx = currentPos.current.x;
            const my = currentPos.current.y;

            ctx.fillStyle = '#ffffff';
            for (let i = 0; i < stars.length; i += 1) {
                const star = stars[i];
                const twinkle = reducedMotion
                    ? 0.7
                    : 0.3 + 0.7 * (0.5 + 0.5 * Math.sin(now * star.speed + star.phase));
                const px = star.x * width + mx * star.parallax;
                const py = star.y * height + my * star.parallax;

                // Soft outer glow mirroring the previous box-shadow without GPU blur cost
                ctx.globalAlpha = twinkle * 0.22;
                ctx.beginPath();
                ctx.arc(px, py, star.radius * 2.6, 0, Math.PI * 2);
                ctx.fill();

                ctx.globalAlpha = twinkle;
                ctx.beginPath();
                ctx.arc(px, py, star.radius, 0, Math.PI * 2);
                ctx.fill();
            }
            ctx.globalAlpha = 1;
        };

        const shouldAnimateTwinkle = () => !isLight && !isHidden && !reducedMotion;

        const scheduleFrame = () => {
            if (rafId !== null || isHidden) return;
            rafId = requestAnimationFrame(tick);
        };

        const tick = (now) => {
            rafId = null;
            const dx = targetPos.current.x - currentPos.current.x;
            const dy = targetPos.current.y - currentPos.current.y;
            const moving = Math.abs(dx) > SETTLE_EPSILON || Math.abs(dy) > SETTLE_EPSILON;

            if (moving) {
                currentPos.current.x += dx * LERP_FACTOR;
                currentPos.current.y += dy * LERP_FACTOR;
            } else {
                currentPos.current.x = targetPos.current.x;
                currentPos.current.y = targetPos.current.y;
            }

            if (isLight) {
                if (moving || dx !== 0 || dy !== 0) {
                    applyLightParallax();
                }
            } else {
                drawStars(now);
            }

            if (moving || shouldAnimateTwinkle()) {
                scheduleFrame();
            }
        };

        const handleMouseMove = (e) => {
            if (reducedMotion) return;
            targetPos.current.x = (e.clientX / width) * 2 - 1;
            targetPos.current.y = (e.clientY / height) * 2 - 1;
            scheduleFrame();
        };

        const handleOrientation = (e) => {
            if (reducedMotion || e.gamma === null || e.beta === null) return;
            targetPos.current.x = Math.max(-1, Math.min(1, e.gamma / 30));
            targetPos.current.y = Math.max(-1, Math.min(1, (e.beta - 45) / 30));
            scheduleFrame();
        };

        const handleResize = () => {
            resizeCanvas();
            if (!isLight) drawStars(performance.now());
        };

        const handleVisibilityChange = () => {
            isHidden = document.visibilityState === 'hidden';
            if (isHidden) {
                if (rafId !== null) {
                    cancelAnimationFrame(rafId);
                    rafId = null;
                }
            } else if (!isLight) {
                drawStars(performance.now());
                if (shouldAnimateTwinkle()) scheduleFrame();
            }
        };

        const handleMotionChange = (e) => {
            reducedMotion = e.matches;
            if (reducedMotion) {
                targetPos.current.x = 0;
                targetPos.current.y = 0;
                currentPos.current.x = 0;
                currentPos.current.y = 0;
                applyLightParallax();
                if (!isLight) drawStars(performance.now());
            } else if (shouldAnimateTwinkle()) {
                scheduleFrame();
            }
        };

        const themeObserver = new MutationObserver(() => {
            const nextIsLight = document.documentElement.getAttribute('data-theme') === 'light';
            if (nextIsLight === isLight) return;
            isLight = nextIsLight;
            if (isLight) {
                applyLightParallax();
            } else {
                drawStars(performance.now());
                if (shouldAnimateTwinkle()) scheduleFrame();
            }
        });
        themeObserver.observe(document.documentElement, {
            attributes: true,
            attributeFilter: ['data-theme'],
        });

        resizeCanvas();
        applyLightParallax();
        if (!isLight) {
            drawStars(performance.now());
            if (shouldAnimateTwinkle()) scheduleFrame();
        }

        window.addEventListener('resize', handleResize, { passive: true });
        window.addEventListener('mousemove', handleMouseMove, { passive: true });
        document.addEventListener('visibilitychange', handleVisibilityChange);
        motionQuery.addEventListener('change', handleMotionChange);

        const requestPermission = () => {
            if (typeof DeviceOrientationEvent.requestPermission === 'function') {
                DeviceOrientationEvent.requestPermission()
                    .then((response) => {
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
            if (rafId !== null) cancelAnimationFrame(rafId);
            themeObserver.disconnect();
            window.removeEventListener('resize', handleResize);
            window.removeEventListener('mousemove', handleMouseMove);
            document.removeEventListener('visibilitychange', handleVisibilityChange);
            motionQuery.removeEventListener('change', handleMotionChange);
            window.removeEventListener('deviceorientation', handleOrientation);
            window.removeEventListener('click', requestPermission);
            window.removeEventListener('touchstart', requestPermission);
        };
    }, []);

    const shootingStars = useMemo(() => {
        const prng = createSinePrng(DEFAULT_SEED + 2);
        return Array.from({ length: 3 }).map((_, i) => ({
            id: i,
            top: `${prng() * 50}%`,
            left: `${prng() * 80 + 20}%`,
            delay: `${prng() * 20}s`,
            duration: `${prng() * 2 + 3}s`,
        }));
    }, []);

    const sunPosition = useMemo(() => {
        const prng = createSinePrng(DEFAULT_SEED + 3);
        const pos = randomPointOnParabola(prng);
        return { ...pos, parallax: 15 };
    }, []);

    const clouds = useMemo(() => {
        const prng = createSinePrng(DEFAULT_SEED + 4);
        const baseClouds = randomCloudsOnParabola(prng, 10);
        return baseClouds.map((c) => ({
            ...c,
            parallax: prng() * 20 + 10,
        }));
    }, []);

    return (
        <div className="background">
            <div className="star-container">
                <canvas ref={canvasRef} className="star-canvas" aria-hidden="true" />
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
            <div className="light-sun-wrap" ref={lightWrapRef} aria-hidden="true">
                <div className="light-sun-layer">
                    <div
                        ref={sunRef}
                        className="sun"
                        style={{
                            left: `${sunPosition.x}%`,
                            top: `${sunPosition.y}%`,
                            '--parallax': sunPosition.parallax,
                            transform: 'translate(calc(-50% + var(--mouse-x, 0) * var(--parallax) * 1px), calc(-50% + var(--mouse-y, 0) * var(--parallax) * 1px))',
                        }}
                    />
                </div>
                <div className="light-clouds-layer">
                    {clouds.map((cloud, i) => (
                        <div
                            key={cloud.id}
                            ref={(el) => { cloudRefs.current[i] = el; }}
                            className="cloud"
                            style={{
                                left: `${cloud.left}%`,
                                top: `${cloud.top}%`,
                                '--parallax': cloud.parallax,
                                transform: `translate(calc(-50% + var(--mouse-x, 0) * var(--parallax) * 1px), calc(-50% + var(--mouse-y, 0) * var(--parallax) * 1px)) scale(${cloud.scale})`,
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
