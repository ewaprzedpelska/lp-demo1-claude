import { useRef } from 'react';
import { notAlone } from '../content/pl';
import { gsap, useGSAP, prefersReducedMotion } from '../motion/gsap';
import styles from './NotAlone.module.css';

/** Split the leading figure ("77%", "70 tys.") from the rest so it can be set huge. Text stays identical. */
function splitNumber(s: string): [string, string] {
  const m = s.match(/^(\d[\d,]*(?:%| tys\.)?)(.*)$/);
  return m ? [m[1], m[2]] : ['', s];
}

export function NotAlone() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      // Each figure lands as its tile enters: one fact at a time, at the speaker's pace.
      gsap.utils.toArray<HTMLElement>(`.${styles.tile}`).forEach((tile) => {
        gsap.from(tile.querySelectorAll(`.${styles.big}, .${styles.rest}, .${styles.statement}`), {
          yPercent: 30,
          autoAlpha: 0,
          duration: 0.9,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: { trigger: tile, start: 'top 75%' },
        });
      });
    },
    { scope: root },
  );

  return (
    <section id="nie-jest-sama" ref={root} className={styles.section} aria-labelledby="nie-jest-sama-title">
      <div className="wrap">
        <h2 id="nie-jest-sama-title" className={styles.heading}>
          {notAlone.heading}
        </h2>

        <div className={styles.tiles}>
          {notAlone.tiles.map((t, i) => {
            const [big, rest] = t.statement ? ['', t.number] : splitNumber(t.number);
            return (
              <article key={t.label} className={styles.tile} data-tone={i}>
                <h3 className={styles.label}>{t.label}</h3>
                {t.statement ? (
                  <p className={styles.statement}>{rest}</p>
                ) : (
                  <p className={styles.number}>
                    <span className={styles.big}>{big}</span>
                    <span className={styles.rest}>{rest}</span>
                  </p>
                )}
                <p className={styles.text}>{t.text}</p>
              </article>
            );
          })}
        </div>

        <div className={styles.lower}>
          <div>
            <h3 className={styles.subhead}>{notAlone.targetTitle}</h3>
            <ul className={styles.rules}>
              {notAlone.target.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className={styles.subhead}>{notAlone.benchmarkTitle}</h3>
            <ul className={styles.rules}>
              {notAlone.benchmark.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <p className={styles.gap}>{notAlone.gap}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
