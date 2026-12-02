'use client';
import { site } from '@/content';
import { motion } from 'motion/react';
import { Btn, primaryCta, secondaryCta } from './Btn';
import { Highlight } from './Highlight';
import { Reveal, RevealItem } from './Reveal';
import { TypeLabel } from './TypeLabel';

export function Join() {
  const f = site.founder;
  return (
    <section id="join" className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-10 px-6 py-24">
      {/* founder badge swings in like a lanyard card, pivoting from its top edge; sways on hover.
          Basis/max include the card's 22px padding + 2px border (content-box in the reference). */}
      <motion.div
        className="flex min-w-0 max-w-[408px] flex-[1_1_348px] origin-top"
        initial={{ rotate: -8, opacity: 0, y: -24 }}
        whileInView={{ rotate: 0, opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ type: 'spring', stiffness: 140, damping: 9, mass: 0.9 }}
        whileHover={{ rotate: [0, 2.2, -1.6, 1, -0.4, 0], transition: { duration: 1.1, ease: 'easeInOut' } }}
      >
      <div
        className="lift flex min-w-0 flex-1 flex-col gap-[14px] rounded-badge border-2 border-ink bg-card p-[22px] font-mono"
        style={{ ['--sh' as string]: '6px' }}
      >
        <div className="flex justify-between text-[12px] font-bold">
          <span>FORGE10-001</span>
          <span>FOUNDER</span>
        </div>
        {f.photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={f.photo}
            alt={f.name}
            className="h-40 w-full rounded-btn border-2 border-ink object-cover"
          />
        ) : (
          <div className="flex h-40 items-center justify-center rounded-btn border-2 border-ink bg-paper-2 text-[14px] text-muted">
            [YOUR PHOTO]
          </div>
        )}
        <span className="font-display text-[26px] font-extrabold">{f.name}</span>
        <span className="font-sans text-[15px] leading-[1.5] text-body">{f.oneLiner}</span>
      </div>
      </motion.div>
      <Reveal className="flex min-w-0 flex-[999_1_480px] flex-col gap-[22px]">
        <TypeLabel text="07 / JOIN" />
        <RevealItem>
          <h2 className="m-0 font-display text-[clamp(42px,6vw,80px)] font-extrabold leading-[0.95] tracking-[-0.035em]">
            Get <Highlight delay={350}>forged</Highlight> with us.
          </h2>
        </RevealItem>
        <RevealItem>
          <p className="m-0 max-w-[560px] text-[18px] leading-[1.6] text-body">
            Join the crew to hear about Season 01 first, find teammates and ship with other builders.
          </p>
        </RevealItem>
        <RevealItem className="flex flex-wrap gap-[14px]">
          <Btn href={site.links.discord} sh={5} spark className={primaryCta}>
            Join the Discord
          </Btn>
          <Btn href={site.links.whatsapp} className={secondaryCta}>
            WhatsApp channel
          </Btn>
        </RevealItem>
      </Reveal>
    </section>
  );
}
