import React, { useEffect, useState, useRef } from 'react';
import {
  Sparkles,
  HeartHandshake,
  CalendarClock,
  Clock,
  Globe,
  Target,
  Download,
  Compass,
  Hand,
  CheckCircle2,
  Fingerprint,
  Edit3,
  BarChart3,
  Users,
  UserCheck,
  Share2,
  Copy,
  Check,
  Play,
  Apple,
  ArrowLeft,
  ChevronDown,
  ShieldCheck,
  RefreshCw,
  Heart,
  Link2
} from 'lucide-react';
import DownloadButtons from './DownloadButtons';
import {
  SALAWAT_CANONICAL_URL,
  GOOGLE_PLAY_URL,
  APP_STORE_URL,
  buildShareMessage,
  fetchVerifiedCampaignSnapshot,
  formatArabicNumber,
  getBaghdadScheduleState
} from '../services/salawatCampaign';
import '../styles/salawat.css';

const ABOUT_PRINCIPLES = [
  {
    icon: Heart,
    title: 'مجانية ومتاحة للجميع',
    desc: 'يمكن للجميع المشاركة مجانًا في أي وقت خلال فترة المبادرة الأسبوعية.'
  },
  {
    icon: Hand,
    title: 'شارك بما تيسّر لك',
    desc: 'تساهم بالعدد الذي يتيسّر لك دون أي حدّ أدنى أو إلزام.'
  },
  {
    icon: Target,
    title: 'هدف جماعي واحد',
    desc: 'جميع المشاركات المسجّلة تُجمع معًا نحو تحقيق الهدف الأسبوعي المشترك.'
  },
  {
    icon: HeartHandshake,
    title: 'مشاركة تطوّعية غير تنافسية',
    desc: 'تقوم المبادرة على المحبة والتعاون على الذكر بعيدًا عن التنافس.'
  },
  {
    icon: ShieldCheck,
    title: 'بلا ترتيب شخصي أو قوائم صدارة',
    desc: 'لا توجد لوحات متصدرين أو مقارنات بين المشاركين، فالخير مشترك للجميع.'
  }
];

const PARTICIPATION_STEPS = [
  {
    number: '١',
    icon: Download,
    title: 'حمّل تطبيق متين',
    desc: 'التطبيق متاح مجانًا على Android وiOS.'
  },
  {
    number: '٢',
    icon: Compass,
    title: 'افتح المبادرة',
    desc: 'تجد المبادرة في الصفحة الرئيسية خلال فترة المشاركة.'
  },
  {
    number: '٣',
    icon: Fingerprint,
    title: 'صلِّ على النبي ﷺ',
    desc: 'استخدم العدّاد داخل التطبيق أو سجّل العدد يدويًا.'
  },
  {
    number: '٤',
    icon: CheckCircle2,
    title: 'سجّل مشاركتك',
    desc: 'تُضاف مساهمتك إلى الهدف الجماعي للمبادرة.'
  }
];

const FEATURE_HIGHLIGHTS = [
  {
    icon: Fingerprint,
    text: 'عدّاد تفاعلي للصلاة على النبي ﷺ.'
  },
  {
    icon: Edit3,
    text: 'تسجيل المشاركات يدويًا.'
  },
  {
    icon: BarChart3,
    text: 'متابعة تقدّم الهدف الجماعي.'
  },
  {
    icon: Users,
    text: 'معرفة عدد المشاركين.'
  },
  {
    icon: UserCheck,
    text: 'متابعة مساهمتك الشخصية.'
  },
  {
    icon: Share2,
    text: 'مشاركة المبادرة مع الأهل والأصدقاء.'
  }
];

export default function SalawatPage() {
  const [campaign, setCampaign] = useState(() => ({
    verified: false,
    status: null,
    stats: null,
    schedule: getBaghdadScheduleState()
  }));
  const [shareFeedback, setShareFeedback] = useState('');
  const [copied, setCopied] = useState(false);
  const pageRef = useRef(null);

  // Sync page metadata when navigated to client-side
  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'معًا نُصلّي عليه ﷺ | مبادرة متين الأسبوعية';
    window.scrollTo({ top: 0, behavior: 'auto' });

    const metaDesc = document.querySelector('meta[name="description"]');
    const previousDesc = metaDesc?.getAttribute('content');
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'شارك في مبادرة متين الأسبوعية للصلاة والسلام على النبي ﷺ، من عصر الخميس إلى نهاية يوم الجمعة، وكن شريكًا في هذا الخير.'
      );
    }

    return () => {
      document.title = previousTitle;
      if (metaDesc && previousDesc) {
        metaDesc.setAttribute('content', previousDesc);
      }
    };
  }, []);

  // Optional one-shot fetch if a trusted public endpoint is configured
  useEffect(() => {
    const controller = new AbortController();
    fetchVerifiedCampaignSnapshot(controller.signal).then((snapshot) => {
      if (!controller.signal.aborted) {
        setCampaign(snapshot);
      }
    });
    return () => controller.abort();
  }, []);

  // Subtle scroll reveal observer (honors prefers-reduced-motion)
  useEffect(() => {
    const root = pageRef.current;
    if (!root) return;

    const elements = Array.from(root.querySelectorAll('.salawat-reveal'));
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const copyInviteText = async (text) => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopied(true);
      setShareFeedback('تم نسخ رسالة الدعوة ورابط المبادرة بنجاح.');
      setTimeout(() => setCopied(false), 3000);
    } catch {
      setShareFeedback(`يمكنك نسخ الرابط مباشرة: ${SALAWAT_CANONICAL_URL}`);
    }
  };

  const handleShare = async () => {
    const shareMessage = buildShareMessage(SALAWAT_CANONICAL_URL);

    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: 'معًا نُصلّي عليه ﷺ | مبادرة متين الأسبوعية',
          text: shareMessage,
          url: SALAWAT_CANONICAL_URL
        });
        setShareFeedback('شكرًا لمساهمتك في نشر الخير.');
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') {
          return;
        }
      }
    }

    await copyInviteText(shareMessage);
  };

  const handleCopyLinkOnly = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(SALAWAT_CANONICAL_URL);
      } else {
        await copyInviteText(SALAWAT_CANONICAL_URL);
        return;
      }
      setCopied(true);
      setShareFeedback('تم نسخ رابط المبادرة: mateenapp.tech/salawat');
      setTimeout(() => setCopied(false), 3000);
    } catch {
      setShareFeedback(`رابط المبادرة: ${SALAWAT_CANONICAL_URL}`);
    }
  };

  const scrollToSection = (id) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const formattedTarget = formatArabicNumber(campaign.stats?.targetCount);
  const formattedTotal = formatArabicNumber(campaign.stats?.totalContributions);
  const formattedParticipants = formatArabicNumber(campaign.stats?.participantCount);
  const progressPercent = campaign.stats?.progressPercent;

  return (
    <article ref={pageRef} className="salawat-page" aria-label="مبادرة معًا نُصلّي عليه ﷺ">
      {/* 1. Hero Section */}
      <section className="salawat-hero" aria-labelledby="salawat-hero-heading">
        <div className="salawat-geo-pattern" aria-hidden="true" />
        <div className="salawat-hero-glow-emerald" aria-hidden="true" />
        <div className="salawat-hero-glow-amber" aria-hidden="true" />

        <div className="container">
          <div className="salawat-hero-grid">
            {/* Editorial & CTA Column */}
            <div>
              <div className="salawat-hero-meta">
                <span className="salawat-brand-chip">
                  <span className="salawat-brand-chip-icon" aria-hidden="true">
                    <img src="/icon.png" alt="" />
                  </span>
                  <span>متين</span>
                </span>

                <span className="badge">
                  <Sparkles size={15} aria-hidden="true" />
                  <span>مبادرة متين الأسبوعية</span>
                </span>

                {campaign.verified && campaign.status && (
                  <span
                    className={`salawat-status-pill tone-${campaign.status.tone}`}
                    role="status"
                  >
                    <span className="salawat-status-dot" aria-hidden="true" />
                    <span>{campaign.status.label}</span>
                  </span>
                )}
              </div>

              <div className="salawat-calligraphy-ornament" aria-hidden="true">
                <span className="salawat-calligraphy-rule" />
                <span>اللهم صلِّ وسلّم على نبينا محمد</span>
                <span className="salawat-calligraphy-rule reverse" />
              </div>

              <h1 id="salawat-hero-heading" className="salawat-hero-title">
                معًا نُصلّي عليه <span className="salawat-symbol">ﷺ</span>
              </h1>

              <p className="salawat-hero-description">
                لنجتمع على الصلاة والسلام على نبينا محمد ﷺ، ونُحيي هذه السنّة العظيمة بروحٍ من المحبة والمشاركة.
              </p>

              <p className="salawat-hero-supporting">
                شارك بما تيسّر لك، وكن شريكًا في هذا الخير.
              </p>

              <div className="salawat-hero-actions">
                <button
                  type="button"
                  onClick={() => scrollToSection('salawat-download')}
                  className="btn btn-primary"
                >
                  <span>انضم إلى المبادرة</span>
                  <ArrowLeft size={18} aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => scrollToSection('salawat-about')}
                  className="btn btn-secondary"
                >
                  <span>تعرّف على المبادرة</span>
                  <ChevronDown size={18} aria-hidden="true" />
                </button>
              </div>

              <div>
                <div className="salawat-hero-downloads-label">
                  حمّل تطبيق متين مجانًا للمشاركة في المبادرة:
                </div>
                <DownloadButtons size="medium" />
              </div>
            </div>

            {/* Real Mobile App Mockup Column */}
            <div className="salawat-hero-visual">
              <div className="salawat-mockup-aura" aria-hidden="true" />
              <div className="salawat-phone-frame animate-float">
                <div className="salawat-phone-screen">
                  <img
                    src="/screenshots/salawat-home.jpg"
                    alt="لقطة حقيقية من تطبيق متين تعرض بطاقة مبادرة معًا نُصلّي عليه ﷺ في الصفحة الرئيسية"
                    width="457"
                    height="1024"
                    fetchPriority="high"
                  />
                </div>
              </div>
              <p className="salawat-mockup-caption">
                بطاقة المبادرة كما تظهر في الصفحة الرئيسية لتطبيق متين
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. About the Initiative */}
      <section
        id="salawat-about"
        className="section salawat-about"
        aria-labelledby="salawat-about-heading"
      >
        <div className="container">
          <div className="salawat-about-layout salawat-reveal">
            <div className="salawat-about-lead">
              <div className="badge" style={{ marginBottom: '1rem' }}>
                <HeartHandshake size={16} aria-hidden="true" />
                <span>عن المبادرة</span>
              </div>

              <h2 id="salawat-about-heading">خيرٌ نجتمع عليه كل أسبوع</h2>

              <p>
                معًا نُصلّي عليه ﷺ، مبادرة أسبوعية من تطبيق متين، تهدف إلى تشجيع المسلمين على الإكثار من الصلاة والسلام على النبي ﷺ، والمشاركة في تحقيق هدف جماعي يتجدّد كل أسبوع.
              </p>

              <div className="salawat-about-note">
                فكرة بسيطة وهادئة تُعين القلوب على تذكّر هذه العبادة العظيمة ليلة الجمعة ويومها، وتجمع مشاركات الجميع في أثرٍ واحدٍ متجدّد.
              </div>
            </div>

            <ul className="salawat-principles-list" aria-label="مبادئ المشاركة في المبادرة">
              {ABOUT_PRINCIPLES.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.title} className="salawat-principle-item">
                    <span className="salawat-principle-icon" aria-hidden="true">
                      <Icon size={18} />
                    </span>
                    <div>
                      <h3 className="salawat-principle-title">{item.title}</h3>
                      <p className="salawat-principle-desc">{item.desc}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* 3. Weekly Schedule */}
      <section
        id="salawat-schedule"
        className="section salawat-schedule"
        aria-labelledby="salawat-schedule-heading"
      >
        <div className="container">
          <div className="salawat-schedule-card salawat-reveal">
            <div className="salawat-schedule-banner">
              <div className="badge">
                <CalendarClock size={16} aria-hidden="true" />
                <span>الجدول الأسبوعي</span>
              </div>

              <h2 id="salawat-schedule-heading" style={{ marginTop: '0.9rem', marginBottom: '0.25rem' }}>
                موعدنا كل أسبوع
              </h2>

              <p className="salawat-schedule-main-time">
                من عصر الخميس إلى نهاية يوم الجمعة
              </p>

              {campaign.verified && campaign.status && (
                <div style={{ marginTop: '0.75rem' }}>
                  <span
                    className={`salawat-status-pill tone-${campaign.status.tone}`}
                    role="status"
                  >
                    <span className="salawat-status-dot" aria-hidden="true" />
                    <span>{campaign.status.label}</span>
                  </span>
                </div>
              )}
            </div>

            <div className="salawat-schedule-grid">
              <div className="salawat-schedule-slot">
                <div className="salawat-schedule-slot-icon" aria-hidden="true">
                  <Clock size={21} />
                </div>
                <div className="salawat-schedule-slot-label">البداية</div>
                <div className="salawat-schedule-slot-value">الخميس، الساعة ٤ عصرًا</div>
              </div>

              <div className="salawat-schedule-slot">
                <div className="salawat-schedule-slot-icon amber" aria-hidden="true">
                  <CalendarClock size={21} />
                </div>
                <div className="salawat-schedule-slot-label">النهاية</div>
                <div className="salawat-schedule-slot-value">نهاية يوم الجمعة</div>
              </div>

              <div className="salawat-schedule-slot">
                <div className="salawat-schedule-slot-icon" aria-hidden="true">
                  <Globe size={21} />
                </div>
                <div className="salawat-schedule-slot-label">التوقيت المعتمد</div>
                <div className="salawat-schedule-slot-value">بتوقيت بغداد</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Community Goal (and optional verified live statistics) */}
      <section
        id="salawat-goal"
        className="section salawat-goal"
        aria-labelledby="salawat-goal-heading"
      >
        <div className="container">
          <div className="salawat-goal-panel salawat-reveal">
            <div className="salawat-geo-pattern" aria-hidden="true" />
            <div style={{ position: 'relative', zIndex: 2 }}>
              <div className="salawat-goal-emblem" aria-hidden="true">
                <Target size={30} />
              </div>

              <h2 id="salawat-goal-heading">هدفٌ واحد، وقلوبٌ تجتمع على الخير</h2>

              {formattedTarget ? (
                <>
                  <div className="salawat-goal-number" aria-label={`الهدف الحالي ${formattedTarget}`}>
                    {formattedTarget}
                  </div>
                  <div className="salawat-goal-label">هدفنا من الصلاة على النبي ﷺ</div>

                  {typeof progressPercent === 'number' && (
                    <div className="salawat-goal-progress-wrap">
                      <div
                        className="salawat-goal-progress-track"
                        role="progressbar"
                        aria-valuenow={progressPercent}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-label="نسبة التقدم نحو الهدف الجماعي"
                      >
                        <div
                          className="salawat-goal-progress-fill"
                          style={{ width: `${progressPercent}%` }}
                        />
                      </div>
                      <div style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--color-primary)', textAlign: 'center' }}>
                        تم تحقيق {formatArabicNumber(progressPercent)}٪ من الهدف الأسبوعي
                      </div>
                    </div>
                  )}

                  {(formattedTotal || formattedParticipants) && (
                    <div className="salawat-goal-stats-row">
                      {formattedTotal && (
                        <div className="salawat-goal-stat-item">
                          <div className="salawat-goal-stat-val">{formattedTotal}</div>
                          <div className="salawat-goal-stat-lbl">إجمالي الصلوات المسجّلة</div>
                        </div>
                      )}
                      {formattedParticipants && (
                        <div className="salawat-goal-stat-item">
                          <div className="salawat-goal-stat-val">{formattedParticipants}</div>
                          <div className="salawat-goal-stat-lbl">عدد المشاركين</div>
                        </div>
                      )}
                    </div>
                  )}
                </>
              ) : (
                <>
                  <div className="salawat-goal-evergreen">
                    <RefreshCw size={18} aria-hidden="true" />
                    <span>هدف جماعي يتجدّد كل أسبوع داخل تطبيق متين</span>
                  </div>
                  <div className="salawat-goal-label">هدفنا من الصلاة على النبي ﷺ</div>
                  <p className="salawat-goal-supporting" style={{ marginTop: 0 }}>
                    يُعرض الهدف الأسبوعي الحالي وتقدّم المشاركات لحظة بلحظة داخل تطبيق متين خلال فترة المبادرة.
                  </p>
                </>
              )}

              <p className="salawat-goal-supporting">
                مهما كان عدد صلواتك، فمشاركتك جزءٌ من هذا الخير.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. How to Participate */}
      <section
        id="salawat-steps"
        className="section salawat-steps"
        aria-labelledby="salawat-steps-heading"
      >
        <div className="container">
          <div className="salawat-section-head salawat-reveal">
            <div className="badge">
              <Compass size={16} aria-hidden="true" />
              <span>خطوات بسيطة</span>
            </div>
            <h2 id="salawat-steps-heading">كيف تشارك معنا؟</h2>
            <p>
              أربع خطوات يسيرة تفصلك عن الانضمام إلى المبادرة والمساهمة في الخير الأسبوعي عبر تطبيق متين.
            </p>
          </div>

          <div className="salawat-steps-grid salawat-reveal">
            {PARTICIPATION_STEPS.map((step) => {
              const Icon = step.icon;
              return (
                <div key={step.number} className="salawat-step-item">
                  <div className="salawat-step-top">
                    <span className="salawat-step-icon" aria-hidden="true">
                      <Icon size={23} />
                    </span>
                    <span className="salawat-step-num" aria-hidden="true">
                      {step.number}
                    </span>
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Feature Highlights */}
      <section
        id="salawat-features"
        className="section salawat-features"
        aria-labelledby="salawat-features-heading"
      >
        <div className="container">
          <div className="salawat-section-head salawat-reveal">
            <div className="badge">
              <Sparkles size={16} aria-hidden="true" />
              <span>داخل التطبيق</span>
            </div>
            <h2 id="salawat-features-heading">تجربة تعينك على الذكر</h2>
            <p>
              أدوات واضحة وهادئة صُمّمت داخل تطبيق متين لتجعل مشاركتك في المبادرة ميسّرة ومريحة.
            </p>
          </div>

          <div className="salawat-features-grid salawat-reveal">
            {FEATURE_HIGHLIGHTS.map((feat) => {
              const Icon = feat.icon;
              return (
                <div key={feat.text} className="salawat-feature-row">
                  <span className="salawat-feature-icon" aria-hidden="true">
                    <Icon size={21} />
                  </span>
                  <p className="salawat-feature-text">{feat.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Religious Motivation (Verified Hadith) */}
      <section
        id="salawat-hadith"
        className="section salawat-hadith"
        aria-label="فضل الصلاة على النبي ﷺ"
      >
        <div className="container">
          <div className="salawat-hadith-card salawat-reveal">
            <div className="salawat-hadith-accent-line" aria-hidden="true" />

            <blockquote className="salawat-hadith-quote">
              «مَن صلّى عليَّ صلاةً، صلّى الله عليه بها عشرًا»
            </blockquote>

            <div className="salawat-hadith-source">رواه مسلم</div>

            <p className="salawat-hadith-supporting">
              فلنُكثر من الصلاة والسلام على نبينا محمد ﷺ، ولنتعاون على نشر هذا الخير.
            </p>
          </div>
        </div>
      </section>

      {/* 8. Sharing Section */}
      <section
        id="salawat-share"
        className="section salawat-share"
        aria-labelledby="salawat-share-heading"
      >
        <div className="container">
          <div className="salawat-share-box salawat-reveal">
            <div className="badge" style={{ marginBottom: '1rem' }}>
              <Share2 size={16} aria-hidden="true" />
              <span>الدالّ على الخير كفاعله</span>
            </div>

            <h2 id="salawat-share-heading">انشر الخير</h2>

            <p style={{ maxWidth: '580px', margin: '0 auto', fontSize: '1.06rem' }}>
              ادعُ أهلك وأصدقاءك للمشاركة، ولنُكثر معًا من الصلاة والسلام على نبينا محمد ﷺ.
            </p>

            <div className="salawat-share-actions">
              <button
                type="button"
                onClick={handleShare}
                className="btn btn-primary"
              >
                <Share2 size={18} aria-hidden="true" />
                <span>شارك المبادرة</span>
              </button>

              <button
                type="button"
                onClick={handleCopyLinkOnly}
                className="btn btn-secondary"
              >
                {copied ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
                <span>{copied ? 'تم نسخ الرابط' : 'نسخ رابط الصفحة'}</span>
              </button>
            </div>

            <div className="salawat-share-url-preview" aria-label="الرابط الرسمي لصفحة المبادرة">
              <Link2 size={15} aria-hidden="true" />
              <span>{SALAWAT_CANONICAL_URL}</span>
            </div>

            <div className="salawat-share-feedback" role="status" aria-live="polite">
              {shareFeedback}
            </div>
          </div>
        </div>
      </section>

      {/* 9. Final Download Section */}
      <section
        id="salawat-download"
        className="salawat-final-cta"
        aria-labelledby="salawat-download-heading"
      >
        <div className="container">
          <div className="salawat-final-card salawat-reveal">
            <div className="salawat-geo-pattern" aria-hidden="true" />

            <div className="salawat-final-inner">
              <div className="salawat-final-brand">
                <span className="salawat-final-logo" aria-hidden="true">
                  <img src="/icon.png" alt="" />
                </span>
                <span style={{ fontFamily: 'Cairo, sans-serif', fontSize: '1.65rem', fontWeight: 800, color: '#FFFFFF' }}>
                  متين
                </span>
              </div>

              <div>
                <span className="salawat-final-free-pill">
                  <Sparkles size={14} aria-hidden="true" />
                  <span>متاح مجانًا</span>
                </span>
              </div>

              <h2 id="salawat-download-heading">كن شريكًا في هذا الخير</h2>

              <p>
                حمّل تطبيق متين، وشارك معنا في المبادرة الأسبوعية للصلاة والسلام على النبي ﷺ.
              </p>

              <div className="salawat-final-buttons">
                <a
                  href={GOOGLE_PLAY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn salawat-final-btn-primary"
                  style={{ padding: '0.85rem 1.85rem', fontSize: '1.05rem' }}
                >
                  <Play size={22} fill="currentColor" aria-hidden="true" />
                  <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', lineHeight: 1.25 }}>
                    <span style={{ fontSize: '0.72rem', opacity: 0.9, fontWeight: 500 }}>متاح الآن على</span>
                    <span style={{ fontWeight: 800 }}>Google Play</span>
                  </div>
                  <ArrowLeft size={16} aria-hidden="true" />
                </a>

                <a
                  href={APP_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn salawat-final-btn-secondary"
                  style={{ padding: '0.85rem 1.85rem', fontSize: '1.05rem' }}
                >
                  <Apple size={24} aria-hidden="true" />
                  <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', lineHeight: 1.25 }}>
                    <span style={{ fontSize: '0.72rem', opacity: 0.9, fontWeight: 400 }}>متاح الآن على</span>
                    <span style={{ fontWeight: 800 }}>App Store</span>
                  </div>
                  <ArrowLeft size={16} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </article>
  );
}
