import { useRef, useState } from 'react';
import { hero } from '../content/pl';
import { Threads } from '../components/Threads';
import { gsap, useGSAP, prefersReducedMotion } from '../motion/gsap';
import styles from './Hero.module.css';

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const progress = useRef(0);
  const [resolved, setResolved] = useState(false);

  // Click (or Enter/Space) on the threads: they straighten into one shared place; click again to tangle them back.
  const toggle = () => {
    const next = !resolved;
    setResolved(next);
    gsap.killTweensOf(progress);
    if (prefersReducedMotion()) progress.current = next ? 1 : 0;
    else gsap.to(progress, { current: next ? 1 : 0, duration: next ? 1.6 : 0.9, ease: next ? 'power2.inOut' : 'power2.in' });
  };

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      // The headline settles in once; the threads keep moving, because the chaos is the point.
      gsap.from(`.${styles.title} > *`, { y: 28, autoAlpha: 0, duration: 0.9, stagger: 0.12, ease: 'power3.out' });
      // Problem statement reads in as the presenter scrolls to it.
      gsap.from(`.${styles.problemText}`, {
        autoAlpha: 0,
        y: 40,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: { trigger: `.${styles.problem}`, start: 'top 75%' },
      });
    },
    { scope: root },
  );

  return (
    <section id="hero" ref={root} className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.stage}>
        <div className={`wrap ${styles.title}`}>
          <h1 id="hero-title">{hero.headline}</h1>
          <p className={styles.supporting}>{hero.supporting}</p>
        </div>
        <button
          type="button"
          className={styles.canvas}
          onClick={toggle}
          aria-pressed={resolved}
          aria-label={resolved ? 'Rozplącz nitki z powrotem' : 'Uporządkuj nitki w jedno wspólne miejsce'}
        >
          <Threads labels={hero.threadLabels} resolvedLabel={hero.threadsResolvedLabel} progress={progress} />
        </button>
      </div>
      <div className={`wrap ${styles.problem}`}>
        <h2 className={styles.problemLabel}>{hero.problemLabel}</h2>
        <p className={styles.problemText}>{hero.problem}</p>
      </div>
    </section>
  );
}
