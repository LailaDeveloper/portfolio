import { useEffect, useState } from 'react';
import styles from './SplashScreen.module.css';

const NAME = 'LAILA LIBOURKI';

export default function SplashScreen({ onDone }) {
  const [step, setStep] = useState(0);
  const [nameIdx, setNameIdx] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const timers = [
      setTimeout(() => setStep(1), 400),   // big L's drift in
      setTimeout(() => setStep(2), 2700),  // collision flash
      setTimeout(() => setStep(3), 3350),  // logo assembles
      setTimeout(() => setStep(4), 4400),  // name types
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  // Type name letter by letter
  useEffect(() => {
    if (step < 4 || nameIdx >= NAME.length) return;
    const t = setTimeout(() => setNameIdx(n => n + 1), 105);
    return () => clearTimeout(t);
  }, [step, nameIdx]);

  // Exit once name is done
  useEffect(() => {
    if (nameIdx < NAME.length) return;
    const t1 = setTimeout(() => setLeaving(true), 1600);
    const t2 = setTimeout(onDone, 2500);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [nameIdx, onDone]);

  return (
    <div className={`${styles.root} ${leaving ? styles.rootLeave : ''}`}>
      <div className={styles.grid} />

      {/* ── Phase 1 : big letters drifting ── */}
      {step >= 1 && step <= 2 && (
        <>
          {/* Left L — pink */}
          <div className={`${styles.bigL} ${styles.bigLLeft} ${step === 2 ? styles.bigLFreeze : ''}`}>
            <svg viewBox="0 0 90 130" className={styles.bigLSvg}>
              <defs>
                <filter id="gp" x="-60%" y="-60%" width="220%" height="220%">
                  <feGaussianBlur stdDeviation="5" result="b"/>
                  <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
                </filter>
              </defs>
              <rect x="0" y="0" width="26" height="100" fill="#FF2D78" rx="6" filter="url(#gp)"/>
              <rect x="0" y="74" width="90" height="26" fill="#FF2D78" rx="6" filter="url(#gp)"/>
            </svg>
            <div className={styles.trail} style={{ background: 'linear-gradient(to left, rgba(255,45,120,0.15), transparent)' }}/>
          </div>

          {/* Right L — purple (mirrored: vertical on right, horizontal goes left) */}
          <div className={`${styles.bigL} ${styles.bigLRight} ${step === 2 ? styles.bigLFreeze : ''}`}>
            <svg viewBox="0 0 90 130" className={styles.bigLSvg}>
              <defs>
                <filter id="gu" x="-60%" y="-60%" width="220%" height="220%">
                  <feGaussianBlur stdDeviation="5" result="b"/>
                  <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
                </filter>
              </defs>
              <rect x="64" y="0" width="26" height="100" fill="#7B61FF" rx="6" filter="url(#gu)"/>
              <rect x="0" y="74" width="90" height="26" fill="#7B61FF" rx="6" filter="url(#gu)"/>
            </svg>
            <div className={styles.trail} style={{ background: 'linear-gradient(to right, rgba(123,97,255,0.15), transparent)' }}/>
          </div>
        </>
      )}

      {/* ── Phase 2 : impact flash ── */}
      {step === 2 && <div className={styles.flash} />}

      {/* ── Phase 3 : logo assembles ── */}
      {step >= 3 && (
        <div className={styles.logoWrap}>
          <svg viewBox="0 0 500 500" className={styles.logoSvg}>
            <g transform="translate(250,250)">
              <circle cx="0" cy="0" r="160" fill="rgba(255,45,120,0.04)"/>
              <circle cx="0" cy="0" r="120" fill="rgba(123,97,255,0.05)"/>

              {/* outer dashed orbit */}
              <circle cx="0" cy="0" r="190" fill="none" stroke="#FF2D78" strokeWidth="1"
                strokeDasharray="6 12" strokeOpacity="0.25"
                className={styles.p} style={{ animationDelay: '0.04s' }}>
                <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="30s" repeatCount="indefinite"/>
              </circle>
              {/* main orbit */}
              <circle cx="0" cy="0" r="160" fill="none" stroke="#FF2D78" strokeWidth="1.5"
                strokeOpacity="0.5" className={styles.p} style={{ animationDelay: '0.1s' }}/>
              <circle cx="0" cy="0" r="160" fill="none" stroke="#FF2D78" strokeWidth="1.5"
                strokeDasharray="5 12" strokeOpacity="0.6"
                className={styles.p} style={{ animationDelay: '0.14s' }}>
                <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="18s" repeatCount="indefinite"/>
              </circle>
              {/* second orbit */}
              <circle cx="0" cy="0" r="125" fill="none" stroke="#7B61FF" strokeWidth="1"
                strokeDasharray="3 16" strokeOpacity="0.5"
                className={styles.p} style={{ animationDelay: '0.2s' }}>
                <animateTransform attributeName="transform" type="rotate" from="360" to="0" dur="12s" repeatCount="indefinite"/>
              </circle>
              {/* orbit dots 1 */}
              <g className={styles.p} style={{ animationDelay: '0.28s' }}>
                <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="18s" repeatCount="indefinite"/>
                <circle cx="160" cy="0" r="7" fill="#FF2D78" opacity="1"/>
                <circle cx="-160" cy="0" r="5" fill="#FF2D78" opacity="0.6"/>
                <circle cx="0" cy="160" r="6" fill="#7B61FF" opacity="0.8"/>
                <circle cx="0" cy="-160" r="4" fill="#7B61FF" opacity="0.5"/>
              </g>
              {/* orbit dots 2 */}
              <g className={styles.p} style={{ animationDelay: '0.34s' }}>
                <animateTransform attributeName="transform" type="rotate" from="45" to="405" dur="12s" repeatCount="indefinite"/>
                <circle cx="125" cy="0" r="5" fill="#00FFB2" opacity="0.9"/>
                <circle cx="-125" cy="0" r="4" fill="#7B61FF" opacity="0.6"/>
              </g>
              {/* hexagons */}
              <polygon points="0,-100 87,-50 87,50 0,100 -87,50 -87,-50"
                fill="#0C1520" stroke="#FF2D78" strokeWidth="1.5" strokeOpacity="0.7"
                className={styles.p} style={{ animationDelay: '0.42s' }}/>
              <polygon points="0,-76 66,-38 66,38 0,76 -66,38 -66,-38"
                fill="none" stroke="#7B61FF" strokeWidth="1" strokeOpacity="0.4"
                className={styles.p} style={{ animationDelay: '0.48s' }}/>
              {/* left L — slides from left */}
              <g className={`${styles.p} ${styles.slideLeft}`} style={{ animationDelay: '0.54s' }}>
                <rect x="-58" y="-48" width="17" height="68" fill="#FF2D78" rx="4"/>
                <rect x="-58" y="8" width="44" height="14" fill="#FF2D78" rx="4"/>
              </g>
              {/* right L — slides from right */}
              <g className={`${styles.p} ${styles.slideRight}`} style={{ animationDelay: '0.54s' }}>
                <rect x="10" y="-48" width="17" height="68" fill="#7B61FF" rx="4"/>
                <rect x="10" y="8" width="44" height="14" fill="#7B61FF" rx="4"/>
              </g>
              {/* connector lines */}
              <g className={styles.p} style={{ animationDelay: '0.7s' }}>
                <line x1="-10" y1="-28" x2="10" y2="-28" stroke="#00FFB2" strokeWidth="2.5" strokeLinecap="round">
                  <animate attributeName="opacity" values="0.2;1;0.2" dur="1.8s" repeatCount="indefinite"/>
                </line>
                <line x1="-10" y1="-14" x2="10" y2="-14" stroke="#00FFB2" strokeWidth="2.5" strokeLinecap="round">
                  <animate attributeName="opacity" values="0.1;0.8;0.1" dur="2.3s" repeatCount="indefinite"/>
                </line>
                <line x1="-10" y1="0" x2="10" y2="0" stroke="#00FFB2" strokeWidth="2.5" strokeLinecap="round">
                  <animate attributeName="opacity" values="0.05;0.6;0.05" dur="2.9s" repeatCount="indefinite"/>
                </line>
              </g>
              {/* brackets */}
              <text x="-112" y="12" fontFamily="monospace" fontSize="34" fill="#FF2D78"
                opacity="0.35" textAnchor="middle" className={styles.p} style={{ animationDelay: '0.74s' }}>{'<'}</text>
              <text x="114" y="12" fontFamily="monospace" fontSize="34" fill="#7B61FF"
                opacity="0.35" textAnchor="middle" className={styles.p} style={{ animationDelay: '0.74s' }}>{'/>'}</text>
              {/* corner dots */}
              <g className={styles.p} style={{ animationDelay: '0.8s' }}>
                <circle cx="98" cy="-58" r="4" fill="#00FFB2" opacity="0.7"/>
                <circle cx="-98" cy="-58" r="3" fill="#FF2D78" opacity="0.5"/>
                <circle cx="100" cy="54" r="3.5" fill="#7B61FF" opacity="0.6"/>
                <circle cx="-100" cy="54" r="3" fill="#00FFB2" opacity="0.4"/>
              </g>
            </g>
          </svg>
        </div>
      )}

      {/* ── Phase 4 : name ── */}
      <div className={`${styles.nameBlock} ${step >= 4 ? styles.nameBlockIn : ''}`}>
        <p className={styles.nameLine}>
          {NAME.split('').map((ch, i) => (
            <span key={i} className={styles.nameChar}
              style={{ opacity: i < nameIdx ? 1 : 0, color: i < 5 ? '#E8F4FF' : i === 5 ? 'transparent' : '#FF2D78' }}>
              {ch === ' ' ? ' ' : ch}
            </span>
          ))}
          <span className={`${styles.caret} ${nameIdx >= NAME.length ? styles.caretBlink : ''}`}>|</span>
        </p>
        <div className={styles.rule} style={{ transform: `scaleX(${nameIdx / NAME.length})` }}/>
        <p className={styles.sub} style={{ opacity: nameIdx >= NAME.length ? 1 : 0 }}>
          FULL STACK ENGINEER JUNIOR
        </p>
      </div>

      {/* Progress bar */}
      <div className={`${styles.bar} ${step >= 1 ? styles.barRun : ''}`}/>
    </div>
  );
}
