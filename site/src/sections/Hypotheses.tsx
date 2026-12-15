import { useRef } from 'react';
import { hypotheses } from '../content/pl';
import { gsap, useGSAP, prefersReducedMotion } from '../motion/gsap';
import styles from './Rest.module.css';

export function Hypotheses() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      // Hypotheses arrive one by one, like builds on a slide.
      gsap.utils.toArray<HTMLElement>(`.${styles.hyp}`).forEach((el) =>
        gsap.from(el, { autoAlpha: 0, y: 30, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 82%' } }),
      );
    },
    { scope: root },
  );
  return (
    <section id="hipotezy" ref={root} className={styles.section} aria-labelledby="hipotezy-title">
      <div className="wrap">
        <h2 id="hipotezy-title" className={styles.heading}>{hypotheses.heading}</h2>
        <p className={styles.sub}>{hypotheses.subheading}</p>
        <ol className={styles.hyps}>
          {hypotheses.items.map((h) => (
            <li key={h.text} className={styles.hyp}>
              <p className={styles.hypText}>{h.text}</p>
              <p className={styles.how}>
                <strong>{hypotheses.howLabel}: </strong>
                {h.how}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
