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
        href="https://apps.apple.com/us/app/%D9%85%D8%AA%D9%8A%D9%86-%D9%85%D8%AA%D9%88%D9%86-%D8%A7%D9%84%D8%AA%D8%AC%D9%88%D9%8A%D8%AF-%D9%88%D8%AD%D9%81%D8%B8%D9%87%D8%A7/id6801412747"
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
