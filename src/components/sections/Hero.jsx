import { useParticleCanvas } from '../../hooks/useParticleCanvas';
import { useTypedText } from '../../hooks/useTypedText';
import HeroLogoSVG from '../ui/HeroLogoSVG';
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
          <div className={styles.tag}>Full Stack Software Engineer</div>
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
          <HeroLogoSVG />
        </div>
        <div className={styles.scroll}>
          <div className={styles.scrollLine} />
          Scroll
        </div>
      </section>
    </>
  );
}
