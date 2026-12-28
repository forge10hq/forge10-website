'use client';
import { useEffect, useRef } from 'react';

/**
 * Ember sparks rising off the anvil: a small canvas particle loop.
 * Emits from a horizontal band (fractions of the canvas), pauses when off screen or the tab is hidden,
 * and renders nothing under reduced motion.
 */
export function SparkField({ className = '', x0 = 0.42, x1 = 0.7, emitY = 0.62, rate = 0.55 }: { className?: string; x0?: number; x1?: number; emitY?: number; rate?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    type P = { x: number; y: number; vx: number; vy: number; life: number; max: number; size: number; hot: boolean };
    const ps: P[] = [];
    let w = 0, h = 0, raf = 0, visible = true, last = performance.now();

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const r = canvas.getBoundingClientRect();
      w = r.width;
      h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const spawn = (burst = false) => {
      const s = Math.min(w, h) / 420;
      ps.push({
        x: w * (x0 + Math.random() * (x1 - x0)),
        y: h * emitY,
        vx: (Math.random() - 0.5) * (burst ? 160 : 70) * s,
        vy: -(90 + Math.random() * (burst ? 260 : 170)) * s,
        life: 0,
        max: 0.9 + Math.random() * 1.3,
        size: (1.6 + Math.random() * 2.6) * Math.max(s, 0.7),
        hot: Math.random() < 0.25,
      });
    };
    const frame = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (Math.random() < rate) spawn();
      if (Math.random() < 0.012) for (let i = 0; i < 14; i++) spawn(true); // the occasional hammer strike
      ctx.clearRect(0, 0, w, h);
      for (let i = ps.length - 1; i >= 0; i--) {
        const p = ps[i];
        p.life += dt;
        if (p.life > p.max) {
          ps.splice(i, 1);
          continue;
        }
        p.vy += 40 * dt; // slows as it rises
        p.vx += (Math.random() - 0.5) * 30 * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        const t = 1 - p.life / p.max;
        ctx.globalAlpha = Math.max(t, 0);
        ctx.fillStyle = p.hot ? '#FBBF24' : '#F97316';
        const sz = p.size * (0.4 + 0.6 * t);
        ctx.fillRect(p.x - sz / 2, p.y - sz / 2, sz, sz);
      }
      ctx.globalAlpha = 1;
      raf = visible && !document.hidden ? requestAnimationFrame(frame) : 0;
    };
    const start = () => {
      if (raf || !visible || document.hidden) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) start();
    });
    const onVis = () => start();
    resize();
    io.observe(canvas);
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', onVis);
    start();
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [x0, x1, emitY, rate]);

  return <canvas ref={ref} aria-hidden="true" className={className} />;
}
