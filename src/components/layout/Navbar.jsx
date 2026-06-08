import LogoSVG from '../ui/LogoSVG';
import styles from './Navbar.module.css';

const links = [
  { href: '#about', label: 'À propos' },
  { href: '#skills', label: 'Skills' },
  { href: '#experience', label: 'Expérience' },
  { href: '#education', label: 'Formation' },
  { href: '#contact', label: 'Contact' },
];

export default function Navbar() {
  return (
    <nav className={styles.nav}>
      <div className={styles.logo}><LogoSVG size={72} /></div>
      <ul className={styles.links}>
        {links.map(l => (
          <li key={l.href}><a href={l.href}>{l.label}</a></li>
        ))}
      </ul>
      <div className={styles.status}>
        <div className={styles.dot} />
        Disponible
      </div>
    </nav>
  );
}
