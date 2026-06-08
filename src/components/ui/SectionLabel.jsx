import styles from './SectionLabel.module.css';

export default function SectionLabel({ children, style }) {
  return (
    <div className={styles.label} style={style}>
      {children}
    </div>
  );
}
