'use client';

/** Numbered section label, e.g. "01 / HOW IT WORKS". */
export function TypeLabel({ text, className = '' }: { text: string; className?: string }) {
  return <span className={`font-mono text-[14px] font-bold ${className}`}>{text}</span>;
}
