'use client';
import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { site, pilotMailto } from '@/content';
import { Btn } from './Btn';
import { Magnetic } from './fx/Magnetic';
import { Embers } from './fx/Embers';
import { SparkField } from './fx/SparkField';

/**
 * Dark opening scene. The headline is in the static HTML and rises in with pure CSS on first paint
 * (no JS needed, so LCP is not held back by hydration). The anvil drifts with scroll; sparks are a canvas.
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const anvilY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const gridY = useTransform(scrollYProgress, [0, 1], ['0px', '120px']);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '-12%']);
  let n = 0;
  const delay = () => ({ animationDelay: `${80 + n++ * 70}ms` });

  return (
    <section ref={ref} id="top" aria-label="Forge10" className="on-ink relative isolate flex min-h-[100svh] items-center overflow-hidden bg-paper text-ink">
      <motion.div aria-hidden="true" className="ink-grid absolute inset-[-140px_0_0_0] -z-10" style={{ y: gridY }} />
      <div aria-hidden="true" className="hero-glow absolute inset-0 -z-10" />
      <Embers className="pointer-events-none absolute inset-0 -z-10 size-full" />

      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-6 px-5 pb-14 pt-[100px] sm:px-8 lg:pb-16">
        <motion.div style={{ y: textY }} className="relative z-10 flex flex-col items-start gap-6">
          <p className="rise m-0 flex items-center gap-3 font-mono text-[12px] font-bold uppercase tracking-[0.14em] text-ember sm:text-[13px]" style={delay()}>
            <span className="live-dot" aria-hidden="true" />
            {site.hero.eyebrow}
          </p>
          <h1 className="m-0 font-display text-[clamp(44px,8.4vw,124px)] font-extrabold uppercase leading-[0.9] tracking-[-0.045em]">
            {site.hero.lines.map((line, li) => (
              <span key={line} className="block">
                {line.split(' ').map((w) => (
                  <span key={w} className={`rise mr-[0.2em] ${li === 1 ? 'text-ember' : ''}`} style={delay()}>
                    {w}
                  </span>
                ))}
              </span>
            ))}
          </h1>
        </motion.div>

        <div className="grid items-center gap-4 lg:grid-cols-[1.1fr_1fr] lg:gap-10">
          <motion.div style={{ y: textY }} className="relative z-10 flex flex-col items-start gap-6">
            <p className="rise m-0 max-w-[600px] text-[18px] leading-[1.5] text-smoke sm:text-[20px]" style={delay()}>
              {site.hero.sub}
            </p>
            <div className="rise flex flex-wrap items-center gap-4 pt-1" style={delay()}>
              <Magnetic>
                <Btn href={site.links.demo} sh={5} spark className="bg-ember text-coal px-6 py-[15px] text-[17px] font-bold" style={{ ['--shc' as string]: 'var(--color-shade)' }}>
                  See the demo
                </Btn>
              </Magnetic>
              <Magnetic>
                <Btn href={pilotMailto} sh={5} className="bg-card px-6 py-[15px] text-[17px] font-bold" style={{ ['--shc' as string]: '#F97316' }}>
                  Run a free pilot
                </Btn>
              </Magnetic>
            </div>
            <p className="rise m-0 font-mono text-[12px] font-medium uppercase tracking-[0.1em] text-ash" style={delay()}>
              {site.hero.status}
            </p>
          </motion.div>

          <motion.div style={{ y: anvilY }} className="relative mx-auto aspect-square w-full max-w-[260px] sm:max-w-[340px] lg:-mt-24 lg:max-w-[400px]" aria-hidden="true">
            <SparkField className="absolute inset-0 h-full w-full" x0={0.44} x1={0.69} emitY={0.37} />
            <svg viewBox="0 0 120 120" className="hero-anvil relative h-full w-full">
              <path d="M30 50 H106 V64 H90 C84 64 80 68 80 74 V82 H92 V96 H28 V82 H40 V74 C40 68 36 64 30 64 C21 64 13 60 6 57 C13 53 21 50 30 50 Z" fill="var(--color-ink)" />
              <rect className="anvil-bar" x="52" y="43" width="32" height="7" rx="3.5" fill="#F97316" />
              <g className="anvil-sparks" stroke="#F97316" strokeWidth="5" strokeLinecap="round">
                <line x1="68" y1="33" x2="68" y2="13" />
                <line x1="55" y1="35" x2="45" y2="21" />
                <line x1="81" y1="35" x2="91" y2="21" />
              </g>
            </svg>
          </motion.div>
        </div>
      </div>

      <a href="#problem" className="scroll-cue absolute bottom-5 left-1/2 hidden -translate-x-1/2 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-ash hover:no-underline lg:flex">
        Scroll
        <span aria-hidden="true" className="scroll-cue-line" />
      </a>
    </section>
  );
}
