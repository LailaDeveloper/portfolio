import { useCursor } from '../../hooks/useCursor';
import styles from './Cursor.module.css';

export default function Cursor() {
  const { cursorRef, ringRef } = useCursor();
  return (
    <>
      <div className={styles.cursor} ref={cursorRef} />
      <div className={styles.ring} ref={ringRef} />
    </>
  );
}
