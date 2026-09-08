import { useEffect, useState } from 'react';

export function useIntroEnvironment() {
  const [reducedMotion, setReducedMotion] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const [isMobile, setIsMobile] = useState(
    () => window.matchMedia('(max-width: 640px)').matches
  );

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mobileQuery = window.matchMedia('(max-width: 640px)');

    const syncMotion = () => setReducedMotion(motionQuery.matches);
    const syncMobile = () => setIsMobile(mobileQuery.matches);

    motionQuery.addEventListener('change', syncMotion);
    mobileQuery.addEventListener('change', syncMobile);
    return () => {
      motionQuery.removeEventListener('change', syncMotion);
      mobileQuery.removeEventListener('change', syncMobile);
    };
  }, []);

  return { reducedMotion, isMobile };
}
