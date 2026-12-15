import { useRef } from 'react';
import { closing, global, hero, PRODUCT_NAME } from '../content/pl';
import { Threads } from '../components/Threads';
import { useGSAP, ScrollTrigger, prefersReducedMotion } from '../motion/gsap';
import styles from './Rest.module.css';

/** Closing (klamra): the hero threads return and resolve into one cobalt line. */
export function Closing() {
  const root = useRef<HTMLElement>(null);
  const progress = useRef(0);
  useGSAP(
    () => {
      if (prefersReducedMotion()) {
        progress.current = 1;
        return;
      }
      ScrollTrigger.create({
        trigger: root.current,
        start: 'top 85%',
        end: 'bottom bottom',
        scrub: true,
        onUpdate: (self) => (progress.current = self.progress),
      });
    },
    { scope: root },
  );
  return (
    <section id="klamra" ref={root} className={styles.closing} aria-labelledby="klamra-title">
      <div className={`wrap ${styles.closingText}`}>
        <h2 id="klamra-title" className={styles.closingHead}>{closing.headline}</h2>
        <p className={styles.value}>{global.valueLine}</p>
        <p className={styles.product}>{PRODUCT_NAME}</p>
        <p className={styles.team}>{closing.teamNames}</p>
      </div>
      <div className={styles.closingCanvas}>
        <Threads labels={hero.threadLabels} resolvedLabel={hero.threadsResolvedLabel} progress={progress} />
      </div>
    </section>
  );
}
