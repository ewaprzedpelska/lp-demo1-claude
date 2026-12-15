import { useRef, useState } from 'react';
import { journey, SHOW_COUNTER } from '../content/pl';
import { JourneyString } from '../components/JourneyString';
import { ToolTile } from '../components/ToolTile';
import { gsap, useGSAP, prefersReducedMotion } from '../motion/gsap';
import styles from './Journey.module.css';

export function Journey() {
  const root = useRef<HTMLElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<number | null>(null);
  const L = journey.labels;

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      // The string is drawn left to right as the week goes on: it pulls tight, snaps at stage 4, knots at 5.
      const tl = gsap.timeline({
        scrollTrigger: { trigger: `.${styles.string}`, start: 'top 75%', end: 'bottom 35%', scrub: 0.6 },
      });
      tl.from('[data-dot]', { opacity: 0.2, stagger: 0.15, duration: 0.1 }, 0)
        .fromTo('[data-string="left"]', { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.55, ease: 'none' }, 0)
        .fromTo('[data-string="right"]', { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.4, ease: 'none' }, 0.6);
    },
    { scope: root },
  );

  return (
    <section id="tydzien" ref={root} className={styles.section} aria-labelledby="tydzien-title">
      <div className="wrap">
        <h2 id="tydzien-title" className={styles.heading}>
          {journey.heading}
        </h2>
        <dl className={styles.brief}>
          <div>
            <dt>{journey.scenarioLabel}</dt>
            <dd>{journey.scenario}</dd>
          </div>
          <div>
            <dt>{journey.goalLabel}</dt>
            <dd>{journey.goal}</dd>
          </div>
        </dl>

        <JourneyString stages={journey.stages} className={styles.string} />

        <ol className={styles.list}>
          {journey.stages.map((s, i) => {
            const isOpen = open === i;
            return (
              <li key={s.title} className={styles.row} data-open={isOpen}>
                <button
                  type="button"
                  className={styles.rowHead}
                  aria-expanded={isOpen}
                  aria-controls={`stage-${i}`}
                  onClick={() => setOpen(isOpen ? null : i)}
                >
                  <span className={styles.num}>{i + 1}</span>
                  <span className={styles.title}>{s.title}</span>
                  <span className={styles.emotion}>{s.emotion}</span>
                </button>
                <div className={styles.rowSummary}>
                  <p>{s.does}</p>
                  <ul className={styles.tools} aria-label={L.tools}>
                    {s.tools.map((t) => (
                      <li key={t}>
                        <ToolTile label={t} />
                      </li>
                    ))}
                  </ul>
                </div>
                <div id={`stage-${i}`} className={styles.detail} hidden={!isOpen}>
                  <blockquote className={styles.quote}>„{s.quote}”</blockquote>
                  <dl className={styles.detailList}>
                    <div>
                      <dt>{L.pain}</dt>
                      <dd>{s.pain}</dd>
                    </div>
                    <div>
                      <dt>{L.want}</dt>
                      <dd>{s.want}</dd>
                    </div>
                  </dl>
                </div>
              </li>
            );
          })}
        </ol>

        <button type="button" className={styles.fullLink} onClick={() => dialog.current?.showModal()}>
          {journey.fullMapLink}
        </button>

        {SHOW_COUNTER && (
          <ul className={styles.counter}>
            {journey.counter.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        )}
      </div>

      <dialog ref={dialog} className={styles.dialog} aria-labelledby="cjm-title">
        <div className={styles.dialogHead}>
          <h3 id="cjm-title">{journey.heading}</h3>
          <button type="button" onClick={() => dialog.current?.close()}>
            {L.close}
          </button>
        </div>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">{L.stage}</th>
                {journey.stages.map((s, i) => (
                  <th key={s.title} scope="col">
                    {i + 1}. {s.title}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {(
                [
                  [L.does, 'does'],
                  [L.emotion, 'emotion'],
                  [L.tools, 'tools'],
                  [L.quote, 'quote'],
                  [L.pain, 'pain'],
                  [L.want, 'want'],
                  [L.chance, 'chance'],
                ] as const
              ).map(([label, key]) => (
                <tr key={key}>
                  <th scope="row">{label}</th>
                  {journey.stages.map((s) => (
                    <td key={s.title}>
                      {key === 'tools' ? s.tools.join(', ') : key === 'quote' ? `„${s.quote}”` : s[key]}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </dialog>
    </section>
  );
}
