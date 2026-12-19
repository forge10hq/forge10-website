'use client';
import { useEffect } from 'react';
import Lenis from 'lenis';

/** Lenis smooth scrolling on top of native scroll (sticky and scroll-linked effects keep working). Off under reduced motion. */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const lenis = new Lenis({ autoRaf: true, lerp: 0.12, anchors: { offset: -72 } });
    return () => lenis.destroy();
  }, []);
  return null;
}
