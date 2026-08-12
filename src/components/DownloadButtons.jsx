import React from 'react';
import { Play, Apple, ArrowLeft } from 'lucide-react';

export default function DownloadButtons({ className = '', size = 'medium' }) {
  const isLarge = size === 'large';

  return (
    <div className={`download-buttons-group ${className}`} style={{
      display: 'flex',
      flexWrap: 'wrap',
      alignItems: 'center',
      gap: '1rem',
      justifyContent: 'flex-start'
    }}>
      {/* Active Android Link */}
      <a
        href="https://play.google.com/store/apps/details?id=com.devfalah.mtoonaltajweed"
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-primary"
        style={{
          padding: isLarge ? '0.85rem 1.85rem' : '0.7rem 1.35rem',
          fontSize: isLarge ? '1.05rem' : '0.95rem'
        }}
      >
        <Play size={isLarge ? 22 : 18} fill="currentColor" />
        <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', lineHeight: 1.25 }}>
          <span style={{ fontSize: '0.72rem', opacity: 0.9, fontWeight: 400 }}>متاح الآن على</span>
          <span style={{ fontWeight: 800 }}>Google Play</span>
        </div>
        <ArrowLeft size={16} style={{ marginRight: '0.25rem' }} />
      </a>

      {/* Disabled / Muted iOS App Store Button */}
      <div
        className="btn-ios-coming-soon"
        aria-disabled="true"
        title="التطبيق قيد التطوير والتوفير قريباً على متجر App Store"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.75rem',
          padding: isLarge ? '0.85rem 1.6rem' : '0.7rem 1.2rem',
          borderRadius: 'var(--radius-md)',
          backgroundColor: 'var(--color-container)',
          border: '1px solid var(--color-border)',
          color: 'var(--color-text-primary)',
          cursor: 'not-allowed',
          boxShadow: 'var(--shadow-sm)',
          opacity: 0.9,
          transition: 'all var(--transition-fast)'
        }}
      >
        <Apple size={isLarge ? 24 : 20} style={{ color: 'var(--color-text-primary)', opacity: 0.85 }} />
        
        <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', lineHeight: 1.25 }}>
          <span style={{ fontSize: '0.72rem', color: 'var(--color-text-tertiary)', fontWeight: 500 }}>
            قريباً على
          </span>
          <span style={{ fontWeight: 700, fontSize: isLarge ? '1rem' : '0.9rem', color: 'var(--color-text-primary)' }}>
            App Store
          </span>
        </div>

        <span style={{
          backgroundColor: 'rgba(245, 158, 11, 0.15)',
          color: 'var(--amber-500)',
          border: '1px solid rgba(245, 158, 11, 0.35)',
          fontSize: '0.75rem',
          fontWeight: 700,
          padding: '3px 10px',
          borderRadius: 'var(--radius-full)',
          marginRight: '0.5rem',
          whiteSpace: 'nowrap'
        }}>
          قريباً
        </span>
      </div>
    </div>
  );
}
