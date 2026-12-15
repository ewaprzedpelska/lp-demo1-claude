import { sources, whoWeTalkedTo } from '../content/pl';
import styles from './Rest.module.css';

/** Quiet section: not spoken, there for people who want to check the evidence. */
export function Sources() {
  return (
    <section id="skad" className={`${styles.section} ${styles.quiet}`} aria-labelledby="skad-title">
      <div className="wrap">
        <h2 id="skad-title" className={styles.headingSmall}>{sources.heading}</h2>
        <p className={styles.wink}>{sources.wink}</p>
        <ul className={styles.links}>
          {sources.links.map((l) => (
            <li key={l.label}><a href={l.href}>{l.label}</a></li>
          ))}
        </ul>
        <div className={styles.quietGrid}>
          <div id="bibliografia">
            <h3 className={styles.h3}>{sources.bibliographyTitle}</h3>
            <ol className={styles.bib}>
              {sources.bibliography.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ol>
          </div>
          <div>
            <h3 className={styles.h3}>{whoWeTalkedTo.title}</h3>
            <p>{whoWeTalkedTo.text}</p>
            <h3 className={styles.h3}>{sources.teamTitle}</h3>
            <ul>
              {sources.team.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
