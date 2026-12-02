'use client';
import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'motion/react';

/** Numbered section label that types itself like a terminal, with a block cursor that leaves after 1.5s. */
export function TypeLabel({ text, className = '' }: { text: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -8% 0px' });
  const reduced = useReducedMotion();
  const [n, setN] = useState(0);
  const [cursor, setCursor] = useState(false);

  useEffect(() => {
    if (!inView) return;
    if (reduced) {
      setN(text.length);
      return;
    }
    setCursor(true);
    let i = 0;
    let hide: ReturnType<typeof setTimeout>;
    const t = setInterval(() => {
      i++;
      setN(i);
      if (i >= text.length) {
        clearInterval(t);
        hide = setTimeout(() => setCursor(false), 1500);
      }
    }, 38);
    return () => {
      clearInterval(t);
      clearTimeout(hide);
    };
  }, [inView, reduced, text]);

  return (
    <span ref={ref} className={`font-mono text-[14px] font-bold ${className}`}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.slice(0, n)}
        {cursor && <span className="cursor -mr-[calc(0.6em+2px)]" />}
        <span className="invisible">{text.slice(n)}</span>
      </span>
    </span>
  );
}
