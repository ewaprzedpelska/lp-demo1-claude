import { useRef } from 'react';
import { persona, whoWeTalkedTo } from '../content/pl';
import { QuotePoint } from '../components/QuotePoint';
import { Disclosure } from '../components/Disclosure';
import { gsap, useGSAP, prefersReducedMotion } from '../motion/gsap';
import styles from './Persona.module.css';

export function Persona() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      // Columns arrive left to right: what she wants, what hurts, what she fears.
      gsap.from(`.${styles.column}`, {
        autoAlpha: 0,
        y: 32,
        stagger: 0.15,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: { trigger: `.${styles.columns}`, start: 'top 80%' },
      });
    },
    { scope: root },
  );

  return (
    <section id="ida" ref={root} className={styles.section} aria-labelledby="ida-title">
      <div className="wrap">
        <h2 id="ida-title" className={styles.heading}>
          {persona.heading}
        </h2>

        <div className={styles.card}>
          <figure className={styles.photo}>
            {persona.photo.available ? (
              <img src={persona.photo.src} alt={persona.photo.alt} width={900} height={1125} loading="lazy" />
            ) : (
              <div className={styles.photoMissing} role="img" aria-label={persona.photo.alt}>
                <span>{persona.photo.missing}</span>
              </div>
            )}
          </figure>
          <div className={styles.about}>
            <p className={styles.name}>{persona.name}</p>
            <p className={styles.meta}>{persona.meta}</p>
            <p className={styles.context}>{persona.context}</p>
            <blockquote className={styles.mainQuote}>
              <p>„{persona.mainQuote}”</p>
            </blockquote>
            <p className={styles.note}>{persona.note}</p>
          </div>
        </div>

        <div className={styles.columns}>
          {persona.columns.map((col) => (
            <div key={col.title} className={styles.column}>
              <h3 className={styles.colTitle}>{col.title}</h3>
              {col.items.map((item) => (
                <QuotePoint key={item.text} item={item} />
              ))}
            </div>
          ))}
        </div>

        <div className={styles.lower}>
          <aside className={styles.who}>
            <h3>{whoWeTalkedTo.title}</h3>
            <p>{whoWeTalkedTo.text}</p>
          </aside>

          <div className={styles.panels}>
            <Disclosure title={persona.fullCard.title}>
              <div className={styles.panelGrid}>
                {persona.fullCard.groups.map((g) => (
                  <div key={g.title}>
                    <h4 className={styles.groupTitle}>{g.title}</h4>
                    {g.items.map((item) => (
                      <QuotePoint key={item.text} item={item} small />
                    ))}
                  </div>
                ))}
              </div>
            </Disclosure>
            <Disclosure title={persona.empathy.title}>
              <div className={styles.empathy}>
                {persona.empathy.groups.map((g) => (
                  <div key={g.title}>
                    <h4 className={styles.groupTitle}>{g.title}</h4>
                    <ul>
                      {g.items.map((i) => (
                        <li key={i}>{i}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </Disclosure>
          </div>
        </div>
      </div>
    </section>
  );
}
