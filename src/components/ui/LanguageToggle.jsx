import React, { useSyncExternalStore } from 'react';
import { useTranslation } from 'react-i18next';
import { useSound } from '../../context/SoundContext';

{/*thank you https://geyer.dev/blog/windows-flag-emojis/ for the implementation idea*/}

let flagEmojiSupport;

function supportsFlagEmojis() {
    if (flagEmojiSupport !== undefined) return flagEmojiSupport;

    const canvas = document.createElement('canvas');
    canvas.width = 96;
    canvas.height = 48;

    const context = canvas.getContext('2d');
    if (!context) {
        flagEmojiSupport = false;
        return flagEmojiSupport;
    }

    context.font = '32px sans-serif';
    context.fillText('🇺🇸', 0, 36);

    const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data;
    for (let i = 0; i < pixels.length; i += 4) {
        if (pixels[i + 3] !== 0 && (pixels[i] !== pixels[i + 1] || pixels[i] !== pixels[i + 2])) {
            flagEmojiSupport = true;
            return flagEmojiSupport;
        }
    }

    flagEmojiSupport = false;
    return flagEmojiSupport;
}

const subscribeToFlagEmojiSupport = () => () => {};
const getServerFlagEmojiSupport = () => false;

export default function LanguageToggle() {
    const { i18n } = useTranslation();
    const { playClick, playHover } = useSound();
    const doesSupportFlagEmojis = useSyncExternalStore(
        subscribeToFlagEmojiSupport,
        supportsFlagEmojis,
        getServerFlagEmojiSupport
    );
    const currentLang = (i18n.resolvedLanguage || i18n.language || 'en').toLowerCase();
    const isEnglish = currentLang.startsWith('en');
    const targetLang = isEnglish ? 'pl' : 'en';

    const toggleLanguage = () => {
        try {
            window.localStorage.setItem('i18nextLng', targetLang);
        } catch {
            // Keep language switching available when storage is unavailable.
        }
        i18n.changeLanguage(targetLang);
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
                gap: '0.25rem',
                minWidth: '32px'
            }}
        >
            {doesSupportFlagEmojis && (
                <span aria-hidden="true">{isEnglish ? '🇵🇱' : '🇬🇧'}</span>
            )}
            {targetLang.toUpperCase()}
        </button>
    );
}
