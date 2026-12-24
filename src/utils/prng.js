/**
 * Deterministic sine-based pseudo-random generator (used by Background).
 */
export function createSinePrng(seed) {
    let s = seed;
    return () => {
        const x = Math.sin(s++) * 10000;
        return x - Math.floor(x);
    };
}

/**
 * Deterministic linear congruential generator (used by Holidays).
 */
export function createLinearPrng(seed) {
    let value = seed;
    return () => {
        value = (value * 9301 + 49297) % 233280;
        return value / 233280;
    };
}
