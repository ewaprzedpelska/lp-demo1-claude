import { useState } from 'react';
import type { Stage } from '../content/pl';
import styles from './JourneyString.module.css';

/**
 * The emotion curve drawn as a string across six stages.
 * It runs tight to stage 4, snaps there, and is tied into a knot at stage 5.
 */
const W = 1200;
const H = 260;
const mid = 120;
const amp = 95;

type Pt = [number, number];

function smooth(pts: Pt[]): string {
  let d = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    const c1: Pt = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2: Pt = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${p2[0]},${p2[1]}`;
  }
  return d;
}

export function JourneyString({ stages, className }: { stages: Stage[]; className?: string }) {
  const pts: Pt[] = stages.map((s, i) => [((i + 0.5) / stages.length) * W, mid - s.value * amp]);
  const [, , , p4, p5, p6] = pts;
  // Left piece: stages 1 to 3, then tight into stage 4 where it snaps (a short frayed end).
  const left = smooth([pts[0], pts[1], pts[2], [p4[0] - 14, p4[1] - 4]]) + ` l-6,10`;
  // Right piece: starts frayed after the snap, climbs to stage 5, knot, then down to stage 6.
  const kx = p5[0];
  const ky = p5[1];
  const right =
    `M${p4[0] + 14},${p4[1] + 6} l5,-9 ` +
    smooth([[p4[0] + 19, p4[1] - 3], [kx - 40, ky + 10], [kx, ky]]).replace(/^M[^C]+/, ' ') +
    // the knot: a small overhand loop
    ` c 22,-6 26,-34 6,-36 c -20,-2 -24,26 -6,34 c 10,4 22,2 30,-4` +
    smooth([[kx + 30, ky - 6], [p6[0], p6[1]]]).replace(/^M[^C]+/, ' ');

  // Hover (or keyboard focus) on a dot shows a tiny stage note next to the cursor.
  const [tip, setTip] = useState<{ i: number; x: number; y: number } | null>(null);
  const tipAt = (i: number, x: number, y: number) => setTip({ i, x, y });

  return (
    <div className={styles.wrap}>
    <svg className={className} viewBox={`0 0 ${W} ${H}`}>
      <line x1="0" x2={W} y1={mid} y2={mid} stroke="var(--rule)" strokeWidth="1" />
      <path data-string="left" d={left} fill="none" stroke="var(--ink)" strokeWidth="3" pathLength={1} />
      <path data-string="right" d={right} fill="none" stroke="var(--ink)" strokeWidth="3" pathLength={1} />
      {pts.map(([x, y], i) => (
        <g
          key={i}
          data-dot
          className={styles.dot}
          tabIndex={0}
          role="img"
          aria-label={`Etap ${i + 1}: ${stages[i].title}. ${stages[i].emotion}.`}
          onPointerEnter={(e) => tipAt(i, e.clientX, e.clientY)}
          onPointerMove={(e) => tipAt(i, e.clientX, e.clientY)}
          onPointerLeave={() => setTip(null)}
          onFocus={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            tipAt(i, r.left + r.width / 2, r.top + r.height / 2);
          }}
          onBlur={() => setTip(null)}
        >
          <circle cx={x} cy={y} r="28" fill="transparent" />
          <circle className={styles.mark} cx={x} cy={y} r="6" fill={i === 3 ? 'var(--cobalt)' : 'var(--ink)'} />
          <text x={x} y={H - 8} textAnchor="middle" fontSize="18" fill="var(--mute)" fontFamily="var(--sans)">
            {i + 1}
          </text>
        </g>
      ))}
    </svg>
    {tip && (
      <div className={styles.tip} style={{ left: tip.x, top: tip.y }} aria-hidden="true">
        <span className={styles.tipStage}>Etap {tip.i + 1}</span>
        <strong>{stages[tip.i].title}</strong>
        <span>{stages[tip.i].emotion}</span>
      </div>
    )}
    </div>
  );
}
