'use client';
import { useEffect, useRef } from 'react';
import { animate, useInView } from 'motion/react';

/**
 * A number that counts up when it scrolls into view. The final value is in the static HTML
 * (no-JS and crawlers see it); tabular figures keep the width fixed, so nothing shifts.
 */
export function Counter({ to, from = 0, duration = 1.2, prefix = '', suffix = '', className = '' }: { to: number; from?: number; duration?: number; prefix?: string; suffix?: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!started.current && !inView) {
      el.textContent = `${prefix}${from}${suffix}`;
      return;
    }
    if (started.current || !inView) return;
    started.current = true;
    const c = animate(from, to, { duration, ease: [0.16, 1, 0.3, 1], onUpdate: (v) => (el.textContent = `${prefix}${Math.round(v)}${suffix}`) });
    return () => c.stop();
  }, [inView, from, to, duration, prefix, suffix]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {`${prefix}${to}${suffix}`}
    </span>
  );
}
