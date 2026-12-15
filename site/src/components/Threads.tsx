import { useEffect, useRef } from 'react';
import styles from './Threads.module.css';

/**
 * "Nitki" hero concept ported from hero-lab.html.
 * progress 0: eight labelled threads tangle and drift (the problem).
 * progress 1: they straighten, converge into one point, then one cobalt line draws out (resolved).
 * Progress is read from a ref every frame so GSAP ScrollTrigger can scrub it without re-renders.
 */
type Props = {
  labels: string[];
  resolvedLabel: string;
  progress: { current: number };
  className?: string;
};

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export function Threads({ labels, resolvedLabel, progress, className }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = canvasRef.current;
    if (!cv) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let ctx: CanvasRenderingContext2D | null = null;
    let W = 0;
    let H = 0;
    let mx = -999;
    let my = -999;
    let raf = 0;
    let visible = true;
    let lastP = -1;

    const size = () => {
      const r = cv.getBoundingClientRect();
      const d = window.devicePixelRatio || 1;
      W = r.width;
      H = r.height;
      cv.width = Math.round(r.width * d);
      cv.height = Math.round(r.height * d);
      ctx = cv.getContext('2d');
      ctx?.setTransform(d, 0, 0, d, 0, 0);
      lastP = -1;
    };

    const draw = (t: number) => {
      if (!ctx || !W) return;
      const p = clamp(progress.current);
      ctx.clearRect(0, 0, W, H);
      const n = labels.length;
      const pe = ease(clamp(p / 0.66));
      const pb = ease(clamp((p - 0.72) / 0.2));
      const narrow = W < 640;
      const top = H * (narrow ? 0.18 : 0.08);
      const bot = H * 0.94;
      const gap = (bot - top) / n;
      const yc = (top + bot) / 2;
      const fs = narrow ? 12 : W > 1600 ? 16 : 14;
      ctx.font = `500 ${fs}px Geist, system-ui, sans-serif`;
      ctx.textBaseline = 'middle';
      const lw = Math.max(...labels.map((l) => ctx!.measureText(l).width));
      const pad = Math.max(18, W * 0.04);
      const x0 = pad + lw + 16;
      const xs = x0 + (W - x0) * 0.28;
      const xe = x0 + (W - x0) * 0.7;
      const N = Math.max(60, Math.round((W - x0) / 7));
      const tt = reduced ? 0 : t;

      for (let i = 0; i < n; i++) {
        const base = top + (i + 0.5) * gap;
        const f1 = 0.0055 + i * 0.0009;
        const f2 = 0.012 - i * 0.0006;
        const ph = i * 1.7;
        let y0 = base;
        ctx.beginPath();
        for (let k = 0; k <= N; k++) {
          const x = x0 + ((W - x0) * k) / N;
          const amp = gap * 2.4 * (1 - pe) * Math.min(1, (x - x0) / 170);
          const yn =
            base +
            amp *
              (Math.sin(x * f1 + tt * (0.5 + i * 0.07) + ph) * 0.6 +
                Math.sin(x * f2 - tt * (0.8 - i * 0.05) + ph * 1.3) * 0.4);
          const yo = lerp(base, yc, ease(clamp((x - xs) / (xe - xs))));
          let y = lerp(yn, yo, pe);
          const dy = y - my;
          const d = Math.hypot(x - mx, dy);
          if (d < 150) y += (dy < 0 ? -1 : 1) * (150 - d) * 0.4 * (1 - pe);
          if (k === 0) {
            ctx.moveTo(x, y);
            y0 = y;
          } else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = 'rgba(25,24,22,.86)';
        ctx.lineWidth = 1.4;
        ctx.stroke();
        ctx.fillStyle = 'rgba(25,24,22,.85)';
        ctx.fillText(labels[i], pad, y0);
      }

      if (pb > 0) {
        const xb = lerp(xe, W - pad * 0.6, pb);
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(xe, yc);
        ctx.lineTo(xb, yc);
        ctx.strokeStyle = '#2a3df2';
        ctx.lineWidth = 2 + 5 * pb;
        ctx.stroke();
        ctx.lineCap = 'butt';
        ctx.beginPath();
        ctx.arc(xe, yc, 2 + 5 * pb, 0, Math.PI * 2);
        ctx.fillStyle = '#2a3df2';
        ctx.fill();
        const la = clamp((pb - 0.8) / 0.2);
        if (la > 0) {
          ctx.font = `500 ${fs + 2}px Geist, system-ui, sans-serif`;
          ctx.textBaseline = 'bottom';
          ctx.fillStyle = `rgba(42,61,242,${la})`;
          ctx.fillText(resolvedLabel, W - pad - ctx.measureText(resolvedLabel).width, yc - 14);
        }
      }
      lastP = p;
    };

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (!visible) return;
      // In reduced motion, redraw only when progress changes.
      if (reduced && progress.current === lastP) return;
      draw(now / 1000);
    };

    size();
    raf = requestAnimationFrame(loop);
    if (document.fonts) document.fonts.ready.then(() => (lastP = -1));

    const ro = new ResizeObserver(size);
    ro.observe(cv);
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(cv);
    const host = cv.parentElement!;
    const onMove = (e: PointerEvent) => {
      const r = cv.getBoundingClientRect();
      mx = e.clientX - r.left;
      my = e.clientY - r.top;
    };
    const onLeave = () => {
      mx = my = -999;
    };
    host.addEventListener('pointermove', onMove);
    host.addEventListener('pointerleave', onLeave);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      host.removeEventListener('pointermove', onMove);
      host.removeEventListener('pointerleave', onLeave);
    };
  }, [labels, resolvedLabel, progress]);

  return <canvas ref={canvasRef} className={`${styles.canvas} ${className ?? ''}`} aria-hidden="true" />;
}
