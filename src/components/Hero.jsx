import React from 'react';
import DownloadButtons from './DownloadButtons';
import { useTheme } from '../hooks/useTheme';
import { Sparkles, Mic, BookOpen, Repeat, ShieldCheck, CheckCircle2 } from 'lucide-react';

export default function Hero() {
  const theme = useTheme();
  const heroImage = theme === 'dark'
    ? './screenshots/dark/home.jpeg'
    : './screenshots/home.jpeg';
  return (
    <section id="hero" className="section" style={{
      background: 'var(--gradient-welcome)',
      paddingTop: '4rem',
      paddingBottom: '5rem',
      overflow: 'hidden'
    }}>
      <div className="container" style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
        gap: '3.5rem',
        alignItems: 'center'
      }}>
        {/* Left Column (RTL text & action buttons) */}
        <div>
          {/* Badge */}
          <div className="badge" style={{ marginBottom: '1.5rem' }}>
            <Sparkles size={16} />
            <span>التطبيق الأول لخدمة حافظ متون التجويد</span>
          </div>

          {/* App Title & Tagline */}
          <h1 style={{ marginBottom: '1.25rem', letterSpacing: '-0.02em' }}>
            متين
            <span style={{
              display: 'block',
              fontSize: '0.55em',
              fontWeight: 700,
              color: 'var(--color-primary)',
              marginTop: '0.4rem'
            }}>
              رفيقك الرقمي الشامل والمبتكر لتعلم وحفظ وفهم أهم المنظومات العلمية في علم التجويد والقراءات
            </span>
          </h1>

          {/* Subline */}
          <p style={{
            fontSize: '1.2rem',
            color: 'var(--color-text-secondary)',
            marginBottom: '2.25rem',
            maxWidth: '600px'
          }}>
            يجمع التطبيق بين الأصالة العلمية والتقنيات الحديثة لتسهيل رحلة الحفظ على طالب العلم.
          </p>

          {/* Features Highlights Checklist */}
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '0.85rem',
            marginBottom: '2.5rem'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.95rem', fontWeight: 600 }}>
              <CheckCircle2 size={18} color="var(--color-primary)" />
              <span>مستكشف أحكام التجويد الـ٢٧ بأمثلة حية وإحصاءات دقيقة</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.95rem', fontWeight: 600 }}>
              <CheckCircle2 size={18} color="var(--color-primary)" />
              <span>أشهر متون التجويد (تحفة الأطفال، الجزرية، الشاطبية)</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.95rem', fontWeight: 600 }}>
              <CheckCircle2 size={18} color="var(--color-primary)" />
              <span>شروحات ميسّرة واختبارات تفاعلية لتثبيت الحفظ</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.95rem', fontWeight: 600 }}>
              <CheckCircle2 size={18} color="var(--color-primary)" />
              <span>استماع وتكرار بصوت نخبة من القرّاء</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.95rem', fontWeight: 600 }}>
              <CheckCircle2 size={18} color="var(--color-primary)" />
              <span>تسميع ذكي يصحّح حفظك فور النطق (تقنية التعرف الصوتي)</span>
            </div>
          </div>

          {/* Download Action Buttons */}
          <DownloadButtons size="large" />
        </div>

        {/* Right Column (Hero 3D Mockup Visual with Floating Badges) */}
        <div style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}>
          {/* Ambient Glow */}
          <div style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '320px',
            height: '320px',
            borderRadius: '50%',
            background: 'var(--color-primary)',
            opacity: 0.15,
            filter: 'blur(60px)',
            pointerEvents: 'none'
          }} />

          {/* Phone Frame */}
          <div className="phone-mockup animate-float">
            <div className="phone-screen">
              <img
                src={heroImage}
                alt="معاينة شاشة تطبيق متين الرئيسية"
                className="phone-img"
              />
            </div>
          </div>

          {/* Floating Pill 1: Mutoon Library */}
          <div className="glass-panel" style={{
            position: 'absolute',
            top: '15%',
            right: '-10px',
            padding: '0.75rem 1.2rem',
            borderRadius: 'var(--radius-lg)',
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            boxShadow: 'var(--shadow-lg)',
            zIndex: 12
          }}>
            <div style={{
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              backgroundColor: 'var(--color-primary-variant)',
              color: 'var(--color-primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <BookOpen size={20} />
            </div>
            <div>
              <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--color-text-primary)' }}>مكتبة المتون العلمية 📖</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>أهم منظومات علم التجويد</div>
            </div>
          </div>

          {/* Floating Pill 2: Audio Repetition */}
          <div className="glass-panel" style={{
            position: 'absolute',
            bottom: '20%',
            left: '-10px',
            padding: '0.75rem 1.2rem',
            borderRadius: 'var(--radius-lg)',
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            boxShadow: 'var(--shadow-lg)',
            zIndex: 12
          }}>
            <div style={{
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              backgroundColor: 'var(--color-secondary-variant)',
              color: 'var(--color-secondary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Repeat size={20} />
            </div>
            <div>
              <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--color-text-primary)' }}>التكرار التلقائي 🔁</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>تثبيت الحفظ بسلاسة</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
