'use client';
import type { CSSProperties, MouseEvent, ReactNode } from 'react';
import { burstFromEvent } from './sparks';

type Props = {
  href: string;
  children: ReactNode;
  /** resting hard-shadow offset in px (0 = none) */
  sh?: number;
  /** throw ember sparks from the click point */
  spark?: boolean;
  className?: string;
  style?: CSSProperties;
  ariaLabel?: string;
  onClick?: () => void;
};

/** A neo-brutalist link button: lifts on hover, sinks into its shadow on press. */
export function Btn({ href, children, sh = 0, spark, className = '', style, ariaLabel, onClick }: Props) {
  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    if (spark) burstFromEvent(e);
    onClick?.();
  };
  return (
    <a
      href={href}
      aria-label={ariaLabel}
      onClick={handle}
      className={`nb border-2 border-line rounded-btn ${className}`}
      style={{ ['--sh' as string]: `${sh}px`, ...style }}
    >
      {children}
    </a>
  );
}

/** The primary large CTA from the reference: ember, 5px shadow, 15px 24px, 700 17px. */
export const primaryCta = 'bg-ember text-coal px-6 py-[15px] font-bold text-[17px]';
/** The secondary large CTA: card bg, no shadow, 600 17px. */
export const secondaryCta = 'bg-card px-6 py-[15px] font-semibold text-[17px]';
