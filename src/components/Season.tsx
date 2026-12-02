'use client';
import { site, mailto } from '@/content';
import { motion } from 'motion/react';
import { Btn } from './Btn';
import { Reveal, RevealItem } from './Reveal';
import { TypeLabel } from './TypeLabel';

export function Season() {
  const h = site.season.hackathon;
  return (
    <section id="season" className="mx-auto flex max-w-[1200px] flex-col gap-8 px-6 py-24">
      <Reveal className="flex flex-col gap-4">
        <TypeLabel text={`05 / SEASON ${site.season.number}`} />
        <RevealItem>
          <h2 className="m-0 font-display text-[clamp(36px,4.6vw,58px)] font-extrabold leading-none tracking-[-0.03em]">
            Up next on the anvil
          </h2>
        </RevealItem>
      </Reveal>
      {/* the ticket slides in from the left and settles with a small overshoot */}
      <motion.div
        initial={{ opacity: 0, x: -64, rotate: -1.5 }}
        whileInView={{ opacity: 1, x: 0, rotate: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
      >
      <div
        className="ticket lift flex flex-wrap overflow-hidden rounded-card border-2 border-ink bg-card"
        style={{ ['--sh' as string]: '8px' }}
      >
        <div className="flex min-w-0 flex-[999_1_460px] flex-col gap-3 p-8">
          <span className="chip-pulse self-start rounded-chip border-2 border-ink bg-ember px-2 py-1 font-mono text-[13px] font-bold">
            HACKATHON #1
          </span>
          <span className="font-display text-[34px] font-extrabold leading-[1.05]">
            {h.name} × {h.startup}
          </span>
          <div className="flex flex-wrap gap-x-7 gap-y-[10px] font-mono text-[14px]">
            <span>
              <span className="text-muted">ROLE </span>
              <strong>{h.role}</strong>
            </span>
            <span>
              <span className="text-muted">QUALIFIER </span>
              <strong>{h.qualifierDate} · Online</strong>
            </span>
            <span>
              <span className="text-muted">FINAL </span>
              <strong>{h.finalCity}</strong>
            </span>
            <span>
              <span className="text-muted">PRIZES </span>
              <strong>{h.sponsor}</strong>
            </span>
          </div>
        </div>
        <div className="stub flex min-w-0 flex-[1_1_220px] flex-col items-start justify-center gap-[14px] border-l-2 border-dashed border-ink bg-paper-2 p-7 font-mono">
          <span className="text-[13px] font-bold">ADMIT ONE BUILDER</span>
          <Btn href="#join" sh={4} className="bg-ember px-5 py-[14px] font-sans text-[16px] font-bold">
            Get notified
          </Btn>
        </div>
      </div>
      </motion.div>
      <Reveal className="flex flex-wrap items-center gap-[14px]">
        <RevealItem as="span" className="mr-[6px] font-mono text-[13px] font-bold">
          SPONSORS &amp; PARTNERS
        </RevealItem>
        {site.sponsors.length === 0
          ? [0, 1, 2].map((i) => (
              <RevealItem
                as="span"
                key={i}
                className="rounded-btn border-2 border-dashed border-stone px-[26px] py-4 text-[15px] text-muted"
              >
                Your logo here
              </RevealItem>
            ))
          : site.sponsors.map((s) => (
              <RevealItem as="span" key={s.name}>
                <a href={s.url} className="lift flex items-center rounded-btn border-2 border-ink bg-card px-[26px] py-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={s.logo} alt={s.name} className="h-8 w-auto" />
                </a>
              </RevealItem>
            ))}
        <RevealItem as="span">
          <a href={mailto} className="text-[15px] font-bold underline underline-offset-4">
            Become a sponsor →
          </a>
        </RevealItem>
      </Reveal>
    </section>
  );
}
