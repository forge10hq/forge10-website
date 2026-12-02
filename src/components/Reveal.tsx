'use client';
import type { CSSProperties, ReactNode } from 'react';
import { motion, type Variants } from 'motion/react';

type Tag = 'div' | 'section' | 'ul' | 'ol' | 'li' | 'span';
type Props = { children: ReactNode; className?: string; style?: CSSProperties; id?: string; as?: Tag };

export const revealParent: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.06 } } };
export const revealChild: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 380, damping: 32 } },
};

/** Reveals once on scroll; direct <RevealItem> children fade + rise 16px, staggered 60ms. */
export function Reveal({ children, className, style, id, as = 'div' }: Props) {
  const M = motion[as];
  return (
    <M
      id={id}
      className={className}
      style={style}
      variants={revealParent}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.1 }}
    >
      {children}
    </M>
  );
}

export function RevealItem({ children, className, style, as = 'div' }: Props) {
  const M = motion[as];
  return (
    <M className={className} style={style} variants={revealChild}>
      {children}
    </M>
  );
}
