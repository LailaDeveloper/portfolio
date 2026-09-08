import { useEffect, useRef, useState } from 'react';

// Returns [ref, visible]. `visible` is React state rather than a class
// toggled directly on the DOM node, so it survives re-renders — a class
// added via classList.add gets wiped out whenever the element's own
// className is recomputed by React (e.g. an accordion's `open` state
// changing), making the whole element flash back to its hidden state.
export function useScrollReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return [ref, visible];
}
