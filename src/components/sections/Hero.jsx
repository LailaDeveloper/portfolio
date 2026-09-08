import { useParticleCanvas } from '../../hooks/useParticleCanvas';
import { useTypedText } from '../../hooks/useTypedText';
import styles from './Hero.module.css';

export default function Hero() {
  const canvasRef = useParticleCanvas();
  const typed = useTypedText();

  return (
    <>
      <canvas ref={canvasRef} className={styles.canvas} />
      <div className={styles.gridOverlay} />
      <section className={styles.hero} id="hero">
        <div className={styles.content}>
          <div className={styles.tag}><span className={styles.tagText}>Full Stack Software Engineer</span></div>
          <h1 className={styles.name}>
            <span className={styles.first}>Laila</span>
            <span className={`${styles.last} ${styles.glitch}`} data-text="Libourki">Libourki</span>
          </h1>
          <p className={styles.title}>
            <span style={{fontFamily:'var(--font-mono)'}}>→ </span>
            <span className={styles.typed}>{typed}</span>
            <span className={styles.cursor}>|</span>
          </p>
          <p className={styles.desc}>
            Ingénieure Full Stack Junior, diplômée d'un Master Bac+5. Motivée, curieuse et en progression rapide — je construis des applications web du backend au frontend avec rigueur et passion.
          </p>
          <div className={styles.ctas}>
            <a href="#contact" className={styles.btnPrimary}>Me contacter</a>
            <a href="#experience" className={styles.btnOutline}>Voir mon parcours</a>
          </div>
        </div>
        <div className={styles.logoWrap}>
          <img
            src={`${import.meta.env.BASE_URL}logo_laila.png`}
            alt="Logo Laila Libourki"
            className={styles.logoImg}
          />
        </div>
        <a href="#about" className={styles.scroll} aria-label="Défiler vers la section suivante">
          <svg className={styles.scrollArrow} width="18" height="28" viewBox="0 0 18 28" fill="none" aria-hidden="true">
            <path className={styles.chevron1} d="M2 2L9 9L16 2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            <path className={styles.chevron2} d="M2 12L9 19L16 12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </section>
    </>
  );
}
