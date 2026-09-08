import { useActiveSection } from '../../hooks/useActiveSection';
import styles from './Navbar.module.css';

const links = [
  { href: '#about', label: 'À propos' },
  { href: '#skills', label: 'Skills' },
  { href: '#experience', label: 'Expérience' },
  { href: '#education', label: 'Formation' },
  { href: '#contact', label: 'Contact' },
];

export default function Navbar() {
  const active = useActiveSection();
  return (
    <nav className={styles.nav}>
      <div className={styles.logo}>
        <img src={`${import.meta.env.BASE_URL}logo_laila.png`} alt="Laila Libourki" className={styles.logoImg} />
      </div>
      <ul className={styles.links}>
        {links.map(l => (
          <li key={l.href}>
            <a href={l.href} className={active === l.href.slice(1) ? styles.active : undefined}>{l.label}</a>
          </li>
        ))}
      </ul>
      <div className={styles.status}>
        <div className={styles.dot} />
        Disponible
      </div>
    </nav>
  );
}
