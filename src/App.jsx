import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import CoreIdea from './components/CoreIdea';
import FeaturesGrid from './components/FeaturesGrid';
import InteractiveSpotlight from './components/InteractiveSpotlight';
import ScreenshotGallery from './components/ScreenshotGallery';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="app-layout" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header />
      <main style={{ flexGrow: 1 }}>
        <Hero />
        <CoreIdea />
        <FeaturesGrid />
        <InteractiveSpotlight />
        <ScreenshotGallery />
      </main>
      <Footer />
    </div>
  );
}
