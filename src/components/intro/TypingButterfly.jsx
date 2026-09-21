import styles from './TypingButterfly.module.css';

/**
 * The little cursor that "types" on the intro keyboard — a small flapping
 * butterfly positioned via a transform driven by the parent (which measures
 * key positions on the DOM). `pressed` plays a quick peck + glow + particle
 * burst; `settled` slows the flap to a calm rest once it reaches its final
 * spot beside the name.
 */
export default function TypingButterfly({ x = 0, y = 0, pressed = false, settled = false, hidden = false }) {
  return (
    <div
      className={`${styles.cursor} ${pressed ? styles.pressed : ''} ${settled ? styles.settled : ''} ${hidden ? styles.hidden : ''}`}
      style={{ transform: `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)` }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 28 22" className={styles.svg}>
        <g className={styles.wingLeft}>
          <path d="M14 12 C 8 1, 0 1, 0.5 8 C 1 15, 8 16, 14 12 Z" />
        </g>
        <g className={styles.wingRight}>
          <path d="M14 12 C 20 1, 28 1, 27.5 8 C 27 15, 20 16, 14 12 Z" />
        </g>
        <line x1="14" y1="8" x2="14" y2="17" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      </svg>
      <span className={styles.ring} />
      <span className={styles.particles}>
        <span style={{ '--dx': '-11px', '--dy': '-13px' }} />
        <span style={{ '--dx': '10px', '--dy': '-15px' }} />
        <span style={{ '--dx': '0px', '--dy': '-17px' }} />
      </span>
    </div>
  );
}
