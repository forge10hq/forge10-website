'use client';
import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion, type Variants } from 'motion/react';
import { Reveal, RevealItem, revealChild } from './Reveal';
import { TypeLabel } from './TypeLabel';

const cards = [
  { chip: '₹0', title: 'Always free', body: 'You never pay to compete. Startups and sponsors fund every hackathon.' },
  { chip: 'REAL', title: 'Real problems', body: 'Build what a startup actually needs, then keep it in your portfolio.' },
  { chip: 'SEEN', title: 'Founders see you', body: 'Finals happen with founders in the room, not behind an HR portal.' },
  { chip: 'CREW', title: 'People to build with', body: 'Find teammates and ship in public between hackathons.' },
];

const judge = [
  { text: 'Does it work?', on: true },
  { text: 'Did you actually ship it?', on: true },
  { text: 'Is the code readable?', on: true },
  { text: 'Can you explain your choices?', on: true },
  { text: "Which college you're from", on: false },
  { text: 'How fancy your resume is', on: false },
];

const cardGrid: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.09 } } };
const chipStamp: Variants = {
  hidden: { scale: 1.3, opacity: 0 },
  show: { scale: 1, opacity: 1, transition: { type: 'spring', stiffness: 700, damping: 18, delay: 0.12 } },
};

const CHAR_MS = 22;
const LINE_PAUSE = 90;

/**
 * "How we judge" as terminal output: lines type in one by one (all as "[ ]"),
 * then the four real criteria get their x ticked, then the last two are struck out.
 */
function JudgeList() {
  const ref = useRef<HTMLUListElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const reduced = useReducedMotion();
  const total = judge.reduce((n, j) => n + j.text.length + 4, 0);
  // step: chars typed so far (0..total), then ticks (total+1..total+4), then strikes
  const [typed, setTyped] = useState(0);
  const [ticks, setTicks] = useState(0);
  const [struck, setStruck] = useState(false);

  useEffect(() => {
    if (!inView) return;
    if (reduced) {
      setTyped(total);
      setTicks(4);
      setStruck(true);
      return;
    }
    const timers: ReturnType<typeof setTimeout>[] = [];
    let t = 0;
    let count = 0;
    judge.forEach((j) => {
      const len = j.text.length + 4;
      for (let c = 0; c < len; c++) {
        t += CHAR_MS;
        const n = ++count;
        timers.push(setTimeout(() => setTyped(n), t));
      }
      t += LINE_PAUSE;
    });
    for (let k = 1; k <= 4; k++) {
      t += 220;
      timers.push(setTimeout(() => setTicks(k), t));
    }
    timers.push(setTimeout(() => setStruck(true), t + 260));
    return () => timers.forEach(clearTimeout);
  }, [inView, reduced, total]);

  let offset = 0;
  return (
    <>
      <ul className="sr-only">
        {judge.map((j) => (
          <li key={j.text}>
            {j.on ? 'Counts: ' : 'Does not count: '}
            {j.text}
          </li>
        ))}
      </ul>
      <ul ref={ref} aria-hidden="true" className="m-0 flex list-none flex-col gap-[14px] p-0 text-[15px] leading-[1.45]">
        {judge.map((j, i) => {
          const full = `[${j.on && ticks > i ? 'x' : ' '}] ${j.text}`;
          const shown = Math.max(0, Math.min(full.length, typed - offset));
          offset += full.length;
          const typing = shown > 0 && shown < full.length;
          return (
            <li key={j.text} className={j.on ? '' : 'text-ash'}>
              <motion.span
                className="[box-decoration-break:clone] [-webkit-box-decoration-break:clone]"
                style={{
                  backgroundImage: 'linear-gradient(currentColor, currentColor)',
                  backgroundRepeat: 'no-repeat',
                  backgroundPosition: '0 55%',
                }}
                initial={{ backgroundSize: '0% 1.5px' }}
                animate={{ backgroundSize: !j.on && struck ? '100% 1.5px' : '0% 1.5px' }}
                transition={{ duration: reduced ? 0 : 0.35, ease: [0.65, 0, 0.35, 1], delay: reduced ? 0 : (i - 4) * 0.18 }}
              >
                {full.slice(0, shown)}
              </motion.span>
              {typing && <span className="cursor -mr-[calc(0.6em+2px)]" />}
              <span className="invisible">{full.slice(shown)}</span>
            </li>
          );
        })}
      </ul>
    </>
  );
}

export function Builders() {
  return (
    <section id="builders" className="border-y-2 border-ink bg-paper-2">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-10 px-6 py-24">
        <Reveal className="flex max-w-[820px] flex-col gap-4">
          <TypeLabel text="03 / FOR BUILDERS" />
          <RevealItem>
            <h2 className="m-0 font-display text-[clamp(36px,4.6vw,58px)] font-extrabold leading-none tracking-[-0.03em]">
              Your college name doesn&apos;t matter here. What you ship does.
            </h2>
          </RevealItem>
          <RevealItem>
            <p className="m-0 text-[18px] leading-[1.6] text-body">
              Tier 1, tier 3, dropout or self-taught. Everyone starts at zero and gets judged on the same work.
            </p>
          </RevealItem>
        </Reveal>
        <div className="flex flex-wrap items-stretch gap-7">
          <motion.div
            className="grid min-w-0 flex-[999_1_560px] grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-4"
            variants={cardGrid}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
          >
            {cards.map((c) => (
              <motion.div key={c.chip} variants={revealChild} className="flex">
                <div className="lift flex min-w-0 flex-1 flex-col gap-2 rounded-card border-2 border-ink bg-card p-[22px]">
                  <motion.span
                    variants={chipStamp}
                    className="self-start bg-ember px-[6px] py-[2px] font-mono text-[12px] font-bold"
                  >
                    {c.chip}
                  </motion.span>
                  <span className="font-display text-[22px] font-extrabold">{c.title}</span>
                  <span className="text-[16px] leading-[1.55] text-body">{c.body}</span>
                </div>
              </motion.div>
            ))}
          </motion.div>
          <Reveal className="flex min-w-0 flex-[1_1_356px]">
            <RevealItem className="on-ink flex min-w-0 flex-1 flex-col gap-4 rounded-card border-2 border-ink bg-ink p-[26px] font-mono text-paper">
              <span className="text-[13px] font-bold text-ember">HOW WE JUDGE</span>
              <JudgeList />
            </RevealItem>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
