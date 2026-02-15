import React from 'react';
import { useTranslation } from 'react-i18next';
import { useSound } from '../context/SoundContext';

export default function LanguageToggle() {
    const { i18n } = useTranslation();
    const { playClick, playHover } = useSound();

    const toggleLanguage = () => {
        const newLang = i18n.language === 'en' ? 'pl' : 'en';
        i18n.changeLanguage(newLang);
        playClick();
    };

    return (
        <button
            className="theme-toggle language-toggle"
            onClick={toggleLanguage}
            onMouseEnter={playHover}
            title={i18n.language === 'en' ? 'Przełącz na polski' : 'Switch to English'}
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
            {i18n.language.toUpperCase().substring(0, 2)}
        </button>
    );
}
