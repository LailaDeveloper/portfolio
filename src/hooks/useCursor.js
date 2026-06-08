import { useEffect, useRef } from 'react';

export function useCursor() {
  const cursorRef = useRef(null);
  const ringRef = useRef(null);
  const pos = useRef({ mx: 0, my: 0, rx: 0, ry: 0 });

  useEffect(() => {
    const cursor = cursorRef.current;
    const ring = ringRef.current;
    if (!cursor || !ring) return;

    const onMove = (e) => {
      pos.current.mx = e.clientX;
      pos.current.my = e.clientY;
      cursor.style.left = e.clientX - 5 + 'px';
      cursor.style.top = e.clientY - 5 + 'px';
    };

    document.addEventListener('mousemove', onMove);

    let raf;
    const animRing = () => {
      pos.current.rx += (pos.current.mx - pos.current.rx) * 0.12;
      pos.current.ry += (pos.current.my - pos.current.ry) * 0.12;
      ring.style.left = pos.current.rx + 'px';
      ring.style.top = pos.current.ry + 'px';
      raf = requestAnimationFrame(animRing);
    };
    animRing();

    return () => {
      document.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  const onEnter = () => {
    if (cursorRef.current) cursorRef.current.style.transform = 'scale(2.5)';
    if (ringRef.current) ringRef.current.style.transform = 'translate(-50%,-50%) scale(1.6)';
  };
  const onLeave = () => {
    if (cursorRef.current) cursorRef.current.style.transform = 'scale(1)';
    if (ringRef.current) ringRef.current.style.transform = 'translate(-50%,-50%) scale(1)';
  };

  return { cursorRef, ringRef, onEnter, onLeave };
}
