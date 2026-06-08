import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.copy}>© 2026 Laila Libourki — Tous droits réservés</div>
      <div className={styles.logo}>LL/</div>
    </footer>
  );
}
