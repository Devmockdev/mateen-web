import React, { useState, useEffect } from 'react';
import ThemeToggle from './ThemeToggle';
import { Play, Menu, X, BookOpen } from 'lucide-react';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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
        <a href="#" style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', textDecoration: 'none' }}>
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
        <nav className="desktop-nav" style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
          <a href="#hero" style={{ color: 'var(--color-text-primary)', fontWeight: 600 }}>الرئيسية</a>
          <a href="#core-idea" style={{ color: 'var(--color-text-primary)', fontWeight: 600 }}>رؤية التطبيق</a>
          <a href="#features" style={{ color: 'var(--color-text-primary)', fontWeight: 600 }}>المميزات</a>
          <a href="#spotlight" style={{ color: 'var(--color-text-primary)', fontWeight: 600 }}>التجربة التفاعلية</a>
          <a href="#screenshots" style={{ color: 'var(--color-text-primary)', fontWeight: 600 }}>لقطات من التطبيق</a>
          <a href="#footer" style={{ color: 'var(--color-text-primary)', fontWeight: 600 }}>تواصل معنا</a>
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
          <a href="#hero" onClick={() => setMobileMenuOpen(false)} style={{ fontSize: '1.1rem', fontWeight: 600 }}>الرئيسية</a>
          <a href="#core-idea" onClick={() => setMobileMenuOpen(false)} style={{ fontSize: '1.1rem', fontWeight: 600 }}>رؤية التطبيق</a>
          <a href="#features" onClick={() => setMobileMenuOpen(false)} style={{ fontSize: '1.1rem', fontWeight: 600 }}>المميزات</a>
          <a href="#spotlight" onClick={() => setMobileMenuOpen(false)} style={{ fontSize: '1.1rem', fontWeight: 600 }}>التجربة التفاعلية</a>
          <a href="#screenshots" onClick={() => setMobileMenuOpen(false)} style={{ fontSize: '1.1rem', fontWeight: 600 }}>لقطات من التطبيق</a>
          <a href="#footer" onClick={() => setMobileMenuOpen(false)} style={{ fontSize: '1.1rem', fontWeight: 600 }}>تواصل معنا</a>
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
