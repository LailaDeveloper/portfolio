import { educations, certifications } from '../../data/education';
import SectionLabel from '../ui/SectionLabel';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import styles from './Education.module.css';

// Accent color per degree level — blue for the highest level, violet for
// the one before it, echoing the same color language used for job type
// in the Experience timeline (full-time blue, internship violet).
const LEVEL_STYLES = {
  master: { color: '#2F8FFF', shadow: 'rgba(47,143,255,0.2)' },
  licence: { color: 'var(--accent2)', shadow: 'rgba(123,97,255,0.2)' },
};
// Same idea for the certification/publication pair, so the two parallel
// columns read as one coherent design rather than two different ones.
const CERT_STYLES = {
  certification: { color: 'var(--accent3)', shadow: 'rgba(0,255,178,0.2)' },
  publication: { color: 'var(--accent)', shadow: 'rgba(255,45,120,0.2)' },
};

// Prefix public-folder paths with Vite's base URL (/portfolio/ on GitHub Pages)
const BASE = import.meta.env.BASE_URL;
const resolveSrc = (src) => (src ? BASE + src.replace(/^\//, '') : null);

function EduCard({ level, degree, title, school, logo, year, delay }) {
  const [ref, visible] = useScrollReveal({ once: false });
  const typeStyle = LEVEL_STYLES[level] ?? LEVEL_STYLES.licence;
  return (
    <div
      className={`${styles.card} ${visible ? styles.visible : ''}`}
      ref={ref}
      style={{ '--delay': delay, '--type-color': typeStyle.color, '--type-shadow': typeStyle.shadow }}
    >
      <div className={styles.badge}>
        {logo ? <img src={resolveSrc(logo)} alt={school} className={styles.badgeLogo} /> : <span>🎓</span>}
      </div>
      <span className={styles.divider} aria-hidden="true" />
      <div className={styles.cardText}>
        <div className={styles.degree}>{degree}</div>
        <div className={styles.cardTitle}>{title}</div>
        <div className={styles.cardMeta}>{school}</div>
        <div className={styles.cardDate}>{year}</div>
      </div>
    </div>
  );
}

function CertCard({ type, icon, name, source, delay }) {
  const [ref, visible] = useScrollReveal({ once: false });
  const typeStyle = CERT_STYLES[type] ?? CERT_STYLES.certification;
  return (
    <div
      className={`${styles.card} ${visible ? styles.visible : ''}`}
      ref={ref}
      style={{ '--delay': delay, '--type-color': typeStyle.color, '--type-shadow': typeStyle.shadow }}
    >
      <div className={styles.badge}><span>{icon}</span></div>
      <span className={styles.divider} aria-hidden="true" />
      <div className={styles.cardText}>
        <div className={styles.cardTitle}>{name}</div>
        <div className={styles.cardMeta}>{source}</div>
      </div>
    </div>
  );
}

// Small holographic butterfly, purely decorative — same two-wing markup
// used for the Experience/Skills butterflies, so it reads as the same
// creature across the site rather than a one-off drawing.
function Butterfly({ size = 26, color = 'var(--accent2)', style, delay = '0s' }) {
  return (
    <svg
      viewBox="0 0 24 20"
      width={size}
      height={(size * 20) / 24}
      className={styles.butterfly}
      style={{ color, animationDelay: delay, ...style }}
      aria-hidden="true"
    >
      <g className={styles.wingLeft}><path d="M12 10 C 7 1, 0 1, 0.5 7 C 1 13, 7 14, 12 10 Z" /></g>
      <g className={styles.wingRight}><path d="M12 10 C 17 1, 24 1, 23.5 7 C 23 13, 17 14, 12 10 Z" /></g>
      <line x1="12" y1="7" x2="12" y2="14" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
    </svg>
  );
}

export default function Education() {
  return (
    <section id="education" className={styles.section}>
      <SectionLabel>04 — Formation</SectionLabel>
      <h2 className={styles.title}>Mon <em>académie</em></h2>

      <div className={styles.groups}>
        <div className={styles.group}>
          <SectionLabel style={{ marginBottom: '1.5rem' }}>Diplômes</SectionLabel>
          <div className={styles.stack}>
            <span className={styles.stackLine} aria-hidden="true" />
            {educations.map((e, i) => <EduCard key={e.title} {...e} delay={`${i * 0.15}s`} />)}
          </div>
        </div>

        <div className={styles.group}>
          <SectionLabel style={{ marginBottom: '1.5rem' }}>Certifications &amp; Publications</SectionLabel>
          <div className={styles.stack}>
            <span className={styles.stackLine} aria-hidden="true" />
            {certifications.map((c, i) => <CertCard key={c.name} {...c} delay={`${i * 0.15}s`} />)}
          </div>

          {/* Right under the last card of this column, not the section's
              own bottom edge — so it stays close regardless of how much
              taller the other column is. */}
          <div className={styles.quoteCard}>
            <span className={styles.quoteMark} aria-hidden="true">&ldquo;</span>
            <p className={styles.quoteText}>Chaque formation est une nouvelle aile pour aller plus loin.</p>
          </div>
        </div>
      </div>

      <div className={styles.butterflies} aria-hidden="true">
        <Butterfly size={26} color="var(--accent2)" style={{ top: '4%', left: '92%' }} delay="0.3s" />
        <Butterfly size={20} color="var(--accent3)" style={{ top: '46%', left: '49%' }} delay="1.1s" />
        <Butterfly size={22} color="var(--accent)" style={{ top: '92%', left: '6%' }} delay="0.7s" />
      </div>
    </section>
  );
}
