'use client';
import { useRef } from 'react';
import { motion, useInView, useScroll, useSpring } from 'motion/react';
import { Reveal, RevealItem } from './Reveal';
import { TypeLabel } from './TypeLabel';

const steps = [
  {
    n: '01',
    title: 'A startup shares a role',
    body: 'Engineer, designer or product. They tell us what the person will actually do on day one.',
    chip: 'DAY 0',
  },
  {
    n: '02',
    title: 'We turn it into a challenge',
    body: 'A real problem from their product. Not a LeetCode puzzle, not a textbook question.',
    chip: 'DAY 1',
  },
  {
    n: '03',
    title: 'Builders ship',
    body: 'Solo or in a team. Online qualifier open to all of India, then an offline final with the founders in the room.',
    chip: 'WEEK 1–2',
  },
  {
    n: '04',
    title: 'Top 10 → interviews',
    body: 'The startup gets ten people judged on their work and talks to them directly.',
    chip: 'WEEK 3',
  },
];

/** Time chip that fills ember (scaleX overlay) once the progress line reaches it. */
function Chip({ label, always }: { label: string; always?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  // the line's tip sits at 65% of the viewport height
  const reached = useInView(ref, { margin: '0px 0px -35% 0px' });
  const on = always || reached;
  return (
    <span
      ref={ref}
      className="relative overflow-hidden rounded-chip border-2 border-ink px-2 py-1 font-mono text-[13px] font-bold"
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 origin-left bg-ember transition-transform duration-300 ease-[cubic-bezier(.34,1.56,.64,1)] motion-reduce:transition-none"
        style={{ transform: `scaleX(${on ? 1 : 0})` }}
      />
      <span className="relative">{label}</span>
    </span>
  );
}

export function HowItWorks() {
  const listRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 65%', 'end 65%'] });
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 });

  return (
    <section id="how" className="mx-auto flex max-w-[1200px] flex-wrap gap-12 px-6 py-24">
      <Reveal className="flex min-w-0 flex-[1_1_320px] flex-col gap-4">
        <TypeLabel text="01 / HOW IT WORKS" />
        <RevealItem>
          <h2 className="m-0 font-display text-[clamp(36px,4.6vw,58px)] font-extrabold leading-none tracking-[-0.03em]">
            Real problem in. Real offer out.
          </h2>
        </RevealItem>
        <RevealItem>
          <p className="m-0 text-[18px] leading-[1.6] text-body">One hackathon, one role, about three weeks.</p>
        </RevealItem>
      </Reveal>
      <div ref={listRef} className="relative min-w-0 flex-[999_1_560px]">
        {/* ember progress line, scroll-linked */}
        <motion.span
          aria-hidden="true"
          className="absolute -left-[14px] top-0 bottom-0 w-[3px] origin-top bg-ember"
          style={{ scaleY: progress }}
        />
        <Reveal as="ol" className="m-0 flex list-none flex-col border-b-2 border-ink p-0">
          {steps.map((s, i) => (
            <RevealItem
              as="li"
              key={s.n}
              className="flex flex-wrap items-baseline gap-x-6 gap-y-3 border-t-2 border-ink py-[22px]"
            >
              <span className="w-10 font-mono text-[18px] font-bold">
                {s.n}
              </span>
              <div className="flex flex-[1_1_300px] flex-col gap-[6px]">
                <span className="font-display text-[24px] font-extrabold">{s.title}</span>
                <span className="text-[16px] leading-[1.55] text-body">{s.body}</span>
              </div>
              <Chip label={s.chip} />
            </RevealItem>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
