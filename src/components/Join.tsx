'use client';
import { site } from '@/content';
import { Btn, primaryCta, secondaryCta } from './Btn';
import { Highlight } from './Highlight';
import { TypeLabel } from './TypeLabel';

export function Join() {
  const f = site.founder;
  return (
    <section id="join" className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-10 px-6 py-24">
      <div
        className="lift flex min-w-0 max-w-[360px] flex-[1_1_300px] flex-col gap-[14px] rounded-badge border-2 border-ink bg-card p-[22px] font-mono"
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
      <div className="flex min-w-0 flex-[999_1_480px] flex-col gap-[22px]">
        <TypeLabel text="07 / JOIN" />
        <h2 className="m-0 font-display text-[clamp(42px,6vw,80px)] font-extrabold leading-[0.95] tracking-[-0.035em]">
          Get <Highlight>forged</Highlight> with us.
        </h2>
        <p className="m-0 max-w-[560px] text-[18px] leading-[1.6] text-body">
          Join the crew to hear about Season 01 first, find teammates and ship with other builders.
        </p>
        <div className="flex flex-wrap gap-[14px]">
          <Btn href={site.links.discord} sh={5} className={primaryCta}>
            Join the Discord
          </Btn>
          <Btn href={site.links.whatsapp} className={secondaryCta}>
            WhatsApp channel
          </Btn>
        </div>
      </div>
    </section>
  );
}
