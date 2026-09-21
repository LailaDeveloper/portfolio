import { useState, useRef, useLayoutEffect } from 'react';
import { experiences } from '../../data/experience';
import SectionLabel from '../ui/SectionLabel';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import styles from './Experience.module.css';

// Accent color per experience type — rose/magenta, violet, bleu, echoing
// the color-coded categories used throughout the rest of the site.
const TYPE_STYLES = {
  full: { color: '#2F8FFF', shadow: 'rgba(47,143,255,0.2)' },
  intern: { color: 'var(--accent2)', shadow: 'rgba(123,97,255,0.2)' },
  first: { color: 'var(--accent)', shadow: 'rgba(255,45,120,0.2)' },
};
// Per-experience overrides (border + butterfly color) for entries that
// should stand out from their type's default color.
const COLOR_OVERRIDES = {
  sofac: { color: 'rgba(240,190,30,0.7)', shadow: 'rgba(240,190,30,0.18)' },
  endosmart: { color: 'rgba(0,255,178,0.7)', shadow: 'rgba(0,255,178,0.18)' },
};
const getTypeStyle = (exp) => COLOR_OVERRIDES[exp.id] ?? TYPE_STYLES[exp.type] ?? TYPE_STYLES.intern;

// Gradient theme per project slot (cycles if more than 5 projects)
const THEMES = [
  { bg: 'linear-gradient(145deg,#0a0f1a 0%,#1a1035 100%)', scanColor: 'rgba(123,97,255,0.8)' },
  { bg: 'linear-gradient(145deg,#0a1a15 0%,#0d2820 100%)', scanColor: 'rgba(0,255,178,0.7)' },
  { bg: 'linear-gradient(145deg,#1a0a0e 0%,#2a0f18 100%)', scanColor: 'rgba(255,45,120,0.8)' },
  { bg: 'linear-gradient(145deg,#050f1a 0%,#0a1f32 100%)', scanColor: 'rgba(0,160,255,0.7)' },
  { bg: 'linear-gradient(145deg,#121208 0%,#1e1e08 100%)', scanColor: 'rgba(240,190,30,0.7)' },
];

// Prefix public-folder paths with Vite's base URL (/portfolio/ on GitHub Pages)
const BASE = import.meta.env.BASE_URL;
const resolveSrc = (src) => (src ? BASE + src.replace(/^\//, '') : null);

// "Company · City, Country" → ["Company", "City, Country"] — pure display
// split, the underlying data/text stays untouched.
const splitCompany = (company) => {
  const i = company.indexOf(' · ');
  return i === -1 ? [company, ''] : [company.slice(0, i), company.slice(i + 3)];
};

/* ── Large hero image for the active project (own sub-image tabs when a
   project has several screenshots) ── */
function HeroImage({ project, themeIndex, activeIndex, total }) {
  const [activeSub, setActiveSub] = useState(0);

  const list = project.images
    ? project.images
    : project.image
    ? [{ label: project.name, src: project.image }]
    : null;

  const theme = THEMES[themeIndex % THEMES.length];
  const rawSrc = list?.[activeSub]?.src ?? list?.[activeSub];
  const currentSrc = resolveSrc(rawSrc);

  return (
    <div className={styles.hero}>
      {currentSrc ? (
        <img
          key={`${project.name}-${activeSub}`}
          src={currentSrc}
          alt={list[activeSub]?.label ?? project.name}
          className={styles.heroImg}
        />
      ) : (
        <div className={styles.placeholder} style={{ background: theme.bg, '--scan-color': theme.scanColor }}>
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

      <div className={styles.heroOverlay} />
      {total > 1 && (
        <span className={styles.heroNum}>
          {String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>
      )}

      {list && list.length > 1 && (
        <div className={styles.subTabs}>
          {list.map((img, i) => (
            <button
              key={i}
              type="button"
              className={`${styles.subTab} ${i === activeSub ? styles.subTabActive : ''}`}
              onClick={(e) => { e.stopPropagation(); setActiveSub(i); }}
            >
              {img.label ?? `0${i + 1}`}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/* ── Small rail thumbnail representing one project ── */
function ProjectThumb({ project, themeIndex }) {
  const rawSrc = project.images ? project.images[0]?.src : project.image;
  const src = resolveSrc(rawSrc);
  const theme = THEMES[themeIndex % THEMES.length];

  return src ? (
    <img src={src} alt="" className={styles.thumbImg} />
  ) : (
    <div className={styles.thumbPlaceholder} style={{ background: theme.bg }}>
      <span>{project.tech[0]}</span>
    </div>
  );
}

/* ── Right column: gallery covering every project of the experience ── */
function ProjectGallery({ projects }) {
  const [active, setActive] = useState(0);
  const project = projects[Math.min(active, projects.length - 1)];
  const railRef = useRef(null);
  const [overflowing, setOverflowing] = useState(false);

  useLayoutEffect(() => {
    const el = railRef.current;
    if (!el) return;
    const checkOverflow = () => setOverflowing(el.scrollWidth > el.clientWidth + 1);
    checkOverflow();
    const observer = new ResizeObserver(checkOverflow);
    observer.observe(el);
    return () => observer.disconnect();
  }, [projects]);

  const scrollRail = (dir) => {
    railRef.current?.scrollBy({ left: dir * 160, behavior: 'smooth' });
  };

  return (
    <div className={styles.gallery}>
      <HeroImage key={project.name} project={project} themeIndex={active} activeIndex={active} total={projects.length} />

      <div className={styles.galleryCaption}>
        <div className={styles.galleryName}>{project.name}</div>
        <p className={styles.galleryDesc}>{project.desc}</p>
      </div>

      {projects.length > 1 && (
        <div className={styles.thumbRailWrap}>
          {overflowing && (
            <button
              type="button"
              className={styles.railArrow}
              onClick={() => scrollRail(-1)}
              aria-label="Projets précédents"
            >
              ‹
            </button>
          )}

          <div className={styles.thumbRail} ref={railRef}>
            {projects.map((p, i) => (
              <button
                key={p.name}
                type="button"
                className={`${styles.thumb} ${i === active ? styles.thumbActive : ''}`}
                onClick={() => setActive(i)}
              >
                <ProjectThumb project={p} themeIndex={i} />
                <span className={styles.thumbLabel}>{p.name}</span>
              </button>
            ))}
          </div>

          {overflowing && (
            <button
              type="button"
              className={styles.railArrow}
              onClick={() => scrollRail(1)}
              aria-label="Projets suivants"
            >
              ›
            </button>
          )}
        </div>
      )}
    </div>
  );
}

/* ── Left column: missions/contexte + technologies, derived from the
   existing project descriptions/tech — no new or changed text. ── */
function MissionsPanel({ exp }) {
  const tech = [...new Set(exp.projects.flatMap((p) => p.tech))];

  return (
    <div className={styles.missions}>
      <div className={styles.missionsBlock}>
        <span className={styles.missionsLabel}>Contexte &amp; missions</span>
        <ul className={styles.missionsList}>
          {exp.projects.map((p) => (
            <li key={p.name}>{p.desc}</li>
          ))}
        </ul>
      </div>
      <div className={styles.missionsBlock}>
        <span className={styles.missionsLabel}>Technologies</span>
        <div className={styles.techTags}>
          {tech.map((t) => (
            <span key={t} className={styles.techTag}>{t}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── Experience accordion card ── */
function ExpCard({ exp, delay }) {
  const [open, setOpen] = useState(exp.defaultOpen);
  const [ref, visible] = useScrollReveal({ once: false });

  const typeClass =
    exp.type === 'full' ? styles.typeFull :
    exp.type === 'first' ? styles.typeFirst :
    styles.typeIntern;
  const typeStyle = getTypeStyle(exp);
  const [companyName, location] = splitCompany(exp.company);

  return (
    <div
      className={`${styles.card} ${open ? styles.active : ''} ${visible ? styles.visible : ''}`}
      ref={ref}
      style={{ '--type-color': typeStyle.color, '--type-shadow': typeStyle.shadow, '--delay': delay }}
    >
      <div className={styles.header} onClick={() => setOpen((o) => !o)}>
        <div className={styles.left}>
          <div className={styles.badge}><span>{exp.badge}</span></div>
          <div className={styles.headText}>
            <div className={styles.role}>{exp.role}</div>
            <div className={styles.companyRow}>
              <span className={styles.companyName}>{companyName}</span>
              {location && <span className={styles.location}>{location}</span>}
            </div>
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
          <MissionsPanel exp={exp} />
          <ProjectGallery projects={exp.projects.filter((p) => !p.hideFromGallery)} />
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

      <div className={styles.timeline}>
        {experiences.map((exp, i) => {
          const typeStyle = getTypeStyle(exp);
          return (
            <div
              key={exp.id}
              className={`${styles.row} ${i % 2 === 0 ? styles.rowLeft : styles.rowRight}`}
            >
              <span
                className={styles.connector}
                style={{ background: typeStyle.color }}
                aria-hidden="true"
              />
              <span
                className={styles.dot}
                style={{ '--dot-color': typeStyle.color, '--dot-shadow': typeStyle.shadow }}
                aria-hidden="true"
              >
                <svg viewBox="0 0 24 20" className={styles.dotButterfly}>
                  <g className={styles.dotWingLeft}>
                    <path d="M12 10 C 7 1, 0 1, 0.5 7 C 1 13, 7 14, 12 10 Z" />
                  </g>
                  <g className={styles.dotWingRight}>
                    <path d="M12 10 C 17 1, 24 1, 23.5 7 C 23 13, 17 14, 12 10 Z" />
                  </g>
                  <line x1="12" y1="7" x2="12" y2="14" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
                </svg>
              </span>
              <div className={styles.cardSlot}>
                <ExpCard exp={exp} delay={`${i * 0.12}s`} />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
