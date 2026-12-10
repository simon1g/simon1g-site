import { useEffect, useState } from 'react';
import { getActiveHoliday, getHolidayOverride } from '../utils/holidays';

export const useHoliday = () => {
    const [holiday, setHoliday] = useState(null);

    useEffect(() => {
        let timeoutId;

        const updateHoliday = () => {
            const now = new Date();
            const override = getHolidayOverride(window.location.search);
            setHoliday(override ?? getActiveHoliday(now));

            const nextMidnight = new Date(
                now.getFullYear(),
                now.getMonth(),
                now.getDate() + 1,
            );
            timeoutId = window.setTimeout(
                updateHoliday,
                nextMidnight.getTime() - now.getTime() + 100,
            );
        };

        updateHoliday();
        return () => window.clearTimeout(timeoutId);
    }, []);

    return holiday;
};
