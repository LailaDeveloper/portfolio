import { skills } from '../../data/skills';
import SectionLabel from '../ui/SectionLabel';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import styles from './Skills.module.css';

const palette = ['accent', 'accent2', 'accent3'];

function SkillCard({ icon, title, tags, delay, colorVar, side }) {
  const [ref, visible] = useScrollReveal({ once: false });
  return (
    <div
      className={`${styles.card} ${styles[side]} ${visible ? styles.visible : ''}`}
      ref={ref}
      style={{ '--delay': delay, '--card-color': `var(--${colorVar})` }}
    >
      <div className={styles.hex}><span>{icon}</span></div>
      <div className={styles.content}>
        <h3 className={styles.cardTitle}>{title}</h3>
        <ul className={styles.list}>
          {tags.map(t => <li key={t}>{t}</li>)}
        </ul>
        <span className={styles.trace} aria-hidden="true">
          <svg viewBox="0 0 24 20" className={styles.traceButterfly}>
            <g className={styles.wingLeft}>
              <path d="M12 10 C 7 1, 0 1, 0.5 7 C 1 13, 7 14, 12 10 Z" />
            </g>
            <g className={styles.wingRight}>
              <path d="M12 10 C 17 1, 24 1, 23.5 7 C 23 13, 17 14, 12 10 Z" />
            </g>
            <line x1="12" y1="7" x2="12" y2="14" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
          </svg>
        </span>
      </div>
    </div>
  );
}

export default function Skills() {
  const left = [];
  const right = [];
  skills.forEach((s, i) => {
    // Delay from the global index (not the per-column one) so the wave
    // reads top-to-bottom across both columns instead of resetting on
    // each side.
    const entry = { ...s, colorVar: palette[i % palette.length], delay: `${i * 0.14}s` };
    (i % 2 === 0 ? left : right).push(entry);
  });

  return (
    <section id="skills" className={styles.section}>
      <SectionLabel>02 — Compétences</SectionLabel>
      <h2 className={styles.title}>Mon <em>arsenal</em> tech</h2>
      <p className={styles.subtitle}>
        Les technologies et outils que j'utilise pour concevoir, déployer et optimiser des applications modernes.
      </p>
      <div className={styles.constellation}>
        <div className={styles.column}>
          {left.map((s) => (
            <SkillCard key={s.title} {...s} side="left" />
          ))}
        </div>
        <div className={styles.spine} aria-hidden="true" />
        <div className={styles.column}>
          {right.map((s) => (
            <SkillCard key={s.title} {...s} side="right" />
          ))}
        </div>
      </div>
    </section>
  );
}
