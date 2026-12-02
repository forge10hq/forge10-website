'use client';
import type { CSSProperties, ReactNode } from 'react';

type Props = { children: ReactNode; className?: string; style?: CSSProperties; id?: string };

export function Reveal({ children, className, style, id }: Props) {
  return (
    <div id={id} className={className} style={style}>
      {children}
    </div>
  );
}

export function RevealItem({ children, className, style }: Props) {
  return (
    <div className={className} style={style}>
      {children}
    </div>
  );
}
