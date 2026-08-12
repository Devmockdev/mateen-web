import React from 'react';
import { 
  BookOpen, 
  Volume2, 
  Mic, 
  Award, 
  BookMarked, 
  TrendingUp, 
  WifiOff, 
  Sparkles, 
  Sliders, 
  Youtube,
  ArrowLeft
} from 'lucide-react';

const iconMap = {
  BookOpen,
  Volume2,
  Mic,
  Award,
  BookMarked,
  TrendingUp,
  WifiOff,
  Sparkles,
  Sliders,
  Youtube
};

export default function FeatureCard({ feature }) {
  const IconComponent = iconMap[feature.icon] || BookOpen;

  return (
    <div
      className="feature-card"
      style={{
        backgroundColor: 'var(--color-container)',
        borderRadius: 'var(--radius-lg)',
        padding: '2rem 1.75rem',
        border: feature.highlight ? '2px solid var(--color-primary)' : '1px solid var(--color-border)',
        boxShadow: feature.highlight ? 'var(--shadow-glow)' : 'var(--shadow-md)',
        transition: 'all var(--transition-normal)',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        height: '100%'
      }}
    >
      {/* Top Tag & Number */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: '1.25rem'
      }}>
        <div style={{
          width: '52px',
          height: '52px',
          borderRadius: 'var(--radius-md)',
          backgroundColor: feature.highlight ? 'var(--color-primary)' : 'var(--color-primary-variant)',
          color: feature.highlight ? 'var(--color-on-primary)' : 'var(--color-primary)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: 'var(--shadow-sm)'
        }}>
          <IconComponent size={26} />
        </div>

        <span style={{
          backgroundColor: feature.highlight ? 'var(--color-secondary-variant)' : 'var(--color-background)',
          color: feature.highlight ? 'var(--color-secondary)' : 'var(--color-text-tertiary)',
          fontSize: '0.75rem',
          fontWeight: 700,
          padding: '4px 10px',
          borderRadius: 'var(--radius-full)',
          border: '1px solid var(--color-border)'
        }}>
          {feature.tag}
        </span>
      </div>

      {/* Feature Title */}
      <h3 style={{
        fontSize: '1.25rem',
        fontWeight: 700,
        marginBottom: '0.75rem',
        color: 'var(--color-text-primary)'
      }}>
        {feature.title}
      </h3>

      {/* Feature Description */}
      <p style={{
        fontSize: '0.95rem',
        color: 'var(--color-text-secondary)',
        lineHeight: 1.8,
        flexGrow: 1
      }}>
        {feature.description}
      </p>

      <style>{`
        .feature-card:hover {
          transform: translateY(-6px);
          box-shadow: var(--shadow-xl);
          border-color: var(--color-primary);
        }
      `}</style>
    </div>
  );
}
