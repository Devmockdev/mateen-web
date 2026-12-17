import React from 'react';
import DownloadButtons from './DownloadButtons';
import { Mail, Instagram, ArrowUp } from 'lucide-react';

export default function Footer({ currentPage = 'home', onNavigate, onNavigateToPrivacy }) {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleHomeAnchor = (e, hash) => {
    if (currentPage !== 'home' && onNavigate) {
      e.preventDefault();
      onNavigate('home', hash);
    }
  };

  const handlePageNav = (e, page) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(page);
    }
  };

  return (
    <footer id="footer" style={{
      backgroundColor: 'var(--color-container)',
      borderTop: '1px solid var(--color-border)',
      paddingTop: '4.5rem',
      paddingBottom: '2.5rem',
      position: 'relative'
    }}>
      <div className="container">
        {/* Main Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '3rem',
          marginBottom: '3.5rem'
        }}>
          {/* Column 1: Brand & Tagline */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', marginBottom: '1rem' }}>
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
                  alt="تطبيق متين"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'contain'
                  }}
                />
              </div>
              <div>
                <h3 style={{ margin: 0, fontSize: '1.4rem', color: 'var(--color-text-primary)' }}>متين</h3>
                <span style={{ fontSize: '0.75rem', color: 'var(--color-text-tertiary)' }}>متون التجويد والقراءات</span>
              </div>
            </div>
            <p style={{ fontSize: '0.95rem', color: 'var(--color-text-secondary)', lineHeight: 1.8, marginBottom: '1.5rem' }}>
              رفيقك الرقمي الشامل والمبتكر لتعلم وحفظ وفهم أهم المنظومات العلمية في علم التجويد والقراءات، يجمع بين الأصالة العلمية والتقنيات الحديثة.
            </p>

            {/* Social / Contact Icons Row */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              {/* Mailto Link */}
              <a
                href="mailto:imateen.app@gmail.com"
                aria-label="تواصل عبر البريد الإلكتروني"
                title="تواصل عبر البريد الإلكتروني: imateen.app@gmail.com"
                style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--color-primary-variant)',
                  color: 'var(--color-primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: '1px solid rgba(5, 150, 105, 0.2)',
                  transition: 'all var(--transition-fast)'
                }}
              >
                <Mail size={20} />
              </a>

              {/* Instagram Official Link */}
              <a
                href="https://www.instagram.com/imateen.app/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="تابعنا على إنستغرام"
                title="حساب متين على إنستغرام: @imateen.app"
                style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--color-secondary-variant)',
                  color: 'var(--color-secondary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: '1px solid rgba(245, 158, 11, 0.2)',
                  transition: 'all var(--transition-fast)'
                }}
              >
                <Instagram size={20} />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 style={{ fontSize: '1.1rem', marginBottom: '1.25rem', color: 'var(--color-text-primary)' }}>روابط سريعة</h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <li>
                <a href="/#hero" onClick={(e) => handleHomeAnchor(e, '#hero')} style={{ color: 'var(--color-text-secondary)', fontSize: '0.95rem' }}>الرئيسية</a>
              </li>
              <li>
                <a
                  href="/salawat"
                  onClick={(e) => handlePageNav(e, 'salawat')}
                  style={{ color: 'var(--color-primary)', fontWeight: 700, fontSize: '0.95rem' }}
                >
                  مبادرة معًا نُصلّي عليه ﷺ
                </a>
              </li>
              <li>
                <a href="/#core-idea" onClick={(e) => handleHomeAnchor(e, '#core-idea')} style={{ color: 'var(--color-text-secondary)', fontSize: '0.95rem' }}>عن التطبيق ورؤيته</a>
              </li>
              <li>
                <a href="/#features" onClick={(e) => handleHomeAnchor(e, '#features')} style={{ color: 'var(--color-text-secondary)', fontSize: '0.95rem' }}>مميزات متين</a>
              </li>
              <li>
                <a href="/#screenshots" onClick={(e) => handleHomeAnchor(e, '#screenshots')} style={{ color: 'var(--color-text-secondary)', fontSize: '0.95rem' }}>معاينة الواجهات</a>
              </li>
              <li>
                <a
                  href="/privacy.html"
                  onClick={(e) => {
                    if (onNavigateToPrivacy) {
                      e.preventDefault();
                      onNavigateToPrivacy();
                    }
                  }}
                  style={{ color: 'var(--color-text-secondary)', fontSize: '0.95rem' }}
                >
                  سياسة الخصوصية
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: App Downloads */}
          <div>
            <h4 style={{ fontSize: '1.1rem', marginBottom: '1.25rem', color: 'var(--color-text-primary)' }}>حمّل التطبيق الآن</h4>
            <p style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)', marginBottom: '1.25rem' }}>
              ابدأ رحلة الحفظ المتقن لمتون التجويد والقراءات اليوم.
            </p>
            <DownloadButtons size="medium" />
          </div>
        </div>

        {/* Divider */}
        <div style={{ height: '1px', backgroundColor: 'var(--color-border)', margin: '2rem 0' }} />

        {/* Bottom Bar: Copyright & Back To Top */}
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
          fontSize: '0.875rem',
          color: 'var(--color-text-tertiary)'
        }}>
          <div>
            جميع الحقوق محفوظة © {currentYear} لـ <strong>تطبيق متين (Mateen)</strong>
          </div>

          <button
            onClick={scrollToTop}
            aria-label="العودة للأعلى"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              color: 'var(--color-primary)',
              fontWeight: 600
            }}
          >
            <span>العودة للأعلى</span>
            <ArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  );
}
