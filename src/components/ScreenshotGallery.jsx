import React, { useState, useRef, useEffect } from 'react';
import { screenshotsData } from '../data/screenshots';
import { useTheme } from '../hooks/useTheme';
import { Smartphone, ChevronRight, ChevronLeft, Maximize2, X } from 'lucide-react';

export default function ScreenshotGallery() {
  const theme = useTheme();
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeModalImage, setActiveModalImage] = useState(null);
  const scrollRef = useRef(null);
  const isRTL = true; // RTL layout direction

  // Handle scroll sync with dot indicators
  const handleScroll = () => {
    if (scrollRef.current) {
      const container = scrollRef.current;
      const scrollPosition = Math.abs(container.scrollLeft);
      const cardWidth = 310; // width + gap
      const index = Math.round(scrollPosition / cardWidth);
      if (index !== activeIndex && index >= 0 && index < screenshotsData.length) {
        setActiveIndex(index);
      }
    }
  };

  const scrollToIndex = (index) => {
    if (scrollRef.current) {
      const cardWidth = 310;
      const scrollAmount = isRTL ? -(index * cardWidth) : index * cardWidth;
      scrollRef.current.scrollTo({
        left: scrollAmount,
        behavior: 'smooth'
      });
      setActiveIndex(index);
    }
  };

  const handleNext = () => {
    const nextIdx = (activeIndex + 1) % screenshotsData.length;
    scrollToIndex(nextIdx);
  };

  const handlePrev = () => {
    const prevIdx = activeIndex === 0 ? screenshotsData.length - 1 : activeIndex - 1;
    scrollToIndex(prevIdx);
  };

  return (
    <section id="screenshots" className="section" style={{
      backgroundColor: 'var(--color-background)',
      overflow: 'hidden'
    }}>
      <div className="container">
        {/* Section Header */}
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          gap: '1.5rem',
          marginBottom: '2.5rem'
        }}>
          <div>
            <div className="badge" style={{ marginBottom: '1rem' }}>
              <Smartphone size={16} />
              <span>معاينة الواجهات الذكية</span>
            </div>
            <h2 style={{ margin: 0 }}>لقطات من التطبيق</h2>
            <p style={{ fontSize: '1.1rem', marginTop: '0.5rem', marginBottom: 0 }}>
              استعرض واجهات تطبيق "متين" المصممة للأجهزة الذكية لتوفير تجربة قراءة وحفظ مريحة وجذابة.
            </p>
          </div>

          {/* Slider Controls & Counter */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1rem'
          }}>
            {/* Index Counter */}
            <span style={{
              fontSize: '0.9rem',
              fontWeight: 700,
              color: 'var(--color-text-secondary)',
              backgroundColor: 'var(--color-container)',
              padding: '0.4rem 0.9rem',
              borderRadius: 'var(--radius-full)',
              border: '1px solid var(--color-border)'
            }}>
              {String(activeIndex + 1).padStart(2, '0')} / {String(screenshotsData.length).padStart(2, '0')}
            </span>

            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button
                onClick={handlePrev}
                aria-label="السابق"
                style={{
                  width: '46px',
                  height: '46px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--color-container)',
                  border: '1px solid var(--color-border)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--color-text-primary)',
                  boxShadow: 'var(--shadow-sm)',
                  transition: 'all var(--transition-fast)'
                }}
              >
                <ChevronRight size={24} />
              </button>

              <button
                onClick={handleNext}
                aria-label="التالي"
                style={{
                  width: '46px',
                  height: '46px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--color-container)',
                  border: '1px solid var(--color-border)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--color-text-primary)',
                  boxShadow: 'var(--shadow-sm)',
                  transition: 'all var(--transition-fast)'
                }}
              >
                <ChevronLeft size={24} />
              </button>
            </div>
          </div>
        </div>

        {/* Horizontal Carousel Viewport */}
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          style={{
            display: 'flex',
            gap: '2rem',
            overflowX: 'auto',
            scrollSnapType: 'x mandatory',
            paddingBottom: '2.5rem',
            paddingTop: '0.5rem',
            scrollbarWidth: 'none',
            msOverflowStyle: 'none'
          }}
        >
          {screenshotsData.map((item, index) => {
            const isActive = index === activeIndex;
            return (
              <div
                key={item.id}
                style={{
                  flex: '0 0 280px',
                  scrollSnapAlign: 'start',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  transition: 'transform var(--transition-normal), opacity var(--transition-normal)',
                  opacity: isActive ? 1 : 0.82,
                  transform: isActive ? 'scale(1)' : 'scale(0.96)'
                }}
              >
                {/* Android Phone Frame Mockup */}
                <div
                  className="phone-mockup"
                  onClick={() => setActiveModalImage(item)}
                  style={{
                    cursor: 'pointer',
                    boxShadow: isActive ? 'var(--shadow-xl), 0 0 30px var(--color-primary)' : 'var(--shadow-md)'
                  }}
                >
                  <div className="phone-screen">
                    <img
                      src={theme === 'dark' ? item.darkImage : item.lightImage}
                      alt={item.title}
                      className="phone-img"
                      loading="lazy"
                    />
                    {/* Zoom overlay indicator */}
                    <div className="zoom-overlay" style={{
                      position: 'absolute',
                      inset: 0,
                      backgroundColor: 'rgba(5, 150, 105, 0.45)',
                      backdropFilter: 'blur(2px)',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.5rem',
                      opacity: 0,
                      transition: 'opacity var(--transition-fast)',
                      color: '#fff'
                    }}>
                      <Maximize2 size={32} />
                      <span style={{ fontSize: '0.85rem', fontWeight: 700 }}>تكبير الصورة</span>
                    </div>
                  </div>
                </div>

                {/* Title & Subtitle */}
                <div style={{ textAlign: 'center', marginTop: '1.25rem' }}>
                  <h4 style={{ fontSize: '1.05rem', fontWeight: 700, margin: '0 0 0.25rem 0', color: 'var(--color-text-primary)' }}>
                    {item.title}
                  </h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--color-text-tertiary)', margin: 0 }}>
                    {item.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Carousel Dot Indicators Bar */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '0.5rem',
          marginTop: '1rem'
        }}>
          {screenshotsData.map((_, idx) => {
            const isCurrent = idx === activeIndex;
            return (
              <button
                key={idx}
                onClick={() => scrollToIndex(idx)}
                aria-label={`انتقل إلى شاشة ${idx + 1}`}
                title={screenshotsData[idx].title}
                style={{
                  height: '10px',
                  width: isCurrent ? '32px' : '10px',
                  borderRadius: 'var(--radius-full)',
                  backgroundColor: isCurrent ? 'var(--color-primary)' : 'var(--color-border)',
                  border: 'none',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  boxShadow: isCurrent ? 'var(--shadow-glow)' : 'none',
                  cursor: 'pointer'
                }}
              />
            );
          })}
        </div>
      </div>

      {/* Lightbox Zoom Modal */}
      {activeModalImage && (
        <div
          onClick={() => setActiveModalImage(null)}
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.85)',
            backdropFilter: 'blur(8px)',
            zIndex: 2000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '2rem'
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              position: 'relative',
              maxHeight: '90vh',
              maxWidth: '420px',
              width: '100%'
            }}
          >
            <button
              onClick={() => setActiveModalImage(null)}
              aria-label="إغلاق"
              style={{
                position: 'absolute',
                top: '-45px',
                right: '0',
                color: '#fff',
                background: 'rgba(255, 255, 255, 0.2)',
                borderRadius: '50%',
                padding: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <X size={24} />
            </button>

            <div className="phone-mockup" style={{ width: '100%', height: '80vh', maxWidth: '360px' }}>
              <div className="phone-screen">
                <img
                  src={theme === 'dark' ? activeModalImage.darkImage : activeModalImage.lightImage}
                  alt={activeModalImage.title}
                  className="phone-img"
                />
              </div>
            </div>
            
            <div style={{ textAlign: 'center', color: '#fff', marginTop: '1rem' }}>
              <h3 style={{ color: '#fff', margin: 0, fontSize: '1.2rem' }}>{activeModalImage.title}</h3>
              <p style={{ color: 'var(--slate-300)', margin: '0.25rem 0 0 0', fontSize: '0.9rem' }}>{activeModalImage.subtitle}</p>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .phone-mockup:hover .zoom-overlay {
          opacity: 1 !important;
        }
      `}</style>
    </section>
  );
}
