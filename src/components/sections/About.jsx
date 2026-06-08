import SectionLabel from '../ui/SectionLabel';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import styles from './About.module.css';

export default function About() {
  const ref = useScrollReveal();
  return (
    <section id="about" className={styles.section}>
      <SectionLabel>01 — À propos</SectionLabel>
      <h2 className={styles.title}>Qui <em>suis-je</em> ?</h2>
      <div className={`${styles.grid} reveal`} ref={ref}>
        <div className={styles.photoCol}>
          <div className={styles.photoWrapper}>
            <img src={`${import.meta.env.BASE_URL}photo.jpg`} alt="Laila Libourki" className={styles.photo} />
            <div className={styles.photoBorder} />
            <div className={styles.photoAccent}>
              <div className={styles.num}>Junior</div>
              <div className={styles.accentLabel}>Full Stack<br/>Engineer</div>
            </div>
          </div>
        </div>
        <div className={styles.textCol}>
          <p>Je suis <strong style={{color:'var(--text)'}}>Laila Libourki</strong>, Ingénieure Full Stack Junior basée à Casablanca, Maroc. Diplômée d'un Master Scientifique et Technique en Réseaux et Systèmes Informatiques.</p>
          <p>Passionnée par la conception d'applications web, je travaille avec l'écosystème Java / Spring Boot côté backend et React / Angular côté frontend. Je m'intéresse également aux enjeux de sécurité, de CI/CD et d'orchestration de conteneurs.</p>
          <p>J'ai contribué à des projets concrets : plateformes B2B/B2C, systèmes ITSM, affichage dynamique et gestion qualité — des expériences enrichissantes qui accélèrent ma montée en compétences.</p>
          <div className={styles.langs}>
            <span className={styles.langTag}>🇲🇦 Arabe — Natif</span>
            <span className={styles.langTag}>🇫🇷 Français — Courant</span>
            <span className={styles.langTag}>🇬🇧 Anglais — Intermédiaire</span>
          </div>
        </div>
      </div>
    </section>
  );
}
