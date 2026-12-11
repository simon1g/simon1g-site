import React from 'react';
import { useTranslation } from 'react-i18next';
import { useSound } from '../context/SoundContext';

export default function LanguageToggle() {
    const { i18n } = useTranslation();
    const { playClick, playHover } = useSound();
    const currentLang = (i18n.resolvedLanguage || i18n.language || 'en').toLowerCase();
    const isEnglish = currentLang.startsWith('en');

    const toggleLanguage = () => {
        const newLang = isEnglish ? 'pl' : 'en';
        i18n.changeLanguage(newLang);
        playClick();
    };

    return (
        <button
            className="theme-toggle language-toggle"
            onClick={toggleLanguage}
            onMouseEnter={playHover}
            title={isEnglish ? 'Przełącz na polski' : 'Switch to English'}
            aria-label="Toggle language"
            style={{
                fontSize: '0.8rem',
                fontWeight: '700',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                minWidth: '32px'
            }}
        >
            {currentLang.toUpperCase().substring(0, 2)}
        </button>
    );
}
