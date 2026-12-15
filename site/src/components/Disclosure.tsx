import { useId, useState, type ReactNode } from 'react';
import styles from './Disclosure.module.css';

/** Quiet expandable panel (used for the full persona card and the empathy map). */
export function Disclosure({ title, children }: { title: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div className={styles.box} data-open={open}>
      <button type="button" className={styles.head} aria-expanded={open} aria-controls={id} onClick={() => setOpen((o) => !o)}>
        <span>{title}</span>
        <svg className={styles.icon} viewBox="0 0 20 20" aria-hidden="true">
          <path d="M4 10h12M10 4v12" />
        </svg>
      </button>
      <div id={id} className={styles.body} hidden={!open}>
        {children}
      </div>
    </div>
  );
}
