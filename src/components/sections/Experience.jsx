import { useState, useEffect } from 'react';
import { experiences } from '../../data/experience';
import SectionLabel from '../ui/SectionLabel';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import styles from './Experience.module.css';

// Accent color per experience type — echoes the color-coded categories
// used throughout the rest of the site (Skills' hex icons, etc.)
const TYPE_STYLES = {
  full: { color: 'var(--accent3)', shadow: 'rgba(0,255,178,0.18)' },
  intern: { color: 'var(--accent2)', shadow: 'rgba(123,97,255,0.18)' },
  first: { color: '#f59e0b', shadow: 'rgba(245,158,11,0.18)' },
};

// Gradient theme per project slot (cycles if more than 5 projects)
const THEMES = [
  { bg: 'linear-gradient(145deg,#0a0f1a 0%,#1a1035 100%)', scanColor: 'rgba(123,97,255,0.8)' },
  { bg: 'linear-gradient(145deg,#0a1a15 0%,#0d2820 100%)', scanColor: 'rgba(0,255,178,0.7)' },
  { bg: 'linear-gradient(145deg,#1a0a0e 0%,#2a0f18 100%)', scanColor: 'rgba(255,45,120,0.8)' },
  { bg: 'linear-gradient(145deg,#050f1a 0%,#0a1f32 100%)', scanColor: 'rgba(0,160,255,0.7)' },
  { bg: 'linear-gradient(145deg,#121208 0%,#1e1e08 100%)', scanColor: 'rgba(240,190,30,0.7)' },
];

/* ── Image / Placeholder panel ── */
function ImgPanel({ project, index }) {
  const [active, setActive] = useState(0);

  // Normalise to [{label,src}] or null
  const list = project.images
    ? project.images
    : project.image
    ? [{ label: project.name, src: project.image }]
    : null;

  const theme = THEMES[index % THEMES.length];

  // Prefix public-folder paths with Vite's base URL (/portfolio/ on GitHub Pages)
  const base = import.meta.env.BASE_URL;
  const resolveSrc = (src) => (src ? base + src.replace(/^\//, '') : null);

  const switchTab = (i, e) => {
    e.stopPropagation();
    setActive(i);
  };

  const rawSrc = list?.[active]?.src ?? list?.[active];
  const currentSrc = resolveSrc(rawSrc);

  return (
    <div className={styles.imgWrap}>
      {currentSrc ? (
        /* Real screenshot — key forces re-mount + fade-in anim on tab change */
        <img
          key={`${index}-${active}`}
          src={currentSrc}
          alt={list[active]?.label ?? project.name}
          className={styles.img}
        />
      ) : (
        /* Animated placeholder when screenshot not yet added */
        <div
          className={styles.placeholder}
          style={{ background: theme.bg, '--scan-color': theme.scanColor }}
        >
          <div className={styles.phGrid} />
          <div className={styles.phScan} />
          <div className={styles.phContent}>
            <span className={styles.phTech}>{project.tech[0]}</span>
            <span className={styles.phLabel}>{project.name}</span>
          </div>
          <div className={styles.phCornerTL} />
          <div className={styles.phCornerBR} />
        </div>
      )}

      {/* Gradient overlay */}
      <div className={styles.imgOverlay} />

      {/* Index badge */}
      <span className={styles.imgNum}>0{index + 1}</span>

      {/* Tab switcher for multi-image projects */}
      {list && list.length > 1 && (
        <div className={styles.tabs}>
          {list.map((img, i) => (
            <button
              key={i}
              className={`${styles.tab} ${i === active ? styles.tabActive : ''}`}
              onClick={(e) => switchTab(i, e)}
            >
              {img.label ?? `0${i + 1}`}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/* ── Single project card ── */
function ProjectCard({ project, index, open }) {
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    let t;
    if (open) {
      t = setTimeout(() => setRevealed(true), 80 + index * 85);
    } else {
      t = setTimeout(() => setRevealed(false), 680);
    }
    return () => clearTimeout(t);
  }, [open, index]);

  return (
    <div className={`${styles.pCard} ${revealed ? styles.pCardIn : ''}`}>
      <ImgPanel project={project} index={index} />

      <div className={styles.pInfo}>
        <div className={styles.pName}>{project.name}</div>
        <p className={styles.pDesc}>{project.desc}</p>
        <div className={styles.pills}>
          {project.tech.map((t) => (
            <span key={t} className={styles.pill}>{t}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── Experience accordion card ── */
function ExpCard({ exp }) {
  const [open, setOpen] = useState(exp.defaultOpen);
  const [ref, visible] = useScrollReveal();

  const typeClass =
    exp.type === 'full' ? styles.typeFull :
    exp.type === 'first' ? styles.typeFirst :
    styles.typeIntern;
  const typeStyle = TYPE_STYLES[exp.type] ?? TYPE_STYLES.intern;
  const projectCount = exp.projects.length;

  return (
    <div
      className={`${styles.card} ${open ? styles.active : ''} reveal ${visible ? 'visible' : ''}`}
      ref={ref}
      style={{ '--type-color': typeStyle.color, '--type-shadow': typeStyle.shadow }}
    >
      <div className={styles.header} onClick={() => setOpen((o) => !o)}>
        <div className={styles.left}>
          <div className={styles.badge}><span>{exp.badge}</span></div>
          <div>
            <div className={styles.role}>{exp.role}</div>
            <div className={styles.company}>{exp.company}</div>
          </div>
        </div>
        <div className={styles.right}>
          <div className={styles.period}>{exp.period}</div>
          <div className={styles.metaRow}>
            <span className={styles.projCount}>{projectCount} projet{projectCount > 1 ? 's' : ''}</span>
            <div className={`${styles.type} ${typeClass}`}>{exp.typeLabel}</div>
          </div>
        </div>
        <span className={`${styles.arrow} ${open ? styles.arrowOpen : ''}`}>›</span>
      </div>

      <div className={styles.body}>
        <div className={styles.bodyInner}>
          <div className={styles.grid}>
            {exp.projects.map((p, i) => (
              <ProjectCard
                key={p.name}
                project={p}
                index={i}
                open={open}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Experience() {
  return (
    <section id="experience" className={`${styles.section} section-light`}>
      <SectionLabel>03 — Expérience</SectionLabel>
      <h2 className={styles.title}>Mon <em>parcours</em></h2>
      <div className={styles.cards}>
        {experiences.map((exp) => (
          <ExpCard key={exp.id} exp={exp} />
        ))}
      </div>
    </section>
  );
}
