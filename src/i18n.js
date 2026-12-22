import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import enNav from './locales/en/nav.json';
import enSendMessage from './locales/en/sendMessage.json';
import enHome from './locales/en/home.json';
import enAbout from './locales/en/about.json';
import enCommon from './locales/en/common.json';
import enGames from './locales/en/games.json';
import enGuestbook from './locales/en/guestbook.json';
import enPrivacy from './locales/en/privacy.json';
import enFooter from './locales/en/footer.json';
import plNav from './locales/pl/nav.json';
import plSendMessage from './locales/pl/sendMessage.json';
import plHome from './locales/pl/home.json';
import plAbout from './locales/pl/about.json';
import plCommon from './locales/pl/common.json';
import plGames from './locales/pl/games.json';
import plGuestbook from './locales/pl/guestbook.json';
import plPrivacy from './locales/pl/privacy.json';
import plFooter from './locales/pl/footer.json';

const resources = {
    en: {
        translation: {
            nav: enNav,
            sendMessage: enSendMessage,
            home: enHome,
            about: enAbout,
            common: enCommon,
            games: enGames,
            guestbook: enGuestbook,
            privacy: enPrivacy,
            footer: enFooter
        }
    },
    pl: {
        translation: {
            nav: plNav,
            sendMessage: plSendMessage,
            home: plHome,
            about: plAbout,
            common: plCommon,
            games: plGames,
            guestbook: plGuestbook,
            privacy: plPrivacy,
            footer: plFooter
        }
    }
};

function getSupportedLanguage(language) {
    const normalizedLanguage = language?.toLowerCase();
    return ['en', 'pl'].find((supportedLanguage) => normalizedLanguage?.startsWith(supportedLanguage));
}

function getInitialLanguage() {
    if (typeof window === 'undefined') return 'en';

    const storedLanguage = getSupportedLanguage(window.localStorage.getItem('i18nextLng'));
    if (storedLanguage) return storedLanguage;

    const languageCookie = document.cookie
        .split('; ')
        .find((cookie) => cookie.startsWith('i18nextLng='))
        ?.slice('i18nextLng='.length);
    const cookieLanguage = getSupportedLanguage(languageCookie);
    if (cookieLanguage) return cookieLanguage;

    const browserLanguages = window.navigator.languages?.length
        ? window.navigator.languages
        : [window.navigator.language];
    return browserLanguages.map(getSupportedLanguage).find(Boolean) || 'en';
}

i18n
    .use(initReactI18next)
    .init({
        resources,
        lng: getInitialLanguage(),
        fallbackLng: 'en',
        supportedLngs: ['en', 'pl'],
        interpolation: {
            escapeValue: false
        }
    });

export default i18n;
