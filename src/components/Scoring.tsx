'use client';
import { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { site } from '@/content';
import { Scene, Eyebrow } from './fx/Scene';
import { ScrollWords } from './fx/ScrollWords';
import { Counter } from './fx/Counter';

/** Light scene: four big weights count up and their bars grow; the resume gets a struck-through zero. */
export function Scoring() {
  const s = site.scoring;
  const grid = useRef<HTMLDivElement>(null);
  const on = useInView(grid, { once: true, amount: 0.3 });
  return (
    <Scene id="scoring" tone="paper" label="The scoring" className="paper-grid">
      <div className="mx-auto flex min-h-[100svh] max-w-[1280px] flex-col justify-center gap-12 px-5 py-24 sm:px-8 lg:py-32">
        <div className="flex flex-col gap-4">
          <Eyebrow>{s.eyebrow}</Eyebrow>
          <ScrollWords text={s.statement} className="text-[clamp(52px,11vw,168px)]" accentLast />
        </div>

        <div ref={grid} data-on={on} className="weights grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {s.weights.map((w, i) => (
            <motion.div
              key={w.label}
              initial={{ opacity: 0, y: 30, scale: 0.92 }}
              animate={on ? { opacity: 1, y: 0, scale: 1 } : undefined}
              transition={{ type: 'spring', stiffness: 260, damping: 24, delay: i * 0.1 }}
              className="lift tilt-card flex flex-col gap-4 rounded-card border-2 border-line bg-card p-6"
              style={{ ['--sh' as string]: '6px' }}
            >
              <div className="font-display text-[88px] font-extrabold leading-[0.8] tracking-[-0.06em] sm:text-[104px]">
                <Counter to={w.value} duration={1.2} />
                <span className="text-[0.45em] tracking-[-0.02em]">%</span>
              </div>
              <div className="h-[14px] overflow-hidden rounded-full border-2 border-line bg-paper">
                <span className="weight-fill block h-full bg-ember" style={{ width: `${(w.value / 30) * 100}%`, transitionDelay: `${0.2 + i * 0.1}s` }} />
              </div>
              <h3 className="m-0 font-display text-[24px] font-extrabold tracking-[-0.02em]">{w.label}</h3>
              <p className="m-0 text-[16px] leading-[1.5] text-body">{w.body}</p>
            </motion.div>
          ))}
        </div>

        <div className="flex flex-col items-start gap-5 rounded-card border-2 border-dashed border-line bg-paper-2 p-6 sm:flex-row sm:items-center sm:gap-8 sm:p-8">
          <div className="font-display text-[88px] font-extrabold leading-[0.8] tracking-[-0.06em]" aria-hidden="true">
            <span className="strike-zero">+0</span>
          </div>
          <div className="flex flex-col gap-2">
            <h3 className="m-0 font-display text-[28px] font-extrabold tracking-[-0.02em]">{s.resume.title}</h3>
            <p className="m-0 max-w-[620px] text-[17px] leading-[1.5] text-body">{s.resume.body}</p>
          </div>
        </div>
      </div>
    </Scene>
  );
}
