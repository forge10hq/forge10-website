'use client';
import { useRef, useState } from 'react';
import { motion, useInView, useMotionValueEvent, useScroll, useSpring } from 'motion/react';
import { site } from '@/content';
import { Scene, Eyebrow } from './fx/Scene';
import { ScrollWords } from './fx/ScrollWords';
import { MOCKS } from './Mocks';
import { ShortlistShowcase } from './ShortlistShowcase';

const STEPS = site.how.steps;

/**
 * Dark scene. Desktop (lg+): the track is tall and its content pinned; scrolling lights the six steps one by
 * one, draws the connecting line and swaps the product mock. Phones: a vertical timeline, each step lights
 * up as it enters view with its mock underneath. Ends with the animated top-10 shortlist.
 */
export function HowItWorks() {
  const track = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: track, offset: ['start start', 'end end'] });
  const { scrollYProgress: mobileProgress } = useScroll({ target: track, offset: ['start 0.7', 'end 0.7'] });
  const line = useSpring(scrollYProgress, { stiffness: 200, damping: 40, restDelta: 0.001 });
  const lineMobile = useSpring(mobileProgress, { stiffness: 200, damping: 40, restDelta: 0.001 });
  const [active, setActive] = useState(0);
  useMotionValueEvent(scrollYProgress, 'change', (v) => setActive(Math.min(STEPS.length - 1, Math.max(0, Math.floor(v * STEPS.length * 1.04)))));

  return (
    <Scene id="how" tone="ink" reveal label="How it works">
      <div ref={track} className="relative lg:h-[560vh]">
        <div className="lg:sticky lg:top-0 lg:flex lg:h-[100svh] lg:items-center lg:overflow-hidden">
          <div className="mx-auto grid w-full max-w-[1280px] gap-10 px-5 pb-20 pt-24 sm:px-8 lg:grid-cols-[1fr_1.05fr] lg:gap-16 lg:py-0 lg:pt-[72px]">
            <div className="flex flex-col gap-7">
              <div className="flex flex-col gap-4">
                <Eyebrow tone="ink">{site.how.eyebrow}</Eyebrow>
                <ScrollWords text={site.how.statement} className="text-[clamp(44px,5.6vw,84px)]" accentLast />
              </div>

              <ol className="relative m-0 flex list-none flex-col gap-1 p-0 lg:gap-0">
                <span aria-hidden="true" className="absolute bottom-6 left-[19px] top-6 w-[3px] bg-soot" />
                <motion.span aria-hidden="true" className="absolute bottom-6 left-[19px] top-6 hidden w-[3px] origin-top bg-ember lg:block" style={{ scaleY: line }} />
                <motion.span aria-hidden="true" className="absolute bottom-6 left-[19px] top-6 w-[3px] origin-top bg-ember lg:hidden" style={{ scaleY: lineMobile }} />
                {STEPS.map((s, i) => (
                  <Step key={s.title} i={i} past={i <= active} current={i === active} title={s.title} body={s.body} />
                ))}
              </ol>
            </div>

            <div className="relative hidden lg:block" aria-hidden="true">
              <div className="relative mx-auto h-[min(560px,70svh)] w-full max-w-[540px]">
                {MOCKS.map((Mock, i) => (
                  <div key={i} data-on={i === active} className={`mock-stage absolute inset-0 flex items-center ${i === active ? 'is-active' : ''}`}>
                    <div className="w-full">
                      <p className="m-0 mb-3 font-mono text-[12px] font-bold uppercase tracking-[0.12em] text-ash">
                        Step {i + 1} of {STEPS.length}
                      </p>
                      <Mock />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <ShortlistShowcase />
    </Scene>
  );
}

function Step({ i, past, current, title, body }: { i: number; past: boolean; current: boolean; title: string; body: string }) {
  const ref = useRef<HTMLLIElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.35 });
  const Mock = MOCKS[i];
  return (
    <li ref={ref} data-past={past} data-current={current} data-seen={seen} className="step relative grid grid-cols-[40px_1fr] gap-x-4 py-3 lg:py-[10px]">
      <span className="step-num relative z-10 grid size-[40px] place-items-center rounded-chip border-2 border-paper bg-ink font-mono text-[15px] font-bold text-paper">
        {i + 1}
      </span>
      <div className="flex flex-col gap-1 pt-[6px]">
        <h3 className="step-title m-0 font-display text-[21px] font-extrabold leading-[1.15] tracking-[-0.01em] sm:text-[23px]">{title}</h3>
        <div className="step-body">
          <p className="m-0 max-w-[480px] pt-1 text-[16px] leading-[1.5] text-smoke">{body}</p>
        </div>
      </div>
      <div className="col-span-2 mt-4 lg:hidden" aria-hidden="true" data-on={seen}>
        <Mock />
      </div>
    </li>
  );
}
