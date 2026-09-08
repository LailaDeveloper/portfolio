import SectionLabel from '../ui/SectionLabel';
import styles from './Contact.module.css';

const items = [
  { icon: '✉️', label: 'Email', value: 'lailalibourki2001@gmail.com', href: 'https://mail.google.com/mail/?view=cm&fs=1&to=lailalibourki2001@gmail.com', external: true },
  { icon: '📞', label: 'Téléphone', value: '+212 609 473 505', href: 'tel:+212609473505' },
  { icon: '💼', label: 'LinkedIn', value: 'Laila LIBOURKI', href: 'https://www.linkedin.com/in/laila-libourki-b6a4bb256/', external: true },
  { icon: '📍', label: 'Localisation', value: 'Casablanca, Maroc' },
];

export default function Contact() {
  return (
    <section id="contact" className={`${styles.section} section-light`}>
      <SectionLabel>05 — Contact</SectionLabel>
      <div className={styles.grid}>
        <div>
          <h2 className={styles.big}>Travaillons <em>ensemble</em></h2>
          <p className={styles.sub}>Ouverte à de nouvelles opportunités full stack en France ou à l'international. N'hésitez pas à me contacter !</p>
          <a href="https://mail.google.com/mail/?view=cm&fs=1&to=lailalibourki2001@gmail.com" target="_blank" rel="noreferrer" className={styles.btnPrimary}>Envoyer un email →</a>
        </div>
        <div className={styles.info}>
          {items.map(item => (
            item.href ? (
              <a key={item.label} href={item.href} className={styles.item} target={item.external ? '_blank' : undefined} rel={item.external ? 'noreferrer' : undefined}>
                <div className={styles.itemIcon}>{item.icon}</div>
                <div>
                  <div className={styles.itemLabel}>{item.label}</div>
                  <div className={styles.itemValue}>{item.value}</div>
                </div>
              </a>
            ) : (
              <div key={item.label} className={styles.item}>
                <div className={styles.itemIcon}>{item.icon}</div>
                <div>
                  <div className={styles.itemLabel}>{item.label}</div>
                  <div className={styles.itemValue}>{item.value}</div>
                </div>
              </div>
            )
          ))}
        </div>
      </div>
    </section>
  );
}
