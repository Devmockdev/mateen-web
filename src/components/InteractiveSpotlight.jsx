import React, { useState, useRef, useEffect } from 'react';
import { Volume2, Award, BookMarked, Play, Pause, Repeat, CheckCircle2, Zap } from 'lucide-react';

export default function InteractiveSpotlight() {
  const [activeTab, setActiveTab] = useState('audio');
  
  // Audio player state
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [repeatTarget, setRepeatTarget] = useState(3);
  const [currentRepeat, setCurrentRepeat] = useState(1);

  // Quiz state simulation
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  const audioUrl = "./001.mp3";

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().then(() => setIsPlaying(true)).catch(err => console.error("Playback error:", err));
    }
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration);
    }
  };

  const handleEnded = () => {
    if (currentRepeat < repeatTarget) {
      setCurrentRepeat(prev => prev + 1);
      if (audioRef.current) {
        audioRef.current.currentTime = 0;
        audioRef.current.play();
      }
    } else {
      setIsPlaying(false);
      setCurrentRepeat(1);
    }
  };

  const handleSeek = (e) => {
    const newTime = parseFloat(e.target.value);
    if (audioRef.current) {
      audioRef.current.currentTime = newTime;
      setCurrentTime(newTime);
    }
  };

  const formatTime = (time) => {
    if (isNaN(time)) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  return (
    <section id="spotlight" className="section" style={{
      backgroundColor: 'var(--color-container)',
      borderTop: '1px solid var(--color-border)',
      borderBottom: '1px solid var(--color-border)'
    }}>
      <div className="container">
        <div style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 3rem auto' }}>
          <div className="badge" style={{ marginBottom: '1rem' }}>
            <Zap size={16} />
            <span>معاينة تفاعلية حية</span>
          </div>
          <h2>جرب الاستماع والشروحات بنفسك</h2>
          <p>استكشف كيف يقدم التطبيق تجربة تعليمية فريدة تعتمد على التكرار الذكي بصوت كبار القراء.</p>
        </div>

        {/* Tab Selection Navigation */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '0.75rem',
          flexWrap: 'wrap',
          marginBottom: '2.5rem'
        }}>
          {[
            { id: 'audio', label: 'الاستماع والتكرار (صوت حي)', icon: Volume2 },
            { id: 'quiz', label: 'الاختبارات التفاعلية', icon: Award },
            { id: 'explanation', label: 'الشروحات الميسرة', icon: BookMarked }
          ].map(tab => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.6rem',
                  padding: '0.75rem 1.5rem',
                  borderRadius: 'var(--radius-full)',
                  fontWeight: 700,
                  fontSize: '0.95rem',
                  backgroundColor: isActive ? 'var(--color-primary)' : 'var(--color-background)',
                  color: isActive ? 'var(--color-on-primary)' : 'var(--color-text-secondary)',
                  border: isActive ? '1px solid transparent' : '1px solid var(--color-border)',
                  boxShadow: isActive ? 'var(--shadow-md)' : 'none',
                  transition: 'all var(--transition-fast)'
                }}
              >
                <Icon size={18} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Content Panels */}
        <div className="glass-panel" style={{
          maxWidth: '800px',
          margin: '0 auto',
          padding: '2.5rem',
          borderRadius: 'var(--radius-xl)',
          boxShadow: 'var(--shadow-xl)',
          border: '1px solid var(--color-border)'
        }}>
          {/* TAB 1: Real Audio Player */}
          {activeTab === 'audio' && (
            <div>
              <audio
                ref={audioRef}
                src={audioUrl}
                onTimeUpdate={handleTimeUpdate}
                onLoadedMetadata={handleLoadedMetadata}
                onEnded={handleEnded}
              />

              <div style={{
                backgroundColor: 'var(--color-background)',
                padding: '2rem',
                borderRadius: 'var(--radius-lg)',
                border: '1px solid var(--color-border)',
                marginBottom: '1rem'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                  <div>
                    <h4 style={{ margin: 0, fontSize: '1.2rem', color: 'var(--color-text-primary)' }}>
                      البيت الأول - المقدمة الجزرية
                    </h4>
                    <span style={{ fontSize: '0.85rem', color: 'var(--color-primary)', fontWeight: 700 }}>
                      بصوت: الشيخ د. يحيى الغوثاني
                    </span>
                  </div>
                  <span style={{
                    backgroundColor: 'var(--color-primary-variant)',
                    color: 'var(--color-primary)',
                    padding: '6px 14px',
                    borderRadius: 'var(--radius-full)',
                    fontSize: '0.85rem',
                    fontWeight: 700,
                    border: '1px solid rgba(5, 150, 105, 0.2)'
                  }}>
                    التكرار الحالي: {currentRepeat} من {repeatTarget}
                  </span>
                </div>

                <p style={{
                  fontSize: '1.4rem',
                  textAlign: 'center',
                  fontWeight: 700,
                  padding: '1.5rem 0',
                  color: 'var(--color-text-primary)',
                  fontFamily: 'Cairo, sans-serif',
                  lineHeight: 1.7
                }}>
                  « يَقُولُ رَاجِي عَفْوِ رَبٍّ سَامِعِ ... مُحَمَّدُ بْنُ الْجَزَرِيِّ الشَّافِعِي »
                </p>

                {/* Range Slider & Time */}
                <div style={{ marginBottom: '1.5rem' }}>
                  <input
                    type="range"
                    min="0"
                    max={duration || 100}
                    value={currentTime}
                    onChange={handleSeek}
                    style={{
                      width: '100%',
                      accentColor: 'var(--color-primary)',
                      cursor: 'pointer'
                    }}
                  />
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--color-text-tertiary)', marginTop: '0.3rem' }}>
                    <span>{formatTime(currentTime)}</span>
                    <span>{formatTime(duration)}</span>
                  </div>
                </div>

                {/* Controls */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1.75rem', flexWrap: 'wrap' }}>
                  <button
                    onClick={() => setRepeatTarget(r => (r >= 10 ? 1 : r + 2))}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      padding: '0.6rem 1.2rem',
                      borderRadius: 'var(--radius-md)',
                      backgroundColor: 'var(--color-container)',
                      border: '1px solid var(--color-border)',
                      fontSize: '0.9rem',
                      fontWeight: 600,
                      color: 'var(--color-text-primary)'
                    }}
                  >
                    <Repeat size={18} color="var(--color-primary)" />
                    <span>تكرار: {repeatTarget} مرات</span>
                  </button>

                  <button
                    onClick={togglePlay}
                    style={{
                      width: '64px',
                      height: '64px',
                      borderRadius: '50%',
                      backgroundColor: 'var(--color-primary)',
                      color: '#fff',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: 'var(--shadow-glow)',
                      transition: 'transform var(--transition-fast)'
                    }}
                  >
                    {isPlaying ? <Pause size={28} /> : <Play size={28} style={{ marginLeft: '-3px' }} />}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: Quiz Simulation */}
          {activeTab === 'quiz' && (
            <div>
              <div style={{ marginBottom: '1.5rem' }}>
                <span style={{ fontSize: '0.85rem', color: 'var(--color-secondary)', fontWeight: 700 }}>اختبار إكمال الفراغ:</span>
                <h4 style={{ fontSize: '1.25rem', marginTop: '0.5rem', lineHeight: 1.6 }}>
                  أكمل قول الناظم: «أَكْمَدُ المَدِّ غَايَةٌ ..... فَاكْتَفِي»
                </h4>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.5rem' }}>
                {[
                  { id: 'a', text: 'وَالتَّقْصِيرُ قَدْ جَاءَ جَلِيًّا' },
                  { id: 'b', text: 'وَالْأَصْلُ فِي الْمَدِّ التَّمَامُ' },
                  { id: 'c', text: 'وَالتَّوْسِيطُ فِيهِ لَا يَخْفَى' }
                ].map(opt => {
                  const isSelected = selectedAnswer === opt.id;
                  const isCorrect = opt.id === 'a';
                  let bg = 'var(--color-background)';
                  let border = 'var(--color-border)';

                  if (quizSubmitted && isSelected) {
                    bg = isCorrect ? 'var(--color-primary-variant)' : 'rgba(239, 68, 68, 0.1)';
                    border = isCorrect ? 'var(--color-primary)' : 'var(--color-error)';
                  }

                  return (
                    <button
                      key={opt.id}
                      onClick={() => {
                        setSelectedAnswer(opt.id);
                        setQuizSubmitted(true);
                      }}
                      style={{
                        padding: '1rem 1.25rem',
                        borderRadius: 'var(--radius-md)',
                        backgroundColor: bg,
                        border: `1px solid ${border}`,
                        textAlign: 'right',
                        fontWeight: 600,
                        fontSize: '1rem',
                        color: 'var(--color-text-primary)',
                        transition: 'all var(--transition-fast)'
                      }}
                    >
                      {opt.text}
                    </button>
                  );
                })}
              </div>

              {quizSubmitted && (
                <div style={{
                  padding: '1rem',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: selectedAnswer === 'a' ? 'var(--color-primary-variant)' : 'rgba(239, 68, 68, 0.1)',
                  color: selectedAnswer === 'a' ? 'var(--color-primary)' : 'var(--color-error)',
                  fontWeight: 700,
                  fontSize: '0.95rem'
                }}>
                  {selectedAnswer === 'a' ? 'إجابة صحيحة! أحسنت بارك الله فيك.' : 'إجابة غير دقيقة، حاول مرة أخرى!'}
                </div>
              )}
            </div>
          )}

          {/* TAB 3: Explanation Simulation */}
          {activeTab === 'explanation' && (
            <div>
              <div style={{
                borderRight: '4px solid var(--color-primary)',
                paddingRight: '1.25rem',
                marginBottom: '1.5rem'
              }}>
                <h4 style={{ fontSize: '1.3rem', color: 'var(--color-text-primary)', marginBottom: '0.5rem' }}>
                  بَابُ الأَخْذِ بِالتَّجْوِيدِ (المقدمة الجزرية)
                </h4>
                <p style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--color-primary)', fontFamily: 'Cairo, sans-serif' }}>
                  « وَالأَخْذُ بِالتَّجْوِيدِ حَتْمٌ لازِمُ ... مَنْ لَمْ يُجَوِّدِ القُرآنَ آثِمُ »
                </p>
              </div>

              <div style={{
                backgroundColor: 'var(--color-background)',
                padding: '1.5rem',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--color-border)'
              }}>
                <h5 style={{ color: 'var(--color-secondary)', fontSize: '1rem', marginBottom: '0.5rem' }}>الشرح الميسر للبيت:</h5>
                <p style={{ fontSize: '0.95rem', lineHeight: 1.8, color: 'var(--color-text-secondary)' }}>
                  يبين الإمام ابن الجزري رحمه الله أن تعلم التجويد والأخذ بأحكامه فرض حتم ولابُدّ منه لكل من يقرأ كتاب الله عز وجل، لأن الله تعالى أنزل القرآن مجوداً ووصل إلينا بالتواتر، فينبغي على القارئ إعطاء كل حرف حقه ومستحقه من مخارجه وصفاته.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
