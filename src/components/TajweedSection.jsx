import React from 'react';
import {
  Sparkles,
  GraduationCap,
  BookOpenCheck,
  Users,
  Info
} from 'lucide-react';
import {
  tajweedPillars,
  targetAudience
} from '../data/tajweedData';

export default function TajweedSection() {
  return (
    <section id="tajweed-rules" className="section" style={{
      backgroundColor: 'var(--color-container)',
      borderTop: '1px solid var(--color-border)',
      borderBottom: '1px solid var(--color-border)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Decorative background glow */}
      <div style={{
        position: 'absolute',
        top: '10%',
        right: '-5%',
        width: '450px',
        height: '450px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, var(--color-primary) 0%, transparent 70%)',
        opacity: 0.07,
        pointerEvents: 'none',
        filter: 'blur(50px)'
      }} />
      <div style={{
        position: 'absolute',
        bottom: '10%',
        left: '-5%',
        width: '400px',
        height: '400px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, var(--color-secondary) 0%, transparent 70%)',
        opacity: 0.08,
        pointerEvents: 'none',
        filter: 'blur(50px)'
      }} />

      <div className="container">
        {/* Section Header */}
        <div style={{ textAlign: 'center', maxWidth: '820px', margin: '0 auto 3.5rem auto' }}>
          <div className="badge" style={{
            marginBottom: '1rem',
            backgroundColor: 'rgba(5, 150, 105, 0.12)',
            color: 'var(--color-primary)',
            border: '1px solid rgba(5, 150, 105, 0.25)'
          }}>
            <Sparkles size={16} />
            <span>ميزة جديدة في الإصدار الأحدث</span>
          </div>

          <h2 style={{ marginBottom: '1.25rem' }}>
            مستكشف أحكام التجويد الـ٢٧
          </h2>

          <p style={{ fontSize: '1.15rem', color: 'var(--color-text-secondary)', lineHeight: 1.8 }}>
            استكشف الأحكام الـ٢٧ لتجويد القرآن الكريم بطريقة منظّمة وسهلة، مدعومة بأمثلة حقيقية من القرآن نفسه — وليست مجرد تعريفات نظرية، مع إحصاءات رقمية دقيقة محسوبة مباشرة من النص القرآني.
          </p>
        </div>

        {/* 5 Core Pillars Grid (ماذا تقدم لك الميزة) */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
          gap: '1.25rem',
          marginBottom: '4rem'
        }}>
          {tajweedPillars.map((pillar, idx) => (
            <div
              key={idx}
              className="glass-panel"
              style={{
                padding: '1.75rem 1.25rem',
                borderRadius: 'var(--radius-lg)',
                border: '1px solid var(--color-border)',
                display: 'flex',
                flexDirection: 'column',
                position: 'relative',
                transition: 'all var(--transition-normal)'
              }}
            >
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '1rem'
              }}>
                <span style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '10px',
                  backgroundColor: 'var(--color-primary-variant)',
                  color: 'var(--color-primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 800,
                  fontSize: '1.1rem'
                }}>
                  {pillar.number}
                </span>
                <span style={{
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  color: 'var(--color-secondary)',
                  backgroundColor: 'rgba(245, 158, 11, 0.1)',
                  padding: '0.2rem 0.6rem',
                  borderRadius: 'var(--radius-full)'
                }}>
                  {pillar.highlight}
                </span>
              </div>
              <h3 style={{ fontSize: '1.05rem', marginBottom: '0.5rem', fontWeight: 700 }}>
                {pillar.title}
              </h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', lineHeight: 1.6, flexGrow: 1 }}>
                {pillar.description}
              </p>
            </div>
          ))}
        </div>

        {/* Target Audience (لمن هذه الميزة؟) */}
        <div style={{ marginBottom: '3.5rem' }}>
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <h3 style={{ fontSize: '1.6rem', marginBottom: '0.5rem' }}>
              لمن صُممت هذه الميزة؟
            </h3>
            <p style={{ color: 'var(--color-text-secondary)' }}>
              صُممت لتلبي احتياجات كل من يتصل بكتاب الله تلاوةً وتعلماً وتعليماً
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1.5rem'
          }}>
            {targetAudience.map((aud, index) => (
              <div
                key={index}
                className="glass-panel"
                style={{
                  padding: '2rem',
                  borderRadius: 'var(--radius-lg)',
                  border: '1px solid var(--color-border)',
                  textAlign: 'center',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center'
                }}
              >
                <div style={{
                  width: '56px',
                  height: '56px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--color-primary-variant)',
                  color: 'var(--color-primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '1.25rem',
                  boxShadow: 'var(--shadow-sm)'
                }}>
                  {index === 0 && <GraduationCap size={28} />}
                  {index === 1 && <BookOpenCheck size={28} />}
                  {index === 2 && <Users size={28} />}
                </div>

                <h4 style={{ fontSize: '1.15rem', marginBottom: '0.6rem', fontWeight: 700 }}>
                  {aud.title}
                </h4>

                <p style={{ fontSize: '0.92rem', color: 'var(--color-text-secondary)', lineHeight: 1.7 }}>
                  {aud.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Pedagogical Note Alert Callout (ملاحظة هامة) */}
        <div style={{
          backgroundColor: 'var(--color-container)',
          border: '1px solid var(--color-border)',
          borderRight: '5px solid var(--color-secondary)',
          borderRadius: 'var(--radius-lg)',
          padding: '1.75rem 2rem',
          display: 'flex',
          alignItems: 'center',
          gap: '1.5rem',
          boxShadow: 'var(--shadow-sm)'
        }}>
          <div style={{
            width: '48px',
            height: '48px',
            borderRadius: '12px',
            backgroundColor: 'rgba(245, 158, 11, 0.12)',
            color: 'var(--color-secondary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0
          }}>
            <Info size={26} />
          </div>

          <div>
            <h4 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '0.35rem', color: 'var(--color-text-primary)' }}>
              ملاحظة علمية وتربوية
            </h4>
            <p style={{ fontSize: '0.92rem', color: 'var(--color-text-secondary)', margin: 0, lineHeight: 1.75 }}>
              هذه الميزة أداة للمراجعة والاستكشاف الذاتي، ولا تُغني عن التعلّم المباشر والمشافهة من معلّم مؤهَّل ومتقن، خصوصًا فيما يتعلّق بمخارج الحروف وصفاتها ودقائق الأداء الصوتي.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
