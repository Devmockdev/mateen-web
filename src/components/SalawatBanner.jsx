import React from 'react';
import { Sparkles, ArrowLeft } from 'lucide-react';

export default function SalawatBanner({ onOpenSalawat }) {
  const handleClick = (e) => {
    if (onOpenSalawat) {
      e.preventDefault();
      onOpenSalawat();
    }
  };

  return (
    <section
      aria-label="مبادرة متين الأسبوعية"
      style={{
        backgroundColor: 'var(--color-background)',
        padding: '1.75rem 0'
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1.25rem',
            padding: '1.35rem 1.75rem',
            borderRadius: 'var(--radius-lg)',
            background: 'linear-gradient(135deg, var(--color-primary-variant) 0%, var(--color-container) 75%)',
            border: '1px solid rgba(5, 150, 105, 0.25)',
            boxShadow: 'var(--shadow-sm)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flex: '1 1 320px' }}>
            <div
              style={{
                width: '44px',
                height: '44px',
                borderRadius: '12px',
                backgroundColor: 'var(--color-primary)',
                color: 'var(--color-on-primary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}
              aria-hidden="true"
            >
              <Sparkles size={20} />
            </div>
            <div>
              <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--color-primary)', marginBottom: '0.15rem' }}>
                مبادرة متين الأسبوعية · من عصر الخميس إلى نهاية يوم الجمعة
              </div>
              <div style={{ fontFamily: 'Cairo, sans-serif', fontSize: '1.15rem', fontWeight: 800, color: 'var(--color-text-primary)' }}>
                معًا نُصلّي عليه ﷺ — شارك بما تيسّر لك وكن شريكًا في هذا الخير
              </div>
            </div>
          </div>

          <a
            href="/salawat"
            onClick={handleClick}
            className="btn btn-primary"
            style={{ padding: '0.65rem 1.35rem', fontSize: '0.92rem' }}
          >
            <span>تعرّف على المبادرة</span>
            <ArrowLeft size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
