import React, { useState, useEffect } from 'react';
import ThemeToggle from './ThemeToggle';
import { Play, Menu, X, ArrowRight, Sparkles } from 'lucide-react';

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

  const handleHomeAnchorClick = (e, targetHash) => {
    if (currentPage !== 'home') {
      e.preventDefault();
      if (onNavigate) onNavigate('home', targetHash);
    }
    setMobileMenuOpen(false);
  };

  const handleSalawatAnchorClick = (e, targetHash) => {
    e.preventDefault();
    const el = document.querySelector(targetHash);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setMobileMenuOpen(false);
  };

  const handlePageLinkClick = (e, page) => {
    e.preventDefault();
    if (onNavigate) onNavigate(page);
    setMobileMenuOpen(false);
  };

  const handleLogoClick = (e) => {
    if (currentPage !== 'home') {
      e.preventDefault();
      if (onNavigate) onNavigate('home');
    }
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={isScrolled ? 'glass-panel' : ''}
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 1000,
        transition: 'all var(--transition-normal)',
        backgroundColor: isScrolled ? undefined : 'transparent',
        borderTop: 'none',
        borderLeft: 'none',
        borderRight: 'none',
        borderBottom: isScrolled ? '1px solid var(--color-border)' : '1px solid transparent',
        boxShadow: isScrolled ? 'var(--shadow-sm)' : 'none',
        padding: isScrolled ? '0.75rem 0' : '1.25rem 0'
      }}
    >
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        {/* Brand Logo & Name */}
        <a
          href="/"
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
              src="/icon.png"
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
        <nav className="desktop-nav" aria-label="التنقل الرئيسي" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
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
          ) : currentPage === 'salawat' ? (
            <>
              <a href="/" onClick={(e) => handlePageLinkClick(e, 'home')} style={{ color: 'var(--color-text-primary)', fontWeight: 600 }}>الرئيسية</a>
              <a href="#salawat-about" onClick={(e) => handleSalawatAnchorClick(e, '#salawat-about')} style={{ color: 'var(--color-text-primary)', fontWeight: 600 }}>عن المبادرة</a>
              <a href="#salawat-schedule" onClick={(e) => handleSalawatAnchorClick(e, '#salawat-schedule')} style={{ color: 'var(--color-text-primary)', fontWeight: 600 }}>الموعد الأسبوعي</a>
              <a href="#salawat-steps" onClick={(e) => handleSalawatAnchorClick(e, '#salawat-steps')} style={{ color: 'var(--color-text-primary)', fontWeight: 600 }}>كيف تشارك</a>
              <a href="#salawat-share" onClick={(e) => handleSalawatAnchorClick(e, '#salawat-share')} style={{ color: 'var(--color-text-primary)', fontWeight: 600 }}>انشر الخير</a>
            </>
          ) : (
            <>
              <a href="#hero" onClick={(e) => handleHomeAnchorClick(e, '#hero')} style={{ color: 'var(--color-text-primary)', fontWeight: 600 }}>الرئيسية</a>
              <a
                href="/salawat"
                onClick={(e) => handlePageLinkClick(e, 'salawat')}
                style={{
                  color: 'var(--color-primary)',
                  fontWeight: 700,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem'
                }}
              >
                <Sparkles size={15} aria-hidden="true" />
                <span>معًا نُصلّي عليه ﷺ</span>
              </a>
              <a href="#tajweed-rules" onClick={(e) => handleHomeAnchorClick(e, '#tajweed-rules')} style={{ color: 'var(--color-text-primary)', fontWeight: 600 }}>أحكام التجويد</a>
              <a href="#features" onClick={(e) => handleHomeAnchorClick(e, '#features')} style={{ color: 'var(--color-text-primary)', fontWeight: 600 }}>المميزات</a>
              <a href="#spotlight" onClick={(e) => handleHomeAnchorClick(e, '#spotlight')} style={{ color: 'var(--color-text-primary)', fontWeight: 600 }}>التجربة التفاعلية</a>
              <a href="#screenshots" onClick={(e) => handleHomeAnchorClick(e, '#screenshots')} style={{ color: 'var(--color-text-primary)', fontWeight: 600 }}>لقطات من التطبيق</a>
              <a href="#footer" onClick={(e) => handleHomeAnchorClick(e, '#footer')} style={{ color: 'var(--color-text-primary)', fontWeight: 600 }}>تواصل معنا</a>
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
            aria-expanded={mobileMenuOpen}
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
          ) : currentPage === 'salawat' ? (
            <>
              <a href="/" onClick={(e) => handlePageLinkClick(e, 'home')} style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--color-primary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <ArrowRight size={18} />
                <span>الصفحة الرئيسية لتطبيق متين</span>
              </a>
              <a href="#salawat-about" onClick={(e) => handleSalawatAnchorClick(e, '#salawat-about')} style={{ fontSize: '1.05rem', fontWeight: 600 }}>عن المبادرة</a>
              <a href="#salawat-schedule" onClick={(e) => handleSalawatAnchorClick(e, '#salawat-schedule')} style={{ fontSize: '1.05rem', fontWeight: 600 }}>الموعد الأسبوعي</a>
              <a href="#salawat-steps" onClick={(e) => handleSalawatAnchorClick(e, '#salawat-steps')} style={{ fontSize: '1.05rem', fontWeight: 600 }}>كيف تشارك معنا؟</a>
              <a href="#salawat-share" onClick={(e) => handleSalawatAnchorClick(e, '#salawat-share')} style={{ fontSize: '1.05rem', fontWeight: 600 }}>انشر الخير</a>
            </>
          ) : (
            <>
              <a href="#hero" onClick={(e) => handleHomeAnchorClick(e, '#hero')} style={{ fontSize: '1.1rem', fontWeight: 600 }}>الرئيسية</a>
              <a
                href="/salawat"
                onClick={(e) => handlePageLinkClick(e, 'salawat')}
                style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--color-primary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
              >
                <Sparkles size={16} aria-hidden="true" />
                <span>مبادرة معًا نُصلّي عليه ﷺ</span>
                <span style={{ fontSize: '0.7rem', backgroundColor: 'var(--color-primary)', color: 'var(--color-on-primary)', padding: '0.1rem 0.5rem', borderRadius: '999px', fontWeight: 700 }}>أسبوعية</span>
              </a>
              <a href="#core-idea" onClick={(e) => handleHomeAnchorClick(e, '#core-idea')} style={{ fontSize: '1.1rem', fontWeight: 600 }}>رؤية التطبيق</a>
              <a href="#tajweed-rules" onClick={(e) => handleHomeAnchorClick(e, '#tajweed-rules')} style={{ fontSize: '1.1rem', fontWeight: 600 }}>أحكام التجويد الـ٢٧</a>
              <a href="#features" onClick={(e) => handleHomeAnchorClick(e, '#features')} style={{ fontSize: '1.1rem', fontWeight: 600 }}>المميزات</a>
              <a href="#spotlight" onClick={(e) => handleHomeAnchorClick(e, '#spotlight')} style={{ fontSize: '1.1rem', fontWeight: 600 }}>التجربة التفاعلية</a>
              <a href="#screenshots" onClick={(e) => handleHomeAnchorClick(e, '#screenshots')} style={{ fontSize: '1.1rem', fontWeight: 600 }}>لقطات من التطبيق</a>
              <a href="#footer" onClick={(e) => handleHomeAnchorClick(e, '#footer')} style={{ fontSize: '1.1rem', fontWeight: 600 }}>تواصل معنا</a>
            </>
          )}
        </div>
      )}

      <style>{`
        @media (max-width: 980px) {
          .desktop-nav { display: none !important; }
          .header-cta { display: none !important; }
        }
        @media (min-width: 981px) {
          .mobile-menu-btn { display: none !important; }
        }
      `}</style>
    </header>
  );
}
