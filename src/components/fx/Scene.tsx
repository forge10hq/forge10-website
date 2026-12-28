'use client';
import { useRef, type ReactNode } from 'react';
import { motion, useMotionTemplate, useScroll, useTransform } from 'motion/react';

/**
 * A full-viewport "scene". Both tones are dark; they differ in accents ('paper' boxes the last word in ember).
 * With `reveal`, the scene opens with a clip-path wipe as it scrolls in (scroll-linked, transform-free).
 */
export function Scene({ id, tone, reveal = false, className = '', children, label }: { id?: string; tone: 'ink' | 'paper'; reveal?: boolean; className?: string; children: ReactNode; label?: string }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 0.15'] });
  const inset = useTransform(scrollYProgress, [0, 1], [7, 0]);
  const clip = useMotionTemplate`inset(${inset}% ${inset}% 0% ${inset}%)`;
  const toneClass = tone === 'ink' ? 'on-ink bg-paper text-ink' : 'bg-paper text-ink';
  return (
    <motion.section
      ref={ref}
      id={id}
      aria-label={label}
      data-tone={tone}
      className={`scene relative ${toneClass} ${className}`}
      style={reveal ? { clipPath: clip } : undefined}
    >
      {children}
    </motion.section>
  );
}

/** Mono uppercase eyebrow, e.g. "02 / HOW IT WORKS". */
export function Eyebrow({ children, tone = 'paper' }: { children: ReactNode; tone?: 'ink' | 'paper' }) {
  return (
    <p className={`m-0 font-mono text-[13px] font-bold uppercase tracking-[0.12em] ${tone === 'ink' ? 'text-ember' : 'text-ember-ink'}`}>
      {children}
    </p>
  );
}
