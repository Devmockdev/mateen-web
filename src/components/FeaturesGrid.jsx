import React from 'react';
import FeatureCard from './FeatureCard';
import { featuresData } from '../data/features';
import { Layers } from 'lucide-react';

export default function FeaturesGrid() {
  return (
    <section id="features" className="section" style={{
      backgroundColor: 'var(--color-background)'
    }}>
      <div className="container">
        {/* Section Header */}
        <div style={{
          textAlign: 'center',
          maxWidth: '750px',
          margin: '0 auto 3.5rem auto'
        }}>
          <div className="badge" style={{ marginBottom: '1rem' }}>
            <Layers size={16} />
            <span>مميزات تطبيق متين</span>
          </div>

          <h2>منظومة متكاملة لخدمة حافظ القرآن والمتون</h2>
          <p style={{ fontSize: '1.1rem' }}>
            تم تصميم كل ميزة بعناية فائقة لتلبي احتياجات طالب العلم وتجعل عملية الحفظ والمراجعة تجربة تفاعلية ممتعة ومتقنة.
          </p>
        </div>

        {/* 10 Features Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: '1.75rem'
        }}>
          {featuresData.map(feature => (
            <FeatureCard key={feature.id} feature={feature} />
          ))}
        </div>
      </div>
    </section>
  );
}
