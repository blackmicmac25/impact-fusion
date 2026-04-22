import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import HomePage from './pages/HomePage';
import CoachingPage from './pages/CoachingPage';
import FormationPage from './pages/FormationPage';

// Declare AOS for global usage (loaded via CDN or local if preferred)
declare const AOS: any;

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App: React.FC = () => {
  useEffect(() => {
    // Initialize AOS animation library if available
    if (typeof AOS !== 'undefined') {
      AOS.init({
        once: true,
        offset: 100,
        duration: 800,
        easing: 'ease-out-cubic',
      });
    }
  }, []);

  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen bg-impact-black text-white selection:bg-impact-orange selection:text-black font-sans antialiased">
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/coaching" element={<CoachingPage />} />
          <Route path="/formation" element={<FormationPage />} />
        </Routes>
        <footer className="py-12 bg-black border-t border-white/10 text-center">
            <p className="text-gray-500 text-sm font-display uppercase tracking-widest">
                © {new Date().getFullYear()} LA MÉTHODE IMPACT. TOUS DROITS RÉSERVÉS.
            </p>
        </footer>
      </div>
    </Router>
  );
};

export default App;
