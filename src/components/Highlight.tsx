'use client';
import { useRef, type ReactNode } from 'react';
import { useInView } from 'motion/react';

/**
 * Ember highlighter behind key words. Draws left → right (background-size 0% → 100%).
 * mode "load": draws on first paint after `delay`; mode "view": draws when scrolled into view.
 * Change `replay` to draw it again.
 */
export function Highlight({
  children,
  mode = 'view',
  delay = 0,
  replay = 0,
}: {
  children: ReactNode;
  mode?: 'load' | 'view';
  delay?: number;
  replay?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -15% 0px' });
  const play = mode === 'load' || inView;
  return (
    <span
      key={replay}
      ref={ref}
      className={`hl ${play ? 'hl-draw' : 'hl-wait'}`}
      style={{ animationDelay: `${delay}ms` }}
    >
      {children}
    </span>
  );
}
