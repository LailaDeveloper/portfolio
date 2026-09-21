import styles from './Keyboard.module.css';

// A real (if simplified) QWERTY layout, staggered like an actual keyboard —
// only the letters used by "LAILA LIBOURKI" ever light up, but showing the
// full alphabet reads as an actual keyboard rather than a picked shortlist.
const ROWS = [
  ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
  ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
  ['Z', 'X', 'C', 'V', 'B', 'N', 'M'],
];

export default function Keyboard({ visible, activeKey, butterflyActive, registerKey }) {
  return (
    <div className={`${styles.board} ${visible ? styles.visible : ''}`}>
      {ROWS.map((row, i) => (
        <div key={i} className={styles.row}>
          {row.map((letter) => (
            <div
              key={letter}
              ref={(node) => registerKey(letter, node)}
              className={`${styles.key} ${activeKey === letter ? styles.keyActive : ''}`}
            >
              {letter}
            </div>
          ))}
        </div>
      ))}
      <div className={styles.row}>
        <div
          ref={(node) => registerKey(' ', node)}
          className={`${styles.key} ${styles.space} ${activeKey === ' ' ? styles.keyActive : ''}`}
        />
        <div
          ref={(node) => registerKey('butterfly', node)}
          className={`${styles.key} ${styles.butterflyKey} ${butterflyActive ? styles.keyActive : ''}`}
        >
          <svg viewBox="0 0 24 20" width="18" height="15" aria-hidden="true">
            <path d="M12 10 C 7 1, 0 1, 0.5 7 C 1 13, 7 14, 12 10 Z" fill="currentColor" opacity="0.9" />
            <path d="M12 10 C 17 1, 24 1, 23.5 7 C 23 13, 17 14, 12 10 Z" fill="currentColor" opacity="0.9" />
          </svg>
        </div>
      </div>
    </div>
  );
}
