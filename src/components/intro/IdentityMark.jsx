import styles from './IdentityMark.module.css';

export default function IdentityMark({ showAnchors, showFull }) {
  const phase = `${showAnchors ? styles.anchorsIn : ''} ${showFull ? styles.fullIn : ''}`;

  return (
    <div className={styles.wrap}>
      <div className={`${styles.name} ${phase}`}>
        <span className={styles.word}>
          <span className={styles.anchor}>L</span>
          <span className={styles.rest}>aila</span>
        </span>
        <span className={styles.gap} />
        <span className={styles.word}>
          <span className={styles.anchor}>L</span>
          <span className={styles.rest}>ibourki</span>
        </span>
      </div>
    </div>
  );
}
