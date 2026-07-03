import React from 'react';
// Added 'Link' to the import below so we can navigate without reloading
import { Routes, Route, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Navbar from './components/Navbar';
import PreMiD from './components/PreMiD';
import Home from './components/Home';
import PixelArt from './components/PixelArt';
import Photography from './components/Photography';
import Astrophotography from './components/Astrophotography';
import About from './components/About';
import Games from './components/Games';
import Background from './components/Background';
import FooterMessage from './components/FooterMessage';
import Privacy from './components/Privacy';
import SendMessage from './components/SendMessage';

function App() {
  const { t } = useTranslation();
  return (
    <>
      <Background />
      <Navbar />
      <PreMiD />
      <main style={{ minHeight: 'calc(100vh - 70px - 60px)' }}> {/* Adjust min height including premid bar */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/pixelart" element={<PixelArt />} />
          <Route path="/photography" element={<Photography />} />
          <Route path="/astropics" element={<Astrophotography />} />
          <Route path="/about" element={<About />} />
          <Route path="/games" element={<Games />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/send-message" element={<SendMessage />} />
        </Routes>
      </main>
      <FooterMessage />
      <footer className="footer-credits" style={{ textAlign: 'center', padding: '10px 0' }}>
        <div>
          © {new Date().getFullYear()} simon1g. {t('footer.credits')}
        </div>
        {/* Privacy Policy Link placed right below the copyright credits */}
        <div style={{ marginTop: '5px', fontSize: '0.9em' }}>
          <Link to="/privacy" style={{ color: 'inherit', textDecoration: 'underline' }}>
            Privacy Policy
          </Link>
        </div>
      </footer>
    </>
  );
}

export default App;