import { useEffect, useState } from 'react';

const SECTION_IDS = ['about', 'skills', 'experience', 'education', 'contact'];

/** Tracks which section is currently in view, for a scrollspy-style nav highlight. */
export function useActiveSection() {
  const [active, setActive] = useState(null);

  useEffect(() => {
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return active;
}
