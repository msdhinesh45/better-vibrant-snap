import { useEffect, useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AuthModal from './components/AuthModal';
import HomePage from './pages/HomePage';
import PricingPage from './pages/PricingPage';
import FeaturesPage from './pages/FeaturesPage';
import BlogPage from './pages/BlogPage';
import './App.css';

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);

  return null;
};

function App() {
  const [authModalMode, setAuthModalMode] = useState(null);
  const { pathname } = useLocation();

  const openAuthModal = (mode) => {
    setAuthModalMode(mode);
  };

  const closeAuthModal = () => {
    setAuthModalMode(null);
  };

  useEffect(() => {
    const pageMetaByPath = {
      '/': { title: 'Home | VibrantAI', favicon: '/favicon-home.svg' },
      '/features': { title: 'Features | VibrantAI', favicon: '/favicon-home.svg' },
      '/pricing': { title: 'Pricing | VibrantAI', favicon: '/favicon-pricing.svg' },
      '/blog': { title: 'Blog | VibrantAI', favicon: '/favicon-home.svg' },
    };

    const pageMeta = pageMetaByPath[pathname] || pageMetaByPath['/'];

    document.title = pageMeta.title;

    let link = document.querySelector("link[rel='icon']");

    if (!link) {
      link = document.createElement('link');
      link.setAttribute('rel', 'icon');
      document.head.appendChild(link);
    }

    link.setAttribute('type', 'image/svg+xml');
    link.setAttribute('href', pageMeta.favicon);
  }, [pathname]);

  return (
    <div className="main-layout">
      <ScrollToTop />
      <Navbar onOpenAuthModal={openAuthModal} />
      <main className="content-layout">
        <Routes>
          <Route path="/" element={<HomePage onGetStarted={() => openAuthModal('signup')} />} />
          <Route path="/features" element={<FeaturesPage />} />
          <Route path="/pricing" element={<PricingPage onStartTrial={() => openAuthModal('signup')} />} />
          <Route path="/blog" element={<BlogPage />} />
        </Routes>
      </main>
      <Footer />
      <AuthModal key={authModalMode || 'closed'} mode={authModalMode} onClose={closeAuthModal} onModeChange={setAuthModalMode} />
    </div>
  );
}

export default App;