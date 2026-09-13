import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import CoreIdea from './components/CoreIdea';
import TajweedSection from './components/TajweedSection';
import FeaturesGrid from './components/FeaturesGrid';
import InteractiveSpotlight from './components/InteractiveSpotlight';
import ScreenshotGallery from './components/ScreenshotGallery';
import Footer from './components/Footer';
import PrivacyPage from './components/PrivacyPage';

export default function App() {
  const [currentPage, setCurrentPage] = useState(() => {
    const path = window.location.pathname;
    const hash = window.location.hash;
    if (path.includes('privacy') || hash === '#/privacy' || hash === '#privacy') {
      return 'privacy';
    }
    return 'home';
  });

  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname;
      const hash = window.location.hash;
      if (path.includes('privacy') || hash === '#/privacy' || hash === '#privacy') {
        setCurrentPage('privacy');
      } else {
        setCurrentPage('home');
      }
    };

    window.addEventListener('popstate', handlePopState);
    window.addEventListener('hashchange', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('hashchange', handlePopState);
    };
  }, []);

  const navigateTo = (page) => {
    setCurrentPage(page);
    if (page === 'privacy') {
      window.history.pushState(null, '', '#/privacy');
    } else {
      if (window.location.pathname.includes('privacy.html')) {
        window.location.href = './';
        return;
      }
      window.history.pushState(null, '', window.location.pathname.replace(/\/privacy(\.html)?/, '') || './');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="app-layout" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header currentPage={currentPage} onNavigate={navigateTo} />
      <main style={{ flexGrow: 1 }}>
        {currentPage === 'privacy' ? (
          <PrivacyPage onNavigateHome={() => navigateTo('home')} />
        ) : (
          <>
            <Hero />
            <CoreIdea />
            <TajweedSection />
            <FeaturesGrid />
            <InteractiveSpotlight />
            <ScreenshotGallery />
          </>
        )}
      </main>
      <Footer onNavigateToPrivacy={() => navigateTo('privacy')} />
    </div>
  );
}

