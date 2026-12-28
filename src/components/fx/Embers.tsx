'use client';
import { useEffect, useRef } from 'react';

type Ember = { x: number; y: number; r: number; vx: number; vy: number; life: number; max: number };

/** Sparks drifting up behind the hero. Decorative: off for reduced motion, paused when hidden or off screen. */
export function Embers({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let w = 0;
    let h = 0;
    let raf = 0;
    let last = 0;
    let visible = false;
    const dpr = Math.min(2, devicePixelRatio || 1);
    const spawn = (anywhere: boolean): Ember => ({
      x: Math.random() * w,
      y: anywhere ? Math.random() * h : h + 8,
      r: 0.7 + Math.random() * 1.6,
      vx: (Math.random() - 0.5) * 14,
      vy: -(16 + Math.random() * 38),
      life: 0,
      max: 5 + Math.random() * 7,
    });
    let embers: Ember[] = [];
    const resize = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      embers = Array.from({ length: Math.min(46, Math.round(w / 26)) }, () => spawn(true));
    };
    const frame = (t: number) => {
      const dt = Math.min(0.05, (t - last) / 1000);
      last = t;
      ctx.clearRect(0, 0, w, h);
      embers.forEach((e, i) => {
        e.life += dt;
        e.x += (e.vx + Math.sin(e.life * 2 + i) * 8) * dt;
        e.y += e.vy * dt;
        if (e.life > e.max || e.y < -8) embers[i] = spawn(false);
        const a = Math.sin(Math.min(1, e.life / e.max) * Math.PI) * 0.85;
        ctx.fillStyle = i % 4 === 0 ? `rgba(251,191,36,${a})` : `rgba(249,115,22,${a})`;
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.r, 0, 7);
        ctx.fill();
      });
      raf = requestAnimationFrame(frame);
    };
    const sync = () => {
      cancelAnimationFrame(raf);
      if (!visible || document.hidden) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };
    const io = new IntersectionObserver(([x]) => {
      visible = x.isIntersecting;
      sync();
    });
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    io.observe(canvas);
    document.addEventListener('visibilitychange', sync);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      document.removeEventListener('visibilitychange', sync);
    };
  }, []);
  return <canvas ref={ref} aria-hidden="true" className={className} />;
}
