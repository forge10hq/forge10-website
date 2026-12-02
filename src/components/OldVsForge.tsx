'use client';
import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import { Reveal, RevealItem } from './Reveal';
import { TypeLabel } from './TypeLabel';

const old = [
  'Put it on LinkedIn, a Google Form or your careers page',
  '500 resumes that all look the same',
  'Filter by college name and keywords',
  'Hope a referral works out',
];
const forge = [
  '→ One real problem from your product',
  '→ Builders from anywhere ship a solution',
  '→ We judge the work, not the CV',
  "→ You interview ten people who've already done it",
];

const STRIKE_GAP = 0.28;

export function OldVsForge() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const reduced = useReducedMotion();
  const stampAt = 0.3 + old.length * STRIKE_GAP + 0.1;

  return (
    <section className="mx-auto flex max-w-[1200px] flex-col gap-8 px-6 pb-24">
      <TypeLabel text="02 / THE OLD WAY VS. THE FORGE" />
      <Reveal className="flex flex-wrap gap-7">
        <RevealItem className="flex min-w-0 flex-[1_1_360px] flex-col gap-4 rounded-card border-2 border-stone bg-paper-2 p-[30px] text-muted">
          <span className="font-mono text-[13px] font-bold">HOW MOST HIRING WORKS</span>
          <span className="font-display text-[30px] font-extrabold leading-[1.1]">Post a job → pray</span>
          <div ref={ref}>
            <ul className="m-0 flex list-none flex-col gap-[10px] p-0 text-[17px]">
              {old.map((t, i) => (
                <li key={t}>
                  {/* strike line drawn left → right, wraps line by line */}
                  <motion.span
                    className="[box-decoration-break:clone] [-webkit-box-decoration-break:clone]"
                    style={{
                      backgroundImage: 'linear-gradient(currentColor, currentColor)',
                      backgroundRepeat: 'no-repeat',
                      backgroundPosition: '0 58%',
                    }}
                    initial={{ backgroundSize: '0% 1.5px' }}
                    animate={inView || reduced ? { backgroundSize: '100% 1.5px' } : undefined}
                    transition={{ duration: reduced ? 0 : 0.32, ease: [0.65, 0, 0.35, 1], delay: reduced ? 0 : 0.3 + i * STRIKE_GAP }}
                  >
                    {t}
                  </motion.span>
                </li>
              ))}
            </ul>
          </div>
        </RevealItem>
        <RevealItem className="flex min-w-0 flex-[1_1_424px]">
          {/* stamp: scale 1.04 → 1 while the ember shadow slides 0 → 8px (--sh inherits into .lift) */}
          <motion.div
            className="flex w-full"
            style={{ ['--shc' as string]: '#FF5B1F' }}
            initial={{ scale: 1.04, ['--sh' as string]: '0px' }}
            animate={inView || reduced ? { scale: 1, ['--sh' as string]: '8px' } : undefined}
            transition={{ type: 'spring', stiffness: 520, damping: 22, delay: reduced ? 0 : stampAt }}
          >
            <div className="lift flex min-w-0 flex-1 flex-col gap-4 rounded-card border-2 border-ink bg-card p-[30px]">
            <span className="font-mono text-[13px] font-bold">HOW FORGE10 WORKS</span>
            <span className="font-display text-[30px] font-extrabold leading-[1.1]">Real problem → real proof</span>
            <ul className="m-0 flex list-none flex-col gap-[10px] p-0 text-[17px] font-medium">
              {forge.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            </div>
          </motion.div>
        </RevealItem>
      </Reveal>
    </section>
  );
}
