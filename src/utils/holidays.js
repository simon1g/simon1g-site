const getEasterSunday = (year) => {
    const a = year % 19;
    const b = Math.floor(year / 100);
    const c = year % 100;
    const d = Math.floor(b / 4);
    const e = b % 4;
    const f = Math.floor((b + 8) / 25);
    const g = Math.floor((b - f + 1) / 3);
    const h = (19 * a + b - d - g + 15) % 30;
    const i = Math.floor(c / 4);
    const k = c % 4;
    const l = (32 + 2 * e + 2 * i - h - k) % 7;
    const m = Math.floor((a + 11 * h + 22 * l) / 451);
    const month = Math.floor((h + l - 7 * m + 114) / 31);
    const day = ((h + l - 7 * m + 114) % 31) + 1;

    return new Date(year, month - 1, day);
};

const dateKey = (date) =>
    `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;

export const getHolidayOverride = (search) => {
    const value = new URLSearchParams(search).get('holiday');
    const supported = new Set([
        'snow',
        'new-year',
        'easter',
        'birthday',
        'halloween',
        'christmas',
    ]);

    return supported.has(value) ? value : null;
};

export const getActiveHoliday = (date) => {
    const month = date.getMonth();
    const day = date.getDate();

    if ((month === 11 && day === 31) || (month === 0 && day === 1)) {
        return 'new-year';
    }

    if (month === 11 && day >= 24 && day <= 26) {
        return 'christmas';
    }

    if (month === 11 && day >= 6 && day <= 30) {
        return 'snow';
    }

    if (month === 3 && day === 17) {
        return 'birthday';
    }

    if (month === 9 && day === 31) {
        return 'halloween';
    }

    const easterSunday = getEasterSunday(date.getFullYear());
    const easterRange = Array.from({ length: 4 }, (_, offset) => {
        const easterDate = new Date(easterSunday);
        easterDate.setDate(easterSunday.getDate() - 2 + offset);
        return easterDate;
    });
    const currentKey = dateKey(date);

    if (
        easterRange.some(
            (easterDate) => dateKey(easterDate) === currentKey,
        )
    ) {
        return 'easter';
    }

    return null;
};
