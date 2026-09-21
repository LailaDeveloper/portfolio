import { useEffect, useRef, useState } from 'react';

// Returns [ref, visible]. `visible` is React state rather than a class
// toggled directly on the DOM node, so it survives re-renders — a class
// added via classList.add gets wiped out whenever the element's own
// className is recomputed by React (e.g. an accordion's `open` state
// changing), making the whole element flash back to its hidden state.
//
// By default the reveal is one-shot (`once: true`): it plays the first
// time the element enters the viewport and then stops watching, which is
// what every existing caller relies on. Pass `{ once: false }` to instead
// toggle `visible` on every crossing so the animation replays each time
// the element scrolls back into view (used by sections that want the
// entrance animation to feel alive on every visit, not just the first).
export function useScrollReveal({ once = true } = {}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          if (once) observer.disconnect();
        } else if (!once) {
          setVisible(false);
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [once]);

  return [ref, visible];
}
