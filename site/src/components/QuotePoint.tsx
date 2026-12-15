import { useId, useState } from 'react';
import { INTERVIEW_CODE_PLACEHOLDER, type Quoted } from '../content/pl';
import styles from './QuotePoint.module.css';

/** A persona point that reveals its supporting interview quote on hover, focus or tap. */
export function QuotePoint({ item, small = false }: { item: Quoted; small?: boolean }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div className={`${styles.point} ${small ? styles.small : ''}`} data-open={open}>
      <button
        type="button"
        className={styles.trigger}
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
      >
        {item.text}
      </button>
      <blockquote id={id} className={styles.quote}>
        <div>
          <p>„{item.quote}”</p>
          <cite className={item.code ? '' : styles.placeholder}>{item.code ?? INTERVIEW_CODE_PLACEHOLDER}</cite>
        </div>
      </blockquote>
    </div>
  );
}
