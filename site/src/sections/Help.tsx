import { useRef } from 'react';
import { help, PRODUCT_NAME } from '../content/pl';
import { ToolTile } from '../components/ToolTile';
import { gsap, useGSAP, prefersReducedMotion } from '../motion/gsap';
import styles from './Help.module.css';

const icons = [
  // no surveillance: an open eye crossed out
  <svg key="a" viewBox="0 0 32 32" aria-hidden="true"><path d="M3 16s5-8 13-8 13 8 13 8-5 8-13 8S3 16 3 16Z" /><circle cx="16" cy="16" r="4" /><path d="M5 27 27 5" /></svg>,
  // safe data: a lock
  <svg key="b" viewBox="0 0 32 32" aria-hidden="true"><rect x="7" y="14" width="18" height="13" rx="2" /><path d="M11 14v-4a5 5 0 0 1 10 0v4" /></svg>,
  // less work: many lines into one
  <svg key="c" viewBox="0 0 32 32" aria-hidden="true"><path d="M3 8c8 0 10 8 16 8M3 16h16M3 24c8 0 10-8 16-8h10" /></svg>,
];

export function Help() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const reduced = prefersReducedMotion();
      const q = gsap.utils.selector(root);
      if (reduced) {
        gsap.set(q(`.${styles.flyTile}`), { autoAlpha: 0 });
        gsap.set(q(`.${styles.appTile}`), { autoAlpha: 1, scale: 1 });
        return;
      }
      // Walkthrough: each feature answers its stage, and today's tool tile for that stage drops in beside it.
      q(`.${styles.step}`).forEach((step) => {
        gsap.from(step.querySelectorAll(`.${styles.stepFeature}, .${styles.stepTool}`), {
          autoAlpha: 0,
          y: 24,
          stagger: 0.12,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: { trigger: step, start: 'top 78%' },
        });
      });

      // Vision: all of today's tools fly into one folder, which closes and becomes our app.
      const folder = q(`.${styles.folder}`)[0] as HTMLElement;
      const tiles = q(`.${styles.flyTile}`);
      const tl = gsap.timeline({
        scrollTrigger: { trigger: q(`.${styles.vision}`)[0], start: 'top 65%', end: 'bottom 70%', scrub: 0.8 },
      });
      tl.from(tiles, { autoAlpha: 0, y: 30, stagger: 0.05, duration: 0.3 })
        .to(q(`.${styles.lid}`), { rotateX: -55, duration: 0.25 }, '>-0.05')
        .to(
          tiles,
          {
            x: (_i: number, el: HTMLElement) => {
              const f = folder.getBoundingClientRect();
              const r = el.getBoundingClientRect();
              return f.left + f.width / 2 - (r.left + r.width / 2);
            },
            y: (_i: number, el: HTMLElement) => {
              const f = folder.getBoundingClientRect();
              const r = el.getBoundingClientRect();
              return f.top + f.height * 0.55 - (r.top + r.height / 2);
            },
            scale: 0.35,
            autoAlpha: 0,
            stagger: 0.06,
            duration: 0.5,
            ease: 'power2.in',
          },
          '>',
        )
        .to(q(`.${styles.lid}`), { rotateX: 0, duration: 0.2 }, '>-0.05')
        .to(folder, { autoAlpha: 0, scale: 0.8, duration: 0.2 }, '>')
        .fromTo(q(`.${styles.appTile}`), { autoAlpha: 0, scale: 0.6 }, { autoAlpha: 1, scale: 1, duration: 0.3, ease: 'power3.out' }, '<');
    },
    { scope: root },
  );

  return (
    <section id="pomoc" ref={root} className={styles.section} aria-labelledby="pomoc-title">
      <div className="wrap">
        <h2 id="pomoc-title" className={styles.hmw}>
          {help.hmw}
        </h2>

        <div className={styles.concept}>
          <p className={styles.conceptText}>{help.concept}</p>
          <p className={styles.conceptClosing}>{help.conceptClosing}</p>
        </div>

        <ol className={styles.steps}>
          {help.features.map((f) => (
            <li key={f.name} className={styles.step}>
              <p className={styles.stepStage}>{f.stage}</p>
              <div className={styles.stepFeature}>
                <h3>{f.name}</h3>
                <p className={styles.micro}>{f.micro}</p>
              </div>
              <div className={styles.stepTool}>
                <ToolTile label={f.tool.label} letter={f.tool.letter} size="lg" />
              </div>
            </li>
          ))}
        </ol>

        <div className={styles.vision}>
          <p className={styles.visionLine}>{help.vision}</p>
          <div className={styles.visionStage}>
            <ul className={styles.flyRow} aria-hidden="true">
              {help.features.map((f) => (
                <li key={f.name} className={styles.flyTile}>
                  <ToolTile label={f.tool.label} letter={f.tool.letter} size="lg" />
                </li>
              ))}
            </ul>
            <div className={styles.target}>
              <div className={styles.folder} aria-hidden="true">
                <span className={styles.back} />
                <span className={styles.lid} />
              </div>
              <div className={styles.appTile}>
                <span className={styles.appIcon} aria-hidden="true" />
                <span className={styles.appName}>{PRODUCT_NAME}</span>
              </div>
            </div>
          </div>
        </div>

        <table className={styles.beforeAfter}>
          <tbody>
            {help.beforeAfter.map((r) => (
              <tr key={r.before}>
                <td>{r.before}</td>
                <td className={styles.arrow} aria-hidden="true">
                  →
                </td>
                <td className={styles.after}>{r.after}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className={styles.bottom}>
          <div>
            <h3 className={styles.subhead}>{help.fearsTitle}</h3>
            <ul className={styles.fears}>
              {help.fears.map((f, i) => (
                <li key={f}>
                  {icons[i]}
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>
          <aside className={styles.later}>
            <h3>{help.laterTitle}</h3>
            <p>{help.later}</p>
            <p className={styles.footnote}>{help.laterFootnote}</p>
          </aside>
        </div>
      </div>
    </section>
  );
}
