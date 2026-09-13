import React, { useEffect } from 'react';
import { 
  ShieldCheck, 
  Lock, 
  Eye, 
  ArrowRight, 
  FileText, 
  Mic, 
  HardDrive, 
  CheckCircle2, 
  Mail, 
  Instagram, 
  Clock, 
  Shield, 
  UserCheck, 
  HelpCircle 
} from 'lucide-react';

export default function PrivacyPage({ onNavigateHome }) {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = "سياسة الخصوصية | تطبيق متين";
    return () => {
      document.title = "متين | رفيقك الرقمي لتعلم وحفظ متون التجويد والقراءات";
    };
  }, []);

  return (
    <div className="privacy-page" style={{ minHeight: '80vh', padding: '3rem 0 5rem 0' }}>
      <div className="container" style={{ maxWidth: '920px' }}>
        
        {/* Navigation Breadcrumb / Back Button */}
        <div style={{ marginBottom: '2.5rem' }}>
          <button
            onClick={onNavigateHome}
            className="btn"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.6rem 1.25rem',
              borderRadius: 'var(--radius-full)',
              backgroundColor: 'var(--color-container)',
              color: 'var(--color-primary)',
              border: '1px solid var(--color-border)',
              fontSize: '0.9rem',
              fontWeight: 700,
              boxShadow: 'var(--shadow-sm)',
              transition: 'all var(--transition-fast)'
            }}
          >
            <ArrowRight size={18} />
            <span>العودة إلى الصفحة الرئيسية</span>
          </button>
        </div>

        {/* Document Header Card */}
        <div className="glass-panel" style={{
          padding: '3rem 2.5rem',
          borderRadius: 'var(--radius-xl)',
          backgroundColor: 'var(--color-container)',
          border: '1px solid var(--color-border)',
          boxShadow: 'var(--shadow-lg)',
          marginBottom: '2.5rem',
          position: 'relative',
          overflow: 'hidden'
        }}>
          {/* Decorative background glow */}
          <div style={{
            position: 'absolute',
            top: '-30px',
            left: '-30px',
            width: '180px',
            height: '180px',
            borderRadius: '50%',
            background: 'var(--color-primary)',
            opacity: 0.08,
            pointerEvents: 'none',
            filter: 'blur(40px)'
          }} />

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
            <span style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              fontSize: '0.8rem',
              fontWeight: 700,
              backgroundColor: 'var(--color-primary-variant)',
              color: 'var(--color-primary)',
              padding: '0.3rem 0.85rem',
              borderRadius: 'var(--radius-full)'
            }}>
              <ShieldCheck size={16} />
              <span>وثيقة رسمية</span>
            </span>

            <span style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              fontSize: '0.8rem',
              color: 'var(--color-text-tertiary)'
            }}>
              <Clock size={14} />
              <span>آخر تحديث: سبتمبر 2026</span>
            </span>
          </div>

          <h1 style={{
            fontSize: 'clamp(1.8rem, 4vw, 2.5rem)',
            fontWeight: 800,
            marginBottom: '1rem',
            color: 'var(--color-text-primary)'
          }}>
            سياسة الخصوصية لتطبيق متين
          </h1>

          <p style={{
            fontSize: '1.1rem',
            lineHeight: 1.85,
            color: 'var(--color-text-secondary)',
            margin: 0
          }}>
            نحن في فريق تطبيق <strong>«متين»</strong> ندرك أهمية خصوصية بياناتك ونلتزم بحمايتها بأعلى معايير الأمان والشفافية. توضح هذه السياسة كيف يتعامل التطبيق مع بياناتك، والهدف الأساسي من الأذونات التي يطلبها.
          </p>
        </div>

        {/* Highlights Summary Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '1.25rem',
          marginBottom: '2.5rem'
        }}>
          <div style={{
            padding: '1.5rem',
            backgroundColor: 'var(--color-container)',
            borderRadius: 'var(--radius-lg)',
            border: '1px solid var(--color-border)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
              <Lock size={20} color="var(--color-primary)" />
              <h4 style={{ margin: 0, fontSize: '1rem' }}>بدون تسجيل حساب</h4>
            </div>
            <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--color-text-secondary)', lineHeight: 1.6 }}>
              التطبيق يعمل محلياً بالكامل ولا يطلب أي بريد إلكتروني أو رقم هاتف أو معلومات تعريفية.
            </p>
          </div>

          <div style={{
            padding: '1.5rem',
            backgroundColor: 'var(--color-container)',
            borderRadius: 'var(--radius-lg)',
            border: '1px solid var(--color-border)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
              <Mic size={20} color="var(--color-primary)" />
              <h4 style={{ margin: 0, fontSize: '1rem' }}>معالجة صوتية فورية</h4>
            </div>
            <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--color-text-secondary)', lineHeight: 1.6 }}>
              التسميع الذكي يُعالج صوتك لحظياً لتصحيح التلاوة فقط دون حفظ أو رفع أي تسجيلات صوتية لخوادم خارجية.
            </p>
          </div>

          <div style={{
            padding: '1.5rem',
            backgroundColor: 'var(--color-container)',
            borderRadius: 'var(--radius-lg)',
            border: '1px solid var(--color-border)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
              <Eye size={20} color="var(--color-primary)" />
              <h4 style={{ margin: 0, fontSize: '1rem' }}>لا مشاركة مع أطراف ثالثة</h4>
            </div>
            <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--color-text-secondary)', lineHeight: 1.6 }}>
              لا نقوم ببيع أو تأجير أو مشاركة أي بيانات تخص المستخدمين مع أي جهة إعلانية أو تجارية.
            </p>
          </div>
        </div>

        {/* Detailed Sections Container */}
        <div style={{
          backgroundColor: 'var(--color-container)',
          borderRadius: 'var(--radius-xl)',
          border: '1px solid var(--color-border)',
          boxShadow: 'var(--shadow-md)',
          padding: '3rem 2.5rem'
        }}>
          
          {/* Section 1 */}
          <section style={{ marginBottom: '2.5rem' }}>
            <h3 style={{
              fontSize: '1.35rem',
              color: 'var(--color-text-primary)',
              marginBottom: '1rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.6rem'
            }}>
              <span style={{
                width: '28px',
                height: '28px',
                borderRadius: '50%',
                backgroundColor: 'var(--color-primary)',
                color: 'var(--color-on-primary)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '0.85rem',
                fontWeight: 700
              }}>1</span>
              البيانات التي نجمعها ونعالجها
            </h3>
            <p style={{ lineHeight: 1.85, color: 'var(--color-text-secondary)', marginBottom: '1rem' }}>
              يعتمد تطبيق <strong>«متين»</strong> مبدأ تقليل جمع البيانات إلى أدنى حد ممكن:
            </p>
            <ul style={{ paddingRight: '1.75rem', lineHeight: 1.85, color: 'var(--color-text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <li>
                <strong>البيانات الشخصية:</strong> لا يطلب التطبيق إنشاء حساب أو إدخال الاسم أو البريد الإلكتروني لاستخدام الخدمات الأساسية.
              </li>
              <li>
                <strong>البيانات الصوتية:</strong> في ميزة «التسميع الذكي»، يتم التقاط الصوت ومعالجته لحظياً على جهازك لمقارنة النطق بكلمات المنظومة أو الحكم التجويدي، ولا يتم تخزين أي ملفات صوتية مسجلة على خوادمنا ولا يمكن لأي شخص الاستماع إليها.
              </li>
              <li>
                <strong>بيانات التقدم والإحصائيات:</strong> جميع نسب الإنجاز واختبارات الحفظ والأوسمة تُحفظ محلياً على ذاكرة جهازك الخاصة (Local Storage / SQLite Database) ولا يتم رفعها إلى أي سحابة خارجية دون إذنك.
              </li>
            </ul>
          </section>

          <hr style={{ border: 'none', borderTop: '1px solid var(--color-border)', margin: '2.5rem 0' }} />

          {/* Section 2 */}
          <section style={{ marginBottom: '2.5rem' }}>
            <h3 style={{
              fontSize: '1.35rem',
              color: 'var(--color-text-primary)',
              marginBottom: '1rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.6rem'
            }}>
              <span style={{
                width: '28px',
                height: '28px',
                borderRadius: '50%',
                backgroundColor: 'var(--color-primary)',
                color: 'var(--color-on-primary)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '0.85rem',
                fontWeight: 700
              }}>2</span>
              الأذونات المطلوبة على جهازك
            </h3>
            <p style={{ lineHeight: 1.85, color: 'var(--color-text-secondary)', marginBottom: '1rem' }}>
              يطلب التطبيق أذونات محددة فقط لتقديم وظائفه الأساسية ولا يُساء استخدامها أبداً:
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{
                padding: '1.25rem',
                backgroundColor: 'var(--color-background)',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--color-border)'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700, marginBottom: '0.35rem', color: 'var(--color-text-primary)' }}>
                  <Mic size={18} color="var(--color-primary)" />
                  <span>إذن الميكروفون (RECORD_AUDIO)</span>
                </div>
                <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--color-text-secondary)', lineHeight: 1.7 }}>
                  يُستخدم حصرياً أثناء تفعيلك اليدوي لميزة التسميع الذكي، ليتمكن محرك التعرف الصوتي من مطابقة نطقك مع الأبيات. يمكنك رفض هذا الإذن والاستمرار في استخدام باقي ميزات التطبيق كالقراءة والاستماع.
                </p>
              </div>

              <div style={{
                padding: '1.25rem',
                backgroundColor: 'var(--color-background)',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--color-border)'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700, marginBottom: '0.35rem', color: 'var(--color-text-primary)' }}>
                  <HardDrive size={18} color="var(--color-primary)" />
                  <span>إذن التخزين والتحميل (INTERNET & STORAGE)</span>
                </div>
                <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--color-text-secondary)', lineHeight: 1.7 }}>
                  يُستخدم لتحميل التسجيلات الصوتية للشيوخ والشروحات العلمية إلى جهازك حتى تتمكن من الاستماع للمتون والتدرب على أحكام التجويد بدون الحاجة للاتصال بالإنترنت.
                </p>
              </div>
            </div>
          </section>

          <hr style={{ border: 'none', borderTop: '1px solid var(--color-border)', margin: '2.5rem 0' }} />

          {/* Section 3 */}
          <section style={{ marginBottom: '2.5rem' }}>
            <h3 style={{
              fontSize: '1.35rem',
              color: 'var(--color-text-primary)',
              marginBottom: '1rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.6rem'
            }}>
              <span style={{
                width: '28px',
                height: '28px',
                borderRadius: '50%',
                backgroundColor: 'var(--color-primary)',
                color: 'var(--color-on-primary)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '0.85rem',
                fontWeight: 700
              }}>3</span>
              مشاركة البيانات مع أطراف ثالثة
            </h3>
            <p style={{ lineHeight: 1.85, color: 'var(--color-text-secondary)' }}>
              نحن نلتزم التزاماً صارماً بعدم بيع أو تأجير أو مشاركة أو تداول أي بيانات خاصة بك مع أي طرف ثالث أو شبكات إعلانية. التطبيق خالٍ من برمجيات التتبع التجاري غير المبررة.
            </p>
          </section>

          <hr style={{ border: 'none', borderTop: '1px solid var(--color-border)', margin: '2.5rem 0' }} />

          {/* Section 4 */}
          <section style={{ marginBottom: '2.5rem' }}>
            <h3 style={{
              fontSize: '1.35rem',
              color: 'var(--color-text-primary)',
              marginBottom: '1rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.6rem'
            }}>
              <span style={{
                width: '28px',
                height: '28px',
                borderRadius: '50%',
                backgroundColor: 'var(--color-primary)',
                color: 'var(--color-on-primary)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '0.85rem',
                fontWeight: 700
              }}>4</span>
              أمان وحماية المعلومات
            </h3>
            <p style={{ lineHeight: 1.85, color: 'var(--color-text-secondary)' }}>
              نتبع أفضل الممارسات التقنية المتبعة في نظام أندرويد لضمان سلامة الملفات المخزنة محلياً. كما أن الاتصالات الشبكية المخصصة لتحميل ملفات الصوت والتحديثات تتم عبر بروتوكولات آمنة ومشفرة (HTTPS/SSL).
            </p>
          </section>

          <hr style={{ border: 'none', borderTop: '1px solid var(--color-border)', margin: '2.5rem 0' }} />

          {/* Section 5 */}
          <section style={{ marginBottom: '2.5rem' }}>
            <h3 style={{
              fontSize: '1.35rem',
              color: 'var(--color-text-primary)',
              marginBottom: '1rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.6rem'
            }}>
              <span style={{
                width: '28px',
                height: '28px',
                borderRadius: '50%',
                backgroundColor: 'var(--color-primary)',
                color: 'var(--color-on-primary)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '0.85rem',
                fontWeight: 700
              }}>5</span>
              خصوصية الأطفال
            </h3>
            <p style={{ lineHeight: 1.85, color: 'var(--color-text-secondary)' }}>
              تطبيق «متين» هو تطبيق تعليمي إسلامي آمن ومناسب لجميع الفئات العمرية بما في ذلك الأطفال والناشئة الذين يتعلمون القرآن الكريم والتجويد. التطبيق لا يجمع أي معلومات تعريف شخصية من الأطفال.
            </p>
          </section>

          <hr style={{ border: 'none', borderTop: '1px solid var(--color-border)', margin: '2.5rem 0' }} />

          {/* Section 6 */}
          <section style={{ marginBottom: '2.5rem' }}>
            <h3 style={{
              fontSize: '1.35rem',
              color: 'var(--color-text-primary)',
              marginBottom: '1rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.6rem'
            }}>
              <span style={{
                width: '28px',
                height: '28px',
                borderRadius: '50%',
                backgroundColor: 'var(--color-primary)',
                color: 'var(--color-on-primary)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '0.85rem',
                fontWeight: 700
              }}>6</span>
              التعديلات والتحديثات على السياسة
            </h3>
            <p style={{ lineHeight: 1.85, color: 'var(--color-text-secondary)' }}>
              قد نقوم بتحديث هذه السياسة بين الحين والآخر لتواكب أي تحسينات في التطبيق أو متطلبات قانونية. سيتم نشر أي تغييرات في هذه الصفحة مع تحديث تاريخ "آخر تحديث".
            </p>
          </section>

          <hr style={{ border: 'none', borderTop: '1px solid var(--color-border)', margin: '2.5rem 0' }} />

          {/* Section 7: Contact Us */}
          <section>
            <h3 style={{
              fontSize: '1.35rem',
              color: 'var(--color-text-primary)',
              marginBottom: '1rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.6rem'
            }}>
              <span style={{
                width: '28px',
                height: '28px',
                borderRadius: '50%',
                backgroundColor: 'var(--color-primary)',
                color: 'var(--color-on-primary)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '0.85rem',
                fontWeight: 700
              }}>7</span>
              التواصل معنا
            </h3>
            <p style={{ lineHeight: 1.85, color: 'var(--color-text-secondary)', marginBottom: '1.25rem' }}>
              إذا كان لديك أي سؤال أو ملاحظة أو استفسار حول سياسة الخصوصية الخاصة بتطبيق «متين»، يرجى عدم التردد في التواصل معنا عبر القنوات التالية:
            </p>

            <div style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '1rem'
            }}>
              <a
                href="mailto:imateen.app@gmail.com"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.65rem',
                  padding: '0.75rem 1.25rem',
                  backgroundColor: 'var(--color-background)',
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-md)',
                  color: 'var(--color-primary)',
                  fontWeight: 700,
                  fontSize: '0.95rem'
                }}
              >
                <Mail size={18} />
                <span>imateen.app@gmail.com</span>
              </a>

              <a
                href="https://www.instagram.com/imateen.app/"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.65rem',
                  padding: '0.75rem 1.25rem',
                  backgroundColor: 'var(--color-background)',
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-md)',
                  color: 'var(--color-secondary)',
                  fontWeight: 700,
                  fontSize: '0.95rem'
                }}
              >
                <Instagram size={18} />
                <span>@imateen.app</span>
              </a>
            </div>
          </section>
        </div>

        {/* Bottom Back Button */}
        <div style={{ textAlign: 'center', marginTop: '3rem' }}>
          <button
            onClick={onNavigateHome}
            className="btn btn-primary"
            style={{ padding: '0.8rem 2rem', fontSize: '1rem', display: 'inline-flex', alignItems: 'center', gap: '0.6rem' }}
          >
            <ArrowRight size={18} />
            <span>العودة إلى الصفحة الرئيسية</span>
          </button>
        </div>

      </div>
    </div>
  );
}
