'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { animate, motion, useInView, useReducedMotion, type Variants } from 'motion/react';
import { site, mailto } from '@/content';
import { Btn } from './Btn';
import { Reveal, RevealItem } from './Reveal';
import { TypeLabel } from './TypeLabel';

const chips = ['DONE FOR YOU', '~3 WEEKS', 'YOUR BRAND IN FRONT OF BUILDERS'];

const chipRow: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.08, delayChildren: 0.25 } } };
const chipPop: Variants = {
  hidden: { opacity: 0, scale: 0.7 },
  show: { opacity: 1, scale: 1, transition: { type: 'spring', stiffness: 600, damping: 20 } },
};

const LEADER_GAP = 0.15;

function Line({ k, v, i, play }: { k: string; v: React.ReactNode; i: number; play: boolean }) {
  return (
    <div className="flex items-baseline gap-2 text-[16px]">
      <span>{k}</span>
      <motion.span
        aria-hidden="true"
        className="flex-1 origin-left border-b-2 border-dotted border-ink"
        initial={{ scaleX: 0 }}
        animate={play ? { scaleX: 1 } : undefined}
        transition={{ duration: 0.5, ease: [0.65, 0, 0.35, 1], delay: 0.15 + i * LEADER_GAP }}
      />
      <span className="font-bold">{v}</span>
    </div>
  );
}

/** "Resumes you read": counts 500 → 0. */
function Countdown({ play, onDone }: { play: boolean; onDone: () => void }) {
  const reduced = useReducedMotion();
  const [n, setN] = useState(500);
  useEffect(() => {
    if (!play) return;
    if (reduced) {
      setN(0);
      onDone();
      return;
    }
    const c = animate(500, 0, {
      duration: 1.3,
      delay: 0.15 + 2 * LEADER_GAP + 0.3,
      ease: [0.25, 0.1, 0.25, 1],
      onUpdate: (v) => setN(Math.round(v)),
      onComplete: onDone,
    });
    return () => c.stop();
  }, [play, reduced, onDone]);
  return (
    <>
      <span className="sr-only">0</span>
      <span aria-hidden="true" className="tabular-nums">
        {n}
      </span>
    </>
  );
}

export function Startups() {
  const ref = useRef<HTMLDivElement>(null);
  const play = useInView(ref, { once: true, amount: 0.4 });
  const [counted, setCounted] = useState(false);
  const onCounted = useCallback(() => setCounted(true), []);
  const reduced = useReducedMotion();

  return (
    <section id="startups" className="on-ink border-b-2 border-ink bg-ink text-paper">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-12 px-6 py-24">
        <Reveal className="flex min-w-0 flex-[999_1_480px] flex-col gap-5">
          <TypeLabel text="04 / FOR STARTUPS" className="text-ember" />
          <RevealItem>
            <h2 className="m-0 font-display text-[clamp(36px,4.6vw,58px)] font-extrabold leading-none tracking-[-0.03em]">
              Stop reading 500 resumes. Watch 10 people build.
            </h2>
          </RevealItem>
          <RevealItem>
            <p className="m-0 text-[18px] leading-[1.6] text-smoke">
              Tell us the role and we run everything: the problem, the builders, the judging, the venue. You show
              up for the final and meet ten people who&apos;ve already done the job once.
            </p>
          </RevealItem>
          <motion.div
            className="flex flex-wrap gap-[10px] font-mono text-[13px] font-bold"
            variants={chipRow}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.5 }}
          >
            {chips.map((c) => (
              <motion.span key={c} variants={chipPop} className="rounded-chip border-2 border-paper px-[10px] py-[6px]">
                {c}
              </motion.span>
            ))}
          </motion.div>
        </Reveal>
        <Reveal className="flex min-w-0 flex-[1_1_440px]">
          <RevealItem className="flex min-w-0 flex-1">
            <div
              ref={ref}
              className="lift on-paper flex min-w-0 flex-1 flex-col gap-[14px] rounded-card border-2 border-paper bg-paper p-7 font-mono text-ink"
              style={{ ['--sh' as string]: '8px', ['--shc' as string]: '#FF5B1F' }}
            >
              <span className="text-[13px] font-bold">THE LEDGER · PILOT SEASON</span>
              <Line i={0} play={play} k="Pilot hackathon" v={site.pricing.pilotHackathon} />
              <Line i={1} play={play} k="Per successful hire" v={site.pricing.perHire} />
              <Line i={2} play={play} k="Resumes you read" v={<Countdown play={play} onDone={onCounted} />} />
              <Line
                i={3}
                play={play}
                k="Builders pay"
                v={
                  <motion.span
                    className="inline-block"
                    initial={{ scale: 1.8, opacity: 0, rotate: -8 }}
                    animate={counted || reduced ? { scale: 1, opacity: 1, rotate: 0 } : undefined}
                    transition={{ type: 'spring', stiffness: 700, damping: 16 }}
                  >
                    ₹0
                  </motion.span>
                }
              />
              <span className="font-sans text-[14px] leading-[1.5] text-muted">No hire, no hiring fee.</span>
              <Btn
                href={mailto}
                sh={4}
                spark
                className="self-start bg-ember px-[22px] py-[14px] font-sans text-[16px] font-bold"
              >
                Book a call →
              </Btn>
            </div>
          </RevealItem>
        </Reveal>
      </div>
    </section>
  );
}
