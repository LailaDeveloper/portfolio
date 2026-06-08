import styles from './FloatingBadge.module.css';

export default function FloatingBadge() {
  return (
    <div className={styles.badge}>
      <a href="https://mail.google.com/mail/?view=cm&fs=1&to=lailalibourki2001@gmail.com" target="_blank" rel="noreferrer" className={styles.btn} title="Email">✉</a>
      <a href="https://www.linkedin.com/in/laila-libourki-b6a4bb256/" target="_blank" rel="noreferrer" className={styles.btn} title="LinkedIn">in</a>
    </div>
  );
}
