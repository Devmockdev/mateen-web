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

      {/* Active iOS Link */}
      <a
        href="https://apps.apple.com/us/app/id6801412747"
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-secondary"
        style={{
          padding: isLarge ? '0.85rem 1.85rem' : '0.7rem 1.35rem',
          fontSize: isLarge ? '1.05rem' : '0.95rem'
        }}
      >
        <Apple size={isLarge ? 24 : 20} />
        <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', lineHeight: 1.25 }}>
          <span style={{ fontSize: '0.72rem', opacity: 0.9, fontWeight: 400 }}>متاح الآن على</span>
          <span style={{ fontWeight: 800 }}>App Store</span>
        </div>
        <ArrowLeft size={16} style={{ marginRight: '0.25rem' }} />
      </a>
    </div>
  );
}
