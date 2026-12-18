import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import enNav from './locales/en/nav.json';
import enSendMessage from './locales/en/sendMessage.json';
import enHome from './locales/en/home.json';
import enAbout from './locales/en/about.json';
import enCommon from './locales/en/common.json';
import enGames from './locales/en/games.json';
import enPrivacy from './locales/en/privacy.json';
import enFooter from './locales/en/footer.json';
import plNav from './locales/pl/nav.json';
import plSendMessage from './locales/pl/sendMessage.json';
import plHome from './locales/pl/home.json';
import plAbout from './locales/pl/about.json';
import plCommon from './locales/pl/common.json';
import plGames from './locales/pl/games.json';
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
            privacy: plPrivacy,
            footer: plFooter
        }
    }
};

i18n
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
        resources,
        fallbackLng: 'en',
        supportedLngs: ['en', 'pl'],
        detection: {
            order: ['cookie', 'localStorage', 'navigator'],
            lookupCookie: 'i18nextLng',
            lookupLocalStorage: 'i18nextLng',
            caches: ['cookie', 'localStorage'],
            cookieMinutes: 525600,
            cookieOptions: { path: '/', sameSite: 'lax' }
        },
        interpolation: {
            escapeValue: false
        }
    });

export default i18n;
