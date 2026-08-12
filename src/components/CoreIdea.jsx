import React from 'react';
import { Quote, Compass, BookCheck, Headphones, GraduationCap } from 'lucide-react';

export default function CoreIdea() {
  return (
    <section id="core-idea" className="section" style={{
      backgroundColor: 'var(--color-container)',
      borderTop: '1px solid var(--color-border)',
      borderBottom: '1px solid var(--color-border)'
    }}>
      <div className="container">
        <div className="glass-panel" style={{
          position: 'relative',
          padding: '3.5rem 2.5rem',
          borderRadius: 'var(--radius-xl)',
          boxShadow: 'var(--shadow-xl)',
          background: 'linear-gradient(145deg, var(--color-container) 0%, var(--color-primary-variant) 100%)',
          border: '1px solid var(--color-border)',
          overflow: 'hidden'
        }}>
          {/* Background Decorative Islamic Geometric Motif Circle */}
          <div style={{
            position: 'absolute',
            top: '-50px',
            left: '-50px',
            width: '200px',
            height: '200px',
            borderRadius: '50%',
            border: '2px dashed var(--color-primary)',
            opacity: 0.15,
            pointerEvents: 'none'
          }} />

          <div style={{
            maxWidth: '900px',
            margin: '0 auto',
            textAlign: 'center',
            position: 'relative',
            zIndex: 2
          }}>
            {/* Header Icon */}
            <div style={{
              width: '64px',
              height: '64px',
              borderRadius: 'var(--radius-full)',
              backgroundColor: 'var(--color-primary)',
              color: 'var(--color-on-primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 1.5rem auto',
              boxShadow: 'var(--shadow-glow)'
            }}>
              <Quote size={32} />
            </div>

            <h2 style={{
              fontSize: '1.25rem',
              color: 'var(--color-primary)',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              marginBottom: '1rem',
              fontWeight: 800
            }}>
              رؤية وفلسفة التطبيق
            </h2>

            {/* Core Idea Copy */}
            <blockquote style={{
              fontSize: 'clamp(1.25rem, 2.8vw, 1.75rem)',
              fontWeight: 700,
              color: 'var(--color-text-primary)',
              lineHeight: 1.75,
              fontFamily: 'Cairo, sans-serif',
              marginBottom: '2.5rem'
            }}>
              « توفير بيئة تعليمية متكاملة تساعد المستخدم على الانتقال من مجرد القراءة إلى الحفظ المتقن ثم الفهم العميق لمتون التجويد، من خلال أدوات تفاعلية تعتمد على الاستماع، التكرار، والاختبار. »
            </blockquote>

            {/* 3 Steps Journey Pillars */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '1.5rem',
              marginTop: '2rem'
            }}>
              <div style={{
                padding: '1.25rem',
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'var(--color-container)',
                border: '1px solid var(--color-border)'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', justifyContent: 'center', marginBottom: '0.5rem' }}>
                  <Headphones size={22} color="var(--color-primary)" />
                  <h3 style={{ fontSize: '1.1rem', margin: 0 }}>1. الاستماع والتكرار</h3>
                </div>
                <p style={{ fontSize: '0.9rem' }}>تلقي الأبيات بأصوات نقية ومتقنة مع تكرار البيت لترسيخ الحفظ.</p>
              </div>

              <div style={{
                padding: '1.25rem',
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'var(--color-container)',
                border: '1px solid var(--color-border)'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', justifyContent: 'center', marginBottom: '0.5rem' }}>
                  <BookCheck size={22} color="var(--color-secondary)" />
                  <h3 style={{ fontSize: '1.1rem', margin: 0 }}>2. الاختيار والتثبيت</h3>
                </div>
                <p style={{ fontSize: '0.9rem' }}>اختبارات تفاعلية ومتابعة التقدم اليومي لترسيخ الأبيات.</p>
              </div>

              <div style={{
                padding: '1.25rem',
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'var(--color-container)',
                border: '1px solid var(--color-border)'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', justifyContent: 'center', marginBottom: '0.5rem' }}>
                  <GraduationCap size={22} color="var(--color-primary)" />
                  <h3 style={{ fontSize: '1.1rem', margin: 0 }}>3. الفهم والاستيعاب</h3>
                </div>
                <p style={{ fontSize: '0.9rem' }}>شروحات ميسرة لكل بيت لتوضيح الأحكام والقواعد التجويدية.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
