import React, { useState, useEffect } from 'react';
import ThemeToggle from './ThemeToggle';
import { Play, Menu, X, ArrowRight } from 'lucide-react';

export default function Header({ currentPage = 'home', onNavigate }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e, targetHash) => {
    if (currentPage === 'privacy') {
      e.preventDefault();
      if (onNavigate) onNavigate('home');
      if (targetHash) {
        setTimeout(() => {
          const el = document.querySelector(targetHash);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 120);
      }
    }
    setMobileMenuOpen(false);
  };

  const handleLogoClick = (e) => {
    if (currentPage === 'privacy') {
      e.preventDefault();
      if (onNavigate) onNavigate('home');
    }
  };

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 1000,
        transition: 'all var(--transition-normal)',
        backgroundColor: isScrolled ? 'rgba(var(--color-container), 0.85)' : 'transparent',
        backdropFilter: isScrolled ? 'blur(16px)' : 'none',
        WebkitBackdropFilter: isScrolled ? 'blur(16px)' : 'none',
        borderBottom: isScrolled ? '1px solid var(--color-border)' : '1px solid transparent',
        boxShadow: isScrolled ? 'var(--shadow-sm)' : 'none',
        padding: isScrolled ? '0.75rem 0' : '1.25rem 0'
      }}
    >
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        {/* Brand Logo & Name */}
        <a 
          href="#" 
          onClick={handleLogoClick}
          style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', textDecoration: 'none' }}
        >
          <div style={{
            width: '40px',
            height: '40px',
            borderRadius: '10px',
            backgroundColor: 'var(--color-primary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '7px',
            boxShadow: 'var(--shadow-sm)'
          }}>
            <img
              src="./icon.png"
              alt="شعار تطبيق متين"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'contain'
              }}
            />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{
              fontSize: '1.5rem',
              fontWeight: 800,
              color: 'var(--color-text-primary)',
              fontFamily: 'Cairo, sans-serif',
              lineHeight: 1.1
            }}>
              متين
            </span>
            <span style={{ fontSize: '0.75rem', color: 'var(--color-text-tertiary)' }}>
              متون التجويد والقراءات
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="desktop-nav" style={{ display: 'flex', alignItems: 'center', gap: '1.75rem' }}>
          {currentPage === 'privacy' ? (
            <button
              onClick={() => onNavigate && onNavigate('home')}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                color: 'var(--color-primary)',
                fontWeight: 700,
                fontSize: '1rem',
                cursor: 'pointer'
              }}
            >
              <ArrowRight size={18} />
              <span>العودة إلى الصفحة الرئيسية</span>
            </button>
          ) : (
            <>
              <a href="#hero" onClick={(e) => handleLinkClick(e, '#hero')} style={{ color: 'var(--color-text-primary)', fontWeight: 600 }}>الرئيسية</a>
              <a href="#core-idea" onClick={(e) => handleLinkClick(e, '#core-idea')} style={{ color: 'var(--color-text-primary)', fontWeight: 600 }}>رؤية التطبيق</a>
              <a href="#tajweed-rules" onClick={(e) => handleLinkClick(e, '#tajweed-rules')} style={{ color: 'var(--color-text-primary)', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                <span>أحكام التجويد</span>
                <span style={{ fontSize: '0.65rem', backgroundColor: 'var(--color-primary)', color: 'var(--color-on-primary)', padding: '0.1rem 0.4rem', borderRadius: '999px', fontWeight: 700 }}>جديد</span>
              </a>
              <a href="#features" onClick={(e) => handleLinkClick(e, '#features')} style={{ color: 'var(--color-text-primary)', fontWeight: 600 }}>المميزات</a>
              <a href="#spotlight" onClick={(e) => handleLinkClick(e, '#spotlight')} style={{ color: 'var(--color-text-primary)', fontWeight: 600 }}>التجربة التفاعلية</a>
              <a href="#screenshots" onClick={(e) => handleLinkClick(e, '#screenshots')} style={{ color: 'var(--color-text-primary)', fontWeight: 600 }}>لقطات من التطبيق</a>
              <a href="#footer" onClick={(e) => handleLinkClick(e, '#footer')} style={{ color: 'var(--color-text-primary)', fontWeight: 600 }}>تواصل معنا</a>
            </>
          )}
        </nav>

        {/* Action Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
          <ThemeToggle />

          <a
            href="https://play.google.com/store/apps/details?id=com.devfalah.mtoonaltajweed"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary header-cta"
            style={{ padding: '0.55rem 1.15rem', fontSize: '0.875rem' }}
          >
            <Play size={16} fill="currentColor" />
            <span>تحميل التطبيق</span>
          </a>

          {/* Mobile Menu Toggle */}
          <button
            className="mobile-menu-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="القائمة الرئيسية"
            style={{
              padding: '0.5rem',
              color: 'var(--color-text-primary)'
            }}
          >
            {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div style={{
          position: 'absolute',
          top: '100%',
          left: 0,
          right: 0,
          backgroundColor: 'var(--color-container)',
          borderBottom: '1px solid var(--color-border)',
          padding: '1.5rem',
          boxShadow: 'var(--shadow-lg)',
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem'
        }}>
          {currentPage === 'privacy' ? (
            <button
              onClick={() => { setMobileMenuOpen(false); if (onNavigate) onNavigate('home'); }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                color: 'var(--color-primary)',
                fontWeight: 700,
                fontSize: '1.1rem',
                textAlign: 'right'
              }}
            >
              <ArrowRight size={20} />
              <span>العودة إلى الصفحة الرئيسية</span>
            </button>
          ) : (
            <>
              <a href="#hero" onClick={(e) => handleLinkClick(e, '#hero')} style={{ fontSize: '1.1rem', fontWeight: 600 }}>الرئيسية</a>
              <a href="#core-idea" onClick={(e) => handleLinkClick(e, '#core-idea')} style={{ fontSize: '1.1rem', fontWeight: 600 }}>رؤية التطبيق</a>
              <a href="#tajweed-rules" onClick={(e) => handleLinkClick(e, '#tajweed-rules')} style={{ fontSize: '1.1rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span>أحكام التجويد الـ٢٧</span>
                <span style={{ fontSize: '0.7rem', backgroundColor: 'var(--color-primary)', color: 'var(--color-on-primary)', padding: '0.1rem 0.5rem', borderRadius: '999px', fontWeight: 700 }}>جديد</span>
              </a>
              <a href="#features" onClick={(e) => handleLinkClick(e, '#features')} style={{ fontSize: '1.1rem', fontWeight: 600 }}>المميزات</a>
              <a href="#spotlight" onClick={(e) => handleLinkClick(e, '#spotlight')} style={{ fontSize: '1.1rem', fontWeight: 600 }}>التجربة التفاعلية</a>
              <a href="#screenshots" onClick={(e) => handleLinkClick(e, '#screenshots')} style={{ fontSize: '1.1rem', fontWeight: 600 }}>لقطات من التطبيق</a>
              <a href="#footer" onClick={(e) => handleLinkClick(e, '#footer')} style={{ fontSize: '1.1rem', fontWeight: 600 }}>تواصل معنا</a>
            </>
          )}
        </div>
      )}

      <style>{`
        @media (max-width: 900px) {
          .desktop-nav { display: none !important; }
          .header-cta { display: none !important; }
        }
        @media (min-width: 901px) {
          .mobile-menu-btn { display: none !important; }
        }
      `}</style>
    </header>
  );
}
