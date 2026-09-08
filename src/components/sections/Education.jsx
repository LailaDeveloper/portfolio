import { educations, certifications } from '../../data/education';
import SectionLabel from '../ui/SectionLabel';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import styles from './Education.module.css';

function EduCard({ degree, title, school, year, delay }) {
  const [ref, visible] = useScrollReveal();
  return (
    <div className={`${styles.eduCard} reveal ${visible ? 'visible' : ''}`} ref={ref} style={{ animationDelay: delay }}>
      <div className={styles.degree}>{degree}</div>
      <div className={styles.eduTitle}>{title}</div>
      <div className={styles.school}>{school}</div>
      <div className={styles.year}>{year}</div>
    </div>
  );
}

function CertCard({ icon, name, source, delay }) {
  const [ref, visible] = useScrollReveal();
  return (
    <div className={`${styles.certCard} reveal ${visible ? 'visible' : ''}`} ref={ref} style={{ animationDelay: delay }}>
      <div className={styles.certIcon}>{icon}</div>
      <div>
        <div className={styles.certName}>{name}</div>
        <div className={styles.certSource}>{source}</div>
      </div>
    </div>
  );
}

export default function Education() {
  return (
    <section id="education" className={styles.section}>
      <SectionLabel>04 — Formation</SectionLabel>
      <h2 className={styles.title}>Mon <em>académie</em></h2>
      <div className={styles.eduGrid}>
        {educations.map((e, i) => <EduCard key={e.title} {...e} delay={`${i * 0.15}s`} />)}
      </div>
      <div className={styles.certSection}>
        <SectionLabel style={{ marginBottom: '2rem' }}>Certifications &amp; Publications</SectionLabel>
        <div className={styles.certGrid}>
          {certifications.map((c, i) => <CertCard key={c.name} {...c} delay={`${i * 0.15}s`} />)}
        </div>
      </div>
    </section>
  );
}
