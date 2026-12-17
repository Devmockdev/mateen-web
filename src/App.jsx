import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import SalawatBanner from './components/SalawatBanner';
import CoreIdea from './components/CoreIdea';
import TajweedSection from './components/TajweedSection';
import FeaturesGrid from './components/FeaturesGrid';
import InteractiveSpotlight from './components/InteractiveSpotlight';
import ScreenshotGallery from './components/ScreenshotGallery';
import Footer from './components/Footer';
import PrivacyPage from './components/PrivacyPage';
import SalawatPage from './components/SalawatPage';

function resolvePageFromLocation() {
  const path = window.location.pathname.toLowerCase();
  const hash = window.location.hash.toLowerCase();

  if (
    path === '/salawat' ||
    path.startsWith('/salawat/') ||
    path.endsWith('/salawat.html') ||
    hash === '#/salawat' ||
    hash === '#salawat'
  ) {
    return 'salawat';
  }

  if (path.includes('privacy') || hash === '#/privacy' || hash === '#privacy') {
    return 'privacy';
  }

  return 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState(resolvePageFromLocation);

  useEffect(() => {
    const handleLocationChange = () => {
      setCurrentPage(resolvePageFromLocation());
    };

    window.addEventListener('popstate', handleLocationChange);
    window.addEventListener('hashchange', handleLocationChange);
    return () => {
      window.removeEventListener('popstate', handleLocationChange);
      window.removeEventListener('hashchange', handleLocationChange);
    };
  }, []);

  const navigateTo = (page, targetHash = null) => {
    setCurrentPage(page);

    if (page === 'salawat') {
      if (window.location.pathname !== '/salawat' && window.location.pathname !== '/salawat/') {
        window.history.pushState(null, '', '/salawat');
      }
    } else if (page === 'privacy') {
      window.history.pushState(null, '', '/privacy.html');
    } else {
      window.history.pushState(null, '', targetHash ? `/${targetHash}` : '/');
    }

    if (targetHash) {
      setTimeout(() => {
        const el = document.querySelector(targetHash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="app-layout" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header currentPage={currentPage} onNavigate={navigateTo} />
      <main style={{ flexGrow: 1 }}>
        {currentPage === 'privacy' ? (
          <PrivacyPage onNavigateHome={() => navigateTo('home')} />
        ) : currentPage === 'salawat' ? (
          <SalawatPage />
        ) : (
          <>
            <Hero />
            <SalawatBanner onOpenSalawat={() => navigateTo('salawat')} />
            <CoreIdea />
            <TajweedSection />
            <FeaturesGrid />
            <InteractiveSpotlight />
            <ScreenshotGallery />
          </>
        )}
      </main>
      <Footer
        currentPage={currentPage}
        onNavigate={navigateTo}
        onNavigateToPrivacy={() => navigateTo('privacy')}
      />
    </div>
  );
}
