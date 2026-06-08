import { useEffect, useState } from 'react';
import styles from './SplashScreen.module.css';

const NAME = 'LAILA LIBOURKI';

export default function SplashScreen({ onDone }) {
  const [phase, setPhase] = useState(0);
  const [nameChars, setNameChars] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    // phase 0 → 1 : parts appear scattered
    const t1 = setTimeout(() => setPhase(1), 300);
    // phase 1 → 2 : parts assemble into logo
    const t2 = setTimeout(() => setPhase(2), 1200);
    // phase 2 → type name
    const t3 = setTimeout(() => setPhase(3), 2200);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, []);

  // Type name letter by letter once phase 3 starts
  useEffect(() => {
    if (phase !== 3) return;
    if (nameChars >= NAME.length) return;
    const t = setTimeout(() => setNameChars(n => n + 1), 80);
    return () => clearTimeout(t);
  }, [phase, nameChars]);

  // Exit once name is fully typed
  useEffect(() => {
    if (nameChars < NAME.length) return;
    const t1 = setTimeout(() => setExiting(true), 900);
    const t2 = setTimeout(() => onDone(), 1700);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [nameChars, onDone]);

  const assembled = phase >= 2;

  return (
    <div className={`${styles.splash} ${exiting ? styles.exit : ''}`}>
      <div className={styles.scene}>

        {/* ── SVG logo assembly ── */}
        <svg
          viewBox="0 0 500 500"
          xmlns="http://www.w3.org/2000/svg"
          className={styles.svg}
        >
          {/* Outer dashed orbit — flies in from far */}
          <g transform="translate(250,250)">
            <circle
              cx="0" cy="0" r="190"
              fill="none" stroke="#FF2D78" strokeWidth="1"
              strokeDasharray="6 12" strokeOpacity="0.3"
              className={`${styles.ring1} ${assembled ? styles.ringIn : ''}`}
            />

            {/* Main orbit ring */}
            <circle
              cx="0" cy="0" r="160"
              fill="none" stroke="#FF2D78" strokeWidth="1.5" strokeOpacity="0.5"
              className={`${styles.ring2} ${assembled ? styles.ringIn : ''}`}
            />
            <circle
              cx="0" cy="0" r="160"
              fill="none" stroke="#FF2D78" strokeWidth="1.5"
              strokeDasharray="5 12" strokeOpacity="0.6"
              className={`${styles.ring2} ${assembled ? styles.ringIn : ''}`}
            >
              {assembled && (
                <animateTransform attributeName="transform" type="rotate"
                  from="0" to="360" dur="18s" repeatCount="indefinite"/>
              )}
            </circle>

            {/* Second orbit */}
            <circle
              cx="0" cy="0" r="125"
              fill="none" stroke="#7B61FF" strokeWidth="1"
              strokeDasharray="3 16" strokeOpacity="0.5"
              className={`${styles.ring3} ${assembled ? styles.ringIn : ''}`}
            >
              {assembled && (
                <animateTransform attributeName="transform" type="rotate"
                  from="360" to="0" dur="12s" repeatCount="indefinite"/>
              )}
            </circle>

            {/* Orbit dots group 1 — arrive from outside */}
            <g className={`${styles.dots1} ${assembled ? styles.dotsIn : ''}`}>
              {assembled && (
                <animateTransform attributeName="transform" type="rotate"
                  from="0" to="360" dur="18s" repeatCount="indefinite"/>
              )}
              <circle cx="160" cy="0" r="7" fill="#FF2D78" opacity="1"/>
              <circle cx="-160" cy="0" r="5" fill="#FF2D78" opacity="0.6"/>
              <circle cx="0" cy="160" r="6" fill="#7B61FF" opacity="0.8"/>
              <circle cx="0" cy="-160" r="4" fill="#7B61FF" opacity="0.5"/>
            </g>

            {/* Orbit dots group 2 */}
            <g className={`${styles.dots2} ${assembled ? styles.dotsIn : ''}`}>
              {assembled && (
                <animateTransform attributeName="transform" type="rotate"
                  from="45" to="405" dur="12s" repeatCount="indefinite"/>
              )}
              <circle cx="125" cy="0" r="5" fill="#00FFB2" opacity="0.9"/>
              <circle cx="-125" cy="0" r="4" fill="#7B61FF" opacity="0.6"/>
            </g>

            {/* Hexagon outer — scales from 0 */}
            <polygon
              points="0,-100 87,-50 87,50 0,100 -87,50 -87,-50"
              fill="#0C1520" stroke="#FF2D78" strokeWidth="1.5" strokeOpacity="0.7"
              className={`${styles.hex} ${assembled ? styles.hexIn : ''}`}
            />
            {/* Hexagon inner */}
            <polygon
              points="0,-76 66,-38 66,38 0,76 -66,38 -66,-38"
              fill="none" stroke="#7B61FF" strokeWidth="1" strokeOpacity="0.4"
              className={`${styles.hex} ${assembled ? styles.hexIn : ''}`}
            />

            {/* Left L — slides in from left */}
            <g className={`${styles.leftL} ${assembled ? styles.leftLIn : ''}`}>
              <rect x="-58" y="-48" width="17" height="68" fill="#FF2D78" rx="4"/>
              <rect x="-58" y="8" width="44" height="14" fill="#FF2D78" rx="4"/>
            </g>

            {/* Right L — slides in from right */}
            <g className={`${styles.rightL} ${assembled ? styles.rightLIn : ''}`}>
              <rect x="10" y="-48" width="17" height="68" fill="#7B61FF" rx="4"/>
              <rect x="10" y="8" width="44" height="14" fill="#7B61FF" rx="4"/>
            </g>

            {/* Connector lines — fade in last */}
            <g className={`${styles.lines} ${assembled ? styles.linesIn : ''}`}>
              <line x1="-10" y1="-28" x2="10" y2="-28" stroke="#00FFB2" strokeWidth="2.5" strokeLinecap="round">
                {assembled && <animate attributeName="opacity" values="0.2;1;0.2" dur="1.8s" repeatCount="indefinite"/>}
              </line>
              <line x1="-10" y1="-14" x2="10" y2="-14" stroke="#00FFB2" strokeWidth="2.5" strokeLinecap="round">
                {assembled && <animate attributeName="opacity" values="0.1;0.8;0.1" dur="2.3s" repeatCount="indefinite"/>}
              </line>
              <line x1="-10" y1="0" x2="10" y2="0" stroke="#00FFB2" strokeWidth="2.5" strokeLinecap="round">
                {assembled && <animate attributeName="opacity" values="0.05;0.6;0.05" dur="2.9s" repeatCount="indefinite"/>}
              </line>
            </g>

            {/* Brackets */}
            <text
              x="-112" y="12" fontFamily="monospace" fontSize="34"
              fill="#FF2D78" opacity="0.35" textAnchor="middle"
              className={`${styles.bracket} ${assembled ? styles.bracketIn : ''}`}
            >{'<'}</text>
            <text
              x="114" y="12" fontFamily="monospace" fontSize="34"
              fill="#7B61FF" opacity="0.35" textAnchor="middle"
              className={`${styles.bracket} ${assembled ? styles.bracketIn : ''}`}
            >{'/>'}</text>

            {/* Corner dots */}
            <g className={`${styles.cornerDots} ${assembled ? styles.cornerDotsIn : ''}`}>
              <circle cx="98" cy="-58" r="4" fill="#00FFB2" opacity="0.7"/>
              <circle cx="-98" cy="-58" r="3" fill="#FF2D78" opacity="0.5"/>
              <circle cx="100" cy="54" r="3.5" fill="#7B61FF" opacity="0.6"/>
              <circle cx="-100" cy="54" r="3" fill="#00FFB2" opacity="0.4"/>
            </g>
          </g>
        </svg>

        {/* ── Typed name ── */}
        <div className={`${styles.nameWrap} ${phase >= 3 ? styles.nameVisible : ''}`}>
          <div className={styles.nameLine}>
            {NAME.split('').map((ch, i) => (
              <span
                key={i}
                className={styles.nameChar}
                style={{ opacity: i < nameChars ? 1 : 0, transitionDelay: `${i * 0.04}s` }}
              >{ch === ' ' ? ' ' : ch}</span>
            ))}
            <span className={`${styles.nameCursor} ${nameChars >= NAME.length ? styles.nameCursorBlink : ''}`}>|</span>
          </div>
          <div className={styles.divider} style={{ transform: `scaleX(${nameChars / NAME.length})` }}/>
          <div className={styles.subtitle} style={{ opacity: nameChars >= NAME.length ? 1 : 0 }}>
            FULL STACK ENGINEER JUNIOR
          </div>
        </div>

      </div>
    </div>
  );
}
