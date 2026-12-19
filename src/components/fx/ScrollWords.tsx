'use client';
import { useRef } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'motion/react';

type Tag = 'h1' | 'h2' | 'p';

/**
 * One huge uppercase statement that lights up word by word as it scrolls into view.
 * Words go from hidden to full opacity (never half-visible at rest, so contrast checks stay honest).
 * Under reduced motion MotionConfig skips nothing here, so we also respect the media query in CSS (.sw-word).
 */
export function ScrollWords({ text, as = 'h2', className = '', accentLast = false }: { text: string; as?: Tag; className?: string; accentLast?: boolean }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.92', 'start 0.42'] });
  const words = text.split(' ');
  const M = motion[as];
  return (
    <M ref={ref} className={`statement ${className}`}>
      {words.map((w, i) => (
        <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} accent={accentLast && i === words.length - 1}>
          {w}
        </Word>
      ))}
    </M>
  );
}

function Word({ children, progress, range, accent }: { children: string; progress: MotionValue<number>; range: [number, number]; accent: boolean }) {
  const opacity = useTransform(progress, range, [0, 1]);
  const y = useTransform(progress, range, ['0.35em', '0em']);
  return (
    <>
      <motion.span className={`sw-word inline-block ${accent ? 'statement-accent' : ''}`} style={{ opacity, y }}>
        {children}
      </motion.span>{' '}
    </>
  );
}
