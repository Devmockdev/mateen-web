import React from 'react';
import { X, ShieldCheck, Lock, Eye } from 'lucide-react';

export default function PrivacyModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.65)',
        backdropFilter: 'blur(6px)',
        zIndex: 2500,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1.5rem'
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          backgroundColor: 'var(--color-container)',
          color: 'var(--color-text-primary)',
          borderRadius: 'var(--radius-xl)',
          maxWidth: '650px',
          width: '100%',
          maxHeight: '85vh',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: 'var(--shadow-xl)',
          border: '1px solid var(--color-border)',
          overflow: 'hidden'
        }}
      >
        {/* Modal Header */}
        <div style={{
          padding: '1.5rem 2rem',
          borderBottom: '1px solid var(--color-border)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          backgroundColor: 'var(--color-primary-variant)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <ShieldCheck size={24} color="var(--color-primary)" />
            <h3 style={{ margin: 0, fontSize: '1.25rem', color: 'var(--color-primary)' }}>سياسة الخصوصية - تطبيق متين</h3>
          </div>
          <button
            onClick={onClose}
            aria-label="إغلاق"
            style={{ color: 'var(--color-text-primary)' }}
          >
            <X size={24} />
          </button>
        </div>

        {/* Modal Body */}
        <div style={{
          padding: '2rem',
          overflowY: 'auto',
          fontSize: '0.95rem',
          lineHeight: 1.85,
          color: 'var(--color-text-secondary)'
        }}>
          <p style={{ marginBottom: '1.25rem' }}>
            أهلاً بك في تطبيق <strong>متين</strong>. نحن نحترم خصوصيتك ونلتزم بحماية بياناتك الشخصية والتأكد من توفير بيئة آمنة وموثوقة لاستخدام التطبيق.
          </p>

          <h4 style={{ color: 'var(--color-text-primary)', marginTop: '1.5rem', marginBottom: '0.5rem' }}>
            1. البيانات التي نجمعها
          </h4>
          <p>
            تطبيق "متين" يعمل بشكل أساسي محلياً على جهازك دون الحاجة لإنشاء حساب أو إدخال بيانات شخصية. البيانات الصوتية المستخدمة في ميزة "التسميع الذكي" يتم معالجتها فورياً لغرض تصحيح التلاوة فقط ولا يتم تخزين تسجيلاتك الصوتية على خوادم خارجية.
          </p>

          <h4 style={{ color: 'var(--color-text-primary)', marginTop: '1.5rem', marginBottom: '0.5rem' }}>
            2. الأذونات المطلوبة
          </h4>
          <ul style={{ paddingRight: '1.5rem', marginBottom: '1.25rem' }}>
            <li><strong>الميكروفون:</strong> يُستخدم فقط لحفظ الصوت وتحليله أثناء التسميع الذكي للأبيات.</li>
            <li><strong>التخزين / التنزيلات:</strong> يُستخدم لتحميل المتون والشروحات الصوتية للاستخدام بدون إنترنت.</li>
          </ul>

          <h4 style={{ color: 'var(--color-text-primary)', marginTop: '1.5rem', marginBottom: '0.5rem' }}>
            3. مشاركة البيانات
          </h4>
          <p>
            نحن لا نبيع أو نؤجر أو نشارك أي بيانات خاصة بالمستخدمين مع أي طرف ثالث. جميع إحصائيات تقامك وحفظك تُحفظ على جهازك الخاص.
          </p>

          <h4 style={{ color: 'var(--color-text-primary)', marginTop: '1.5rem', marginBottom: '0.5rem' }}>
            4. التواصل معنا
          </h4>
          <p>
            إذا كان لديك أي استفسار حول سياسة الخصوصية، يمكنك التواصل معنا عبر البريد الإلكتروني:<br />
            <a href="mailto:imateen.app@gmail.com" style={{ fontWeight: 700, color: 'var(--color-primary)' }}>
              imateen.app@gmail.com
            </a>
          </p>
        </div>

        {/* Modal Footer */}
        <div style={{
          padding: '1.25rem 2rem',
          borderTop: '1px solid var(--color-border)',
          textAlign: 'left',
          backgroundColor: 'var(--color-background)'
        }}>
          <button
            onClick={onClose}
            className="btn btn-primary"
            style={{ padding: '0.6rem 1.5rem', fontSize: '0.9rem' }}
          >
            موافق وإغلاق
          </button>
        </div>
      </div>
    </div>
  );
}
