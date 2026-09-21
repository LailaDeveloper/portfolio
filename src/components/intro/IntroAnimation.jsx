import { useCallback, useEffect, useRef, useState } from 'react';
import { useIntroEnvironment } from '../../hooks/useIntroEnvironment';
import Keyboard from './Keyboard';
import TypingButterfly from './TypingButterfly';
import styles from './IntroAnimation.module.css';

const WORD = 'LAILA LIBOURKI';
const FIRST_NAME_LEN = 'LAILA '.length;
const BASE = import.meta.env.BASE_URL;

/**
 * A little interactive story rather than a plain fade-in:
 *   </>  appears and stays put  →  a cute alphabet keyboard fades in below
 *   it  →  a butterfly cursor flies key to key, filling the tag in from
 *   the inside: <L/>, <LA/>, … <LAILA LIBOURKI/>  →  it taps the butterfly
 *   key  →  the small brand butterfly is inserted at the end of the name,
 *   right inside the tag, and the keyboard folds away.
 *
 * `prefers-reduced-motion` skips the keyboard/typing entirely and shows
 * the finished tag directly.
 */
export default function IntroAnimation({ onDone }) {
  const { reducedMotion } = useIntroEnvironment();

  // logo -> keyboard -> typing -> selecting -> settling -> leaving
  const [phase, setPhase] = useState('logo');
  const [tagVisible, setTagVisible] = useState(false);
  const [tagCompact, setTagCompact] = useState(false);
  const [typed, setTyped] = useState('');
  const [activeKey, setActiveKey] = useState(null);
  const [butterflyActive, setButterflyActive] = useState(false);
  const [showAnchor, setShowAnchor] = useState(false);
  const [showLogoInTag, setShowLogoInTag] = useState(false);
  const [keyboardVisible, setKeyboardVisible] = useState(false);
  const [cursor, setCursor] = useState({ x: 0, y: 0, visible: false, pressed: false, settled: false });

  const stageRef = useRef(null);
  const imgAnchorRef = useRef(null);
  const keyRefs = useRef({});

  const registerKey = useCallback((id, node) => {
    if (node) keyRefs.current[id] = node;
    else delete keyRefs.current[id];
  }, []);

  const getElCenter = useCallback((node) => {
    const stage = stageRef.current;
    if (!stage || !node) return null;
    const sRect = stage.getBoundingClientRect();
    const r = node.getBoundingClientRect();
    return { x: r.left - sRect.left + r.width / 2, y: r.top - sRect.top + r.height / 2 };
  }, []);

  const getKeyCenter = useCallback((id) => getElCenter(keyRefs.current[id]), [getElCenter]);

  // body scroll lock while the intro is up
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prev; };
  }, []);

  // the tag fades in immediately and stays for the whole story
  useEffect(() => {
    const t = setTimeout(() => setTagVisible(true), 120);
    return () => clearTimeout(t);
  }, []);

  // logo -> keyboard (or a quick, motion-free reveal of the finished tag)
  useEffect(() => {
    if (reducedMotion) {
      const tCompact = setTimeout(() => setTagCompact(true), 0);
      const t0 = setTimeout(() => { setTyped(WORD); setShowAnchor(true); }, 450);
      const t1 = setTimeout(() => setShowLogoInTag(true), 700);
      const t2 = setTimeout(() => setPhase('leaving'), 1900);
      return () => { clearTimeout(tCompact); clearTimeout(t0); clearTimeout(t1); clearTimeout(t2); };
    }
    const t = setTimeout(() => setPhase('keyboard'), 900);
    return () => clearTimeout(t);
  }, [reducedMotion]);

  // the tag settles into a compact size, the keyboard fades in beneath it
  // (staggered so the two never visibly collide), then typing begins
  useEffect(() => {
    if (phase !== 'keyboard') return;
    const tCompact = setTimeout(() => setTagCompact(true), 0);
    const tKeyboard = setTimeout(() => setKeyboardVisible(true), 320);
    const tCursorHome = setTimeout(() => {
      const pos = getKeyCenter(WORD[0]) ?? { x: 0, y: -40 };
      setCursor({ x: pos.x, y: pos.y - 46, visible: true, pressed: false, settled: false });
    }, 620);
    const tNext = setTimeout(() => setPhase('typing'), 1050);
    return () => { clearTimeout(tCompact); clearTimeout(tKeyboard); clearTimeout(tCursorHome); clearTimeout(tNext); };
  }, [phase, getKeyCenter]);

  // the butterfly flies letter to letter, filling the tag in from inside
  useEffect(() => {
    if (phase !== 'typing') return;
    let cancelled = false;
    const chars = WORD.split('');
    let i = 0;

    const step = () => {
      if (cancelled) return;
      if (i >= chars.length) {
        setPhase('selecting');
        return;
      }
      const ch = chars[i];
      const pos = getKeyCenter(ch);
      if (pos) setCursor((c) => ({ ...c, x: pos.x, y: pos.y, pressed: false }));

      const tArrive = setTimeout(() => {
        if (cancelled) return;
        setActiveKey(ch);
        setCursor((c) => ({ ...c, pressed: true }));
        setTyped((t) => t + ch);

        const tRelease = setTimeout(() => {
          if (cancelled) return;
          setActiveKey(null);
          setCursor((c) => ({ ...c, pressed: false }));
          i += 1;
          const tNext = setTimeout(step, 70);
          timers.push(tNext);
        }, 150);
        timers.push(tRelease);
      }, 300);
      timers.push(tArrive);
    };

    const timers = [setTimeout(step, 250)];
    return () => { cancelled = true; timers.forEach(clearTimeout); };
  }, [phase, getKeyCenter]);

  // fly to the butterfly key and tap it; the tag opens a slot for the
  // brand image right away, at the end of the name
  useEffect(() => {
    if (phase !== 'selecting') return;
    const t0 = setTimeout(() => {
      setShowAnchor(true);
      const pos = getKeyCenter('butterfly');
      if (pos) setCursor((c) => ({ ...c, x: pos.x, y: pos.y, pressed: false }));
    }, 0);

    const t1 = setTimeout(() => {
      setButterflyActive(true);
      setCursor((c) => ({ ...c, pressed: true }));
    }, 420);
    const t2 = setTimeout(() => setPhase('settling'), 950);
    return () => { clearTimeout(t0); clearTimeout(t1); clearTimeout(t2); };
  }, [phase, getKeyCenter]);

  // the butterfly flutters over to the slot at the end of the name, then
  // hands off to the small static brand image; the keyboard folds away
  useEffect(() => {
    if (phase !== 'settling') return;
    const t0 = setTimeout(() => {
      const anchor = getElCenter(imgAnchorRef.current);
      if (anchor) setCursor((c) => ({ ...c, x: anchor.x, y: anchor.y, pressed: false }));
    }, 0);
    const t1 = setTimeout(() => setCursor((c) => ({ ...c, settled: true })), 420);
    const t2 = setTimeout(() => setShowLogoInTag(true), 480);
    const t3 = setTimeout(() => setPhase('leaving'), 1700);
    return () => { clearTimeout(t0); clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, [phase, getElCenter]);

  // leaving -> done
  useEffect(() => {
    if (phase !== 'leaving') return;
    const t = setTimeout(() => onDone?.(), 900);
    return () => clearTimeout(t);
  }, [phase, onDone]);

  const keyboardOn = ['keyboard', 'typing', 'selecting'].includes(phase);
  const keyboardOut = phase === 'settling' || phase === 'leaving';

  return (
    <div className={`${styles.root} ${phase === 'leaving' ? styles.leaving : ''}`} aria-hidden="true">
      <div className={styles.stage} ref={stageRef}>
        <div className={styles.composition}>
          <div className={`${styles.tag} ${tagVisible ? styles.tagIn : ''} ${tagCompact ? styles.tagCompact : ''}`}>
            <span>{'<'}</span>
            <span className={styles.tagName}>
              <span>{typed.slice(0, FIRST_NAME_LEN)}</span>
              <span className={styles.tagNameDark}>{typed.slice(FIRST_NAME_LEN)}</span>
            </span>
            {showAnchor && (
              <span className={styles.tagImgSlot} ref={imgAnchorRef}>
                {showLogoInTag && (
                  <img src={`${BASE}logo_laila.png`} alt="" className={styles.tagImg} />
                )}
              </span>
            )}
            <span>{'/'}</span>
            <span>{'>'}</span>
          </div>

          {!reducedMotion && (
            <div className={`${styles.keyboardStage} ${keyboardVisible ? styles.keyboardStageVisible : ''} ${keyboardOut ? styles.keyboardStageOut : ''}`}>
              <Keyboard
                visible={keyboardOn && keyboardVisible}
                activeKey={activeKey}
                butterflyActive={butterflyActive}
                registerKey={registerKey}
              />
            </div>
          )}
        </div>

        {!reducedMotion && (
          <TypingButterfly
            x={cursor.x}
            y={cursor.y}
            pressed={cursor.pressed}
            settled={cursor.settled}
            hidden={!cursor.visible || showLogoInTag}
          />
        )}
      </div>
    </div>
  );
}
