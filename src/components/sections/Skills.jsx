import { skills } from '../../data/skills';
import SectionLabel from '../ui/SectionLabel';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import styles from './Skills.module.css';

function SkillCard({ icon, title, tags, delay }) {
  const ref = useScrollReveal();
  return (
    <div className={`${styles.card} reveal`} ref={ref} style={{ animationDelay: delay }}>
      <div className={styles.icon}>{icon}</div>
      <div className={styles.cardTitle}>{title}</div>
      <div className={styles.tags}>
        {tags.map(t => <span key={t} className={styles.tag}>{t}</span>)}
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className={styles.section}>
      <SectionLabel>02 — Compétences</SectionLabel>
      <h2 className={styles.title}>Mon <em>arsenal</em> tech</h2>
      <div className={styles.grid}>
        {skills.map((s, i) => (
          <SkillCard key={s.title} {...s} delay={`${i * 0.1}s`} />
        ))}
      </div>
    </section>
  );
}
