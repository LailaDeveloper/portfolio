import { useState } from 'react';
import { experiences } from '../../data/experience';
import SectionLabel from '../ui/SectionLabel';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import styles from './Experience.module.css';

function ExpCard({ exp }) {
  const [open, setOpen] = useState(exp.defaultOpen);
  const ref = useScrollReveal();

  const typeClass = exp.type === 'full' ? styles.typeFull
    : exp.type === 'first' ? styles.typeFirst
    : styles.typeIntern;

  return (
    <div className={`${styles.card} ${open ? styles.active : ''} reveal`} ref={ref}>
      <div className={styles.header} onClick={() => setOpen(o => !o)}>
        <div className={styles.left}>
          <div className={styles.badge}>{exp.badge}</div>
          <div>
            <div className={styles.role}>{exp.role}</div>
            <div className={styles.company}>{exp.company}</div>
          </div>
        </div>
        <div className={styles.right}>
          <div className={styles.period}>{exp.period}</div>
          <div className={`${styles.type} ${typeClass}`}>{exp.typeLabel}</div>
        </div>
        <span className={`${styles.arrow} ${open ? styles.arrowOpen : ''}`}>›</span>
      </div>
      <div className={styles.body}>
        <div className={styles.bodyInner}>
          <div className={styles.projectsGrid}>
            {exp.projects.map(p => (
              <div key={p.name} className={styles.project}>
                <div className={styles.projectName}>{p.name}</div>
                <div className={styles.projectDesc}>{p.desc}</div>
                <div className={styles.projectTech}>
                  {p.tech.map(t => <span key={t} className={styles.pill}>{t}</span>)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Experience() {
  return (
    <section id="experience" className={styles.section}>
      <SectionLabel>03 — Expérience</SectionLabel>
      <h2 className={styles.title}>Mon <em>parcours</em></h2>
      <div className={styles.cards}>
        {experiences.map(exp => <ExpCard key={exp.id} exp={exp} />)}
      </div>
    </section>
  );
}
