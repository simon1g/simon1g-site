import React, { Suspense, lazy } from 'react';
import { Routes, Route, Link, Navigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ListenBrainzProvider } from './context/ListenBrainzContext';
import Navbar from './components/Navbar';
import ListenBrainzBar from './components/ListenBrainzBar';
import Background from './components/Background';
import FooterMessage from './components/FooterMessage';
import Holidays from './components/Holidays';

// Route-level code splitting
const Home = lazy(() => import('./components/Home'));
const PixelArt = lazy(() => import('./components/PixelArt'));
const Photography = lazy(() => import('./components/Photography'));
const Astrophotography = lazy(() => import('./components/Astrophotography'));
const About = lazy(() => import('./components/About'));
const Games = lazy(() => import('./components/Games'));
const Guestbook = lazy(() => import('./components/Guestbook'));
const Privacy = lazy(() => import('./components/Privacy'));
const SendMessage = lazy(() => import('./components/SendMessage'));

function PageLoader() {
  return (
    <div className="container section" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '50vh' }}>
      <div style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>Loading...</div>
    </div>
  );
}

function NotFound() {
  const { t } = useTranslation();
  return (
    <div className="container section" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '60vh', textAlign: 'center', gap: '1rem' }}>
      <h1 style={{ fontSize: '2.2rem', fontWeight: '800' }}>{t('common.notFoundTitle')}</h1>
      <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>{t('common.notFoundDescription')}</p>
      <Link to="/" className="home-btn">{t('common.goHome')}</Link>
    </div>
  );
}

function App() {
  const { t, i18n } = useTranslation();
  const buildDate = i18n.resolvedLanguage?.startsWith('pl')
    ? __BUILD_DATE_PL__
    : __BUILD_DATE_EN__;
  return (
    <ListenBrainzProvider>
      <Background />
      <Holidays />
      <Navbar />
      <ListenBrainzBar />
      <main style={{ minHeight: 'calc(100vh - 70px - 60px)' }}>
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
      <footer className="footer-credits" style={{ textAlign: 'center', padding: '10px 0' }}>
        <div>
          © {new Date().getFullYear()} simon1g. {t('footer.credits')}
        </div>
        <div style={{ marginTop: '5px', fontSize: '0.9em' }}>
          {t('footer.buildDate', { date: buildDate })}
        </div>
        <div style={{ marginTop: '5px', fontSize: '0.9em' }}>
          <Link to="/privacy" style={{ color: 'inherit', textDecoration: 'underline' }}>
            {t('privacy.title')}
          </Link>
        </div>
      </footer>
    </ListenBrainzProvider>
  );
}

export default App;
