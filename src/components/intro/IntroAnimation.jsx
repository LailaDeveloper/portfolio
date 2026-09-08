import { useEffect, useState } from 'react';
import { useIntroEnvironment } from '../../hooks/useIntroEnvironment';
import ButterflyLogo from './ButterflyLogo';
import IdentityMark from './IdentityMark';
import styles from './IntroAnimation.module.css';

const TIMELINE = {
  fadeIn: 150,
  split: 1000,
  ll: 2000,
  name: 3000,
  exit: 5000,
  done: 5700,
};

const RM_TIMELINE = {
  fadeIn: 50,
  split: 300,
  ll: 550,
  name: 850,
  exit: 1600,
  done: 2100,
};

export default function IntroAnimation({ onDone }) {
  const { reducedMotion } = useIntroEnvironment();
  const [visible, setVisible] = useState(false);
  const [split, setSplit] = useState(false);
  const [showAnchors, setShowAnchors] = useState(false);
  const [showFull, setShowFull] = useState(false);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const t = reducedMotion ? RM_TIMELINE : TIMELINE;
    const timers = [
      setTimeout(() => setVisible(true), t.fadeIn),
      setTimeout(() => setSplit(true), t.split),
      setTimeout(() => setShowAnchors(true), t.ll),
      setTimeout(() => setShowFull(true), t.name),
      setTimeout(() => setLeaving(true), t.exit),
      setTimeout(() => onDone?.(), t.done),
    ];
    return () => timers.forEach(clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reducedMotion]);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  return (
    <div className={`${styles.root} ${leaving ? styles.leaving : ''}`}>
      <div className={styles.stage}>
        <ButterflyLogo visible={visible} split={split} splitWide={showFull} />
        <div className={styles.textLayer}>
          <IdentityMark showAnchors={showAnchors} showFull={showFull} />
        </div>
      </div>
    </div>
  );
}
