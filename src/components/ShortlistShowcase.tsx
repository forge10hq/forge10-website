'use client';
import { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { site, pilotMailto, demoShortlist as d } from '@/content';
import { ScrollWords } from './fx/ScrollWords';
import { Counter } from './fx/Counter';
import { Magnetic } from './fx/Magnetic';
import { Btn } from './Btn';

/**
 * The finale of "How it works": an animated HTML mock of the shortlist the company receives.
 * Fictional demo data (same as the live demo role), clearly labelled as a demo.
 */
export function ShortlistShowcase() {
  const f = site.how.finale;
  const board = useRef<HTMLDivElement>(null);
  const on = useInView(board, { once: true, amount: 0.2 });

  return (
    <div id="demo" className="mx-auto flex max-w-[1280px] scroll-mt-[72px] flex-col gap-10 px-5 pb-28 pt-10 sm:px-8 lg:pt-24">
      <div className="flex flex-col gap-4">
        <ScrollWords text={f.statement} className="text-[clamp(52px,11vw,168px)]" accentLast />
        <p className="m-0 max-w-[620px] text-[18px] leading-[1.5] text-smoke sm:text-[20px]">{f.sub}</p>
      </div>

      <div ref={board} data-on={on} className="showcase rounded-card border-2 border-line bg-paper p-4 text-ink sm:p-7" style={{ boxShadow: '10px 10px 0 #F97316' }}>
        <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-line pb-4">
          <div>
            <p className="m-0 font-mono text-[12px] font-bold uppercase tracking-[0.1em] text-muted">{d.company} · shortlist</p>
            <p className="m-0 font-display text-[24px] font-extrabold tracking-[-0.02em] sm:text-[28px]">{d.role}</p>
          </div>
          <span className="rounded-chip border-2 border-line bg-ember text-coal px-3 py-1 font-mono text-[12px] font-bold uppercase tracking-[0.08em]">{f.label}</span>
        </div>

        <dl className="m-0 grid grid-cols-2 gap-3 py-5 sm:grid-cols-4">
          {d.funnel.map((x, i) => (
            <div key={x.label} className={`rounded-btn border-2 border-line p-3 ${i === d.funnel.length - 1 ? 'bg-ember text-coal' : 'bg-card'}`}>
              <dt className="font-mono text-[11px] font-bold uppercase tracking-[0.08em]">{x.label}</dt>
              <dd className="m-0 font-display text-[34px] font-extrabold leading-none tracking-[-0.03em]">
                <Counter to={x.value} duration={1} />
              </dd>
            </div>
          ))}
        </dl>

        <ol className="m-0 grid list-none gap-4 p-0 lg:grid-cols-3">
          {d.top.map((c, i) => (
            <motion.li
              key={c.rank}
              initial={{ opacity: 0, y: 28 }}
              animate={on ? { opacity: 1, y: 0 } : undefined}
              transition={{ type: 'spring', stiffness: 260, damping: 26, delay: 0.1 + i * 0.12 }}
              className="lift flex flex-col gap-3 rounded-card border-2 border-line bg-card p-5"
              style={{ ['--sh' as string]: '5px' }}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="font-mono text-[12px] font-bold text-ember-ink">#{c.rank}</span>
                  <p className="m-0 font-display text-[24px] font-extrabold leading-[1.05] tracking-[-0.02em]">{c.name}</p>
                </div>
                <span className="font-display text-[52px] font-extrabold leading-[0.85] tracking-[-0.05em]">
                  <Counter to={c.overall} duration={1.3} />
                </span>
              </div>
              <ul className="m-0 flex list-none flex-col gap-[7px] p-0">
                {c.scores.map((s, k) => (
                  <li key={k} className="grid grid-cols-[1fr_96px_26px] items-center gap-2 text-[13px]">
                    <span>{d.scoreLabels[k]}</span>
                    <span className="h-[10px] overflow-hidden rounded-full border-2 border-line bg-paper">
                      <span className="bar-fill block h-full bg-ember" style={{ width: `${s}%`, transitionDelay: `${0.25 + i * 0.12 + k * 0.08}s` }} />
                    </span>
                    <span className="text-right font-mono text-[12px] font-bold">{s}</span>
                  </li>
                ))}
              </ul>
              <p className="m-0 text-[14px] leading-[1.45]">
                <b>Strength:</b> {c.strength}
              </p>
              <p className="m-0 text-[14px] leading-[1.45] text-body">
                <b className="text-ink">Watch out:</b> {c.watch}
              </p>
            </motion.li>
          ))}
        </ol>

        <ol className="m-0 mt-5 flex list-none flex-col overflow-hidden p-0" start={4}>
          {d.rest.map((c, i) => (
            <motion.li
              key={c.rank}
              initial={{ opacity: 0, x: 40 }}
              animate={on ? { opacity: 1, x: 0 } : undefined}
              transition={{ type: 'spring', stiffness: 300, damping: 30, delay: 0.55 + i * 0.07 }}
              className="grid grid-cols-[34px_1fr_auto] items-center gap-3 border-b-2 border-dotted border-hairline py-[10px] text-[14px] sm:grid-cols-[34px_160px_1fr_auto]"
            >
              <span className="grid size-[28px] place-items-center rounded-chip border-2 border-line font-mono text-[12px] font-bold">{c.rank}</span>
              <span className="font-semibold">{c.name}</span>
              <span className="hidden text-body sm:block">{c.note}</span>
              <span className="font-mono text-[14px] font-bold">{c.overall}</span>
            </motion.li>
          ))}
        </ol>
        <p className="m-0 mt-4 font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-muted">
          Fictional candidates. In the real report every row opens the code, the transcript and the evidence.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <Magnetic>
          <Btn href={pilotMailto} sh={5} spark className="bg-ember text-coal px-6 py-[15px] text-[17px] font-bold" style={{ ['--shc' as string]: 'var(--color-shade)' }}>
            {site.pilot.cta} →
          </Btn>
        </Magnetic>
      </div>
    </div>
  );
}
