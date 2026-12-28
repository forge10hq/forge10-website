'use client';
import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { site } from '@/content';
import { Scene, Eyebrow } from './fx/Scene';
import { ScrollWords } from './fx/ScrollWords';
import { Counter } from './fx/Counter';
import { Reveal, RevealItem } from './Reveal';

/** Light scene: the statement lights up word by word; the two big numbers scale in and part ways with scroll. */
export function Problem() {
  const p = site.problem;
  const nums = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: nums, offset: ['start end', 'center 0.45'] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.55, 1]);
  const leftX = useTransform(scrollYProgress, [0, 1], ['18%', '0%']);
  const rightX = useTransform(scrollYProgress, [0, 1], ['-18%', '0%']);

  return (
    <Scene id="problem" tone="paper" label="The problem" className="paper-grid">
      <div className="mx-auto flex min-h-[100svh] max-w-[1280px] flex-col justify-center gap-12 px-5 py-24 sm:px-8 lg:py-32">
        <div className="flex flex-col gap-5">
          <Eyebrow>{p.eyebrow}</Eyebrow>
          <ScrollWords text={p.statement} className="text-[clamp(52px,11vw,168px)]" accentLast />
          <p className="m-0 max-w-[560px] text-[18px] leading-[1.5] text-body sm:text-[20px]">{p.intro}</p>
        </div>

        <div ref={nums} className="grid grid-cols-[1fr_auto_1fr] items-end gap-3 border-y-2 border-line py-8 sm:gap-8">
          <motion.div style={{ scale, x: leftX }} className="origin-bottom-left">
            <div className="font-display text-[clamp(72px,17vw,240px)] font-extrabold leading-[0.82] tracking-[-0.06em]">
              <Counter to={p.numbers[0].value} duration={1.4} />
            </div>
            <p className="m-0 mt-3 font-mono text-[12px] font-bold uppercase tracking-[0.1em] text-muted sm:text-[14px]">{p.numbers[0].label}</p>
          </motion.div>
          <svg className="mb-10 h-[34px] w-[48px] sm:h-[48px] sm:w-[88px]" viewBox="0 0 88 48" aria-hidden="true">
            <path d="M2 24 H78 M60 6 L82 24 L60 42" fill="none" stroke="var(--color-ink)" strokeWidth="6" strokeLinecap="square" />
          </svg>
          <motion.div style={{ scale, x: rightX }} className="origin-bottom-right text-right">
            <div className="font-display text-[clamp(72px,17vw,240px)] font-extrabold leading-[0.82] tracking-[-0.06em]">
              <span className="ember-block">
                <Counter to={p.numbers[1].value} from={300} duration={1.6} />
              </span>
            </div>
            <p className="m-0 mt-3 font-mono text-[12px] font-bold uppercase tracking-[0.1em] text-muted sm:text-[14px]">{p.numbers[1].label}</p>
          </motion.div>
        </div>

        <Reveal as="ul" className="m-0 grid list-none gap-5 p-0 md:grid-cols-3">
          {p.points.map((pt, i) => (
            <RevealItem as="li" key={pt.title} className="lift tilt-card flex flex-col gap-3 rounded-card border-2 border-line bg-card p-6" style={{ ['--sh' as string]: '5px' }}>
              <span className="font-mono text-[13px] font-bold text-ember-ink">0{i + 1}</span>
              <h3 className="m-0 font-display text-[24px] font-extrabold leading-[1.1] tracking-[-0.02em]">{pt.title}</h3>
              <p className="m-0 text-[16px] leading-[1.55] text-body">{pt.body}</p>
            </RevealItem>
          ))}
        </Reveal>
      </div>
    </Scene>
  );
}
