'use client';
import { useRef, type ReactNode } from 'react';

/**
 * Pulls its child a few pixels toward the pointer and tilts it slightly (desktop, fine pointer only).
 * Works on a wrapper so the child's own hover/press transform (the .nb lift) stays intact.
 */
export function Magnetic({ children, strength = 10, className = '' }: { children: ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const ok = () =>
    typeof window !== 'undefined' &&
    window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  return (
    <span
      ref={ref}
      className={`magnetic inline-block ${className}`}
      onPointerMove={(e) => {
        if (!ok() || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
        const dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
        ref.current.style.transform = `translate(${dx * strength}px, ${dy * strength * 0.6}px) rotateX(${-dy * 6}deg) rotateY(${dx * 6}deg)`;
      }}
      onPointerLeave={() => {
        if (ref.current) ref.current.style.transform = '';
      }}
    >
      {children}
    </span>
  );
}
