import styles from './ToolTile.module.css';

/** Invented letter tile for a tool Ida uses today. Never a real brand logo. */
export function ToolTile({ label, letter, size = 'sm' }: { label: string; letter?: string; size?: 'sm' | 'lg' }) {
  const l = (letter ?? label.replace(/[^\p{L}]/gu, '').charAt(0)).toUpperCase();
  return (
    <span className={`${styles.tile} ${styles[size]}`}>
      <span className={styles.letter} aria-hidden="true">
        {l}
      </span>
      <span className={styles.label}>{label}</span>
    </span>
  );
}
