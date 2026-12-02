'use client';
import { MotionConfig } from 'motion/react';

/** Respect prefers-reduced-motion everywhere: transform animations are skipped, opacity kept. */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
