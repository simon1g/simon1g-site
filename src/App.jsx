import React, { Suspense, lazy, useEffect } from 'react';
import { Routes, Route, Link, Navigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ListenBrainzProvider } from './context/ListenBrainzContext';
import Navbar from './components/layout/Navbar';
import ListenBrainzBar from './components/layout/ListenBrainzBar';
import Background from './components/layout/Background';
import FooterMessage from './components/layout/FooterMessage';
import Holidays from './components/layout/Holidays';

// Route-level code splitting
const Home = lazy(() => import('./pages/Home'));
const PixelArt = lazy(() => import('./pages/PixelArt'));
const Photography = lazy(() => import('./pages/Photography'));
const Astrophotography = lazy(() => import('./pages/Astrophotography'));
const About = lazy(() => import('./pages/About'));
const Games = lazy(() => import('./pages/Games'));
const Guestbook = lazy(() => import('./pages/Guestbook'));
const Privacy = lazy(() => import('./pages/Privacy'));
const SendMessage = lazy(() => import('./pages/SendMessage'));

function PageLoader() {
  return (
    <div className="container section page-loader">
      <div className="page-loader__text">Loading...</div>
    </div>
  );
}

function NotFound() {
  const { t } = useTranslation();
  return (
    <div className="container section not-found">
      <h1 className="not-found__title">{t('common.notFoundTitle')}</h1>
      <p className="not-found__description">{t('common.notFoundDescription')}</p>
      <Link to="/" className="home-btn">{t('common.goHome')}</Link>
    </div>
  );
}

function App() {
  const { t, i18n } = useTranslation();
  const { pathname } = useLocation();
  useEffect(() => {
    const route = pathname.replace(/\/+$/, '') || '/';
    const title = {
      '/': 'simon1g',
      '/pixelart': `${t('nav.pixelArt')} | simon1g`,
      '/photography': `${t('nav.photography')} | simon1g`,
      '/astropics': `${t('nav.astrophotography')} | simon1g`,
      '/about': `${t('nav.about')} | simon1g`,
      '/about/games': `${t('games.title')} | simon1g`,
      '/guestbook': `${t('guestbook.title')}! | simon1g`,
      '/privacy': `${t('privacy.title')} | simon1g`,
      '/send-message': `${t('sendMessage.title')} | simon1g`,
    }[route] || `${t('common.notFoundTitle')} | simon1g`;

    document.title = title;
  }, [pathname, t]);
  const buildDate = i18n.resolvedLanguage?.startsWith('pl')
    ? __BUILD_DATE_PL__
    : __BUILD_DATE_EN__;
  return (
    <ListenBrainzProvider>
      <Background />
      <Holidays />
      <Navbar />
      <ListenBrainzBar />
      <main className="app-main">
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/pixelart" element={<PixelArt />} />
            <Route path="/photography" element={<Photography />} />
            <Route path="/astropics" element={<Astrophotography />} />
            <Route path="/about" element={<About />} />
            <Route path="/about/games" element={<Games />} />
            <Route path="/games" element={<Navigate to="/about/games" replace />} />
            <Route path="/guestbook" element={<Guestbook />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/send-message" element={<SendMessage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <FooterMessage />
      <footer className="footer-credits app-footer-credits">
        <div>
          © {new Date().getFullYear()} simon1g {t('footer.credits')}
        </div>
        <div className="app-footer-credits__line">
          {t('footer.buildDate', { date: buildDate })}
        </div>
        <div className="app-footer-credits__line">
          <Link to="/privacy" className="app-footer-credits__privacy-link">
            {t('privacy.title')}
          </Link>
        </div>
      </footer>
    </ListenBrainzProvider>
  );
}

export default App;
