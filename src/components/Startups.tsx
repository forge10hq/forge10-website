'use client';
import { site, mailto } from '@/content';
import { Btn } from './Btn';
import { TypeLabel } from './TypeLabel';

const chips = ['DONE FOR YOU', '~3 WEEKS', 'YOUR BRAND IN FRONT OF BUILDERS'];

function Line({ k, v }: { k: string; v: React.ReactNode }) {
  return (
    <div className="flex items-baseline gap-2 text-[16px]">
      <span>{k}</span>
      <span aria-hidden="true" className="flex-1 border-b-2 border-dotted border-ink" />
      <span className="font-bold">{v}</span>
    </div>
  );
}

export function Startups() {
  return (
    <section id="startups" className="on-ink border-b-2 border-ink bg-ink text-paper">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-12 px-6 py-24">
        <div className="flex min-w-0 flex-[999_1_480px] flex-col gap-5">
          <TypeLabel text="04 / FOR STARTUPS" className="text-ember" />
          <h2 className="m-0 font-display text-[clamp(36px,4.6vw,58px)] font-extrabold leading-none tracking-[-0.03em]">
            Stop reading 500 resumes. Watch 10 people build.
          </h2>
          <p className="m-0 text-[18px] leading-[1.6] text-smoke">
            Tell us the role and we run everything: the problem, the builders, the judging, the venue. You show up
            for the final and meet ten people who&apos;ve already done the job once.
          </p>
          <div className="flex flex-wrap gap-[10px] font-mono text-[13px] font-bold">
            {chips.map((c) => (
              <span key={c} className="rounded-chip border-2 border-paper px-[10px] py-[6px]">
                {c}
              </span>
            ))}
          </div>
        </div>
        <div
          className="lift on-paper flex min-w-0 flex-[1_1_380px] flex-col gap-[14px] rounded-card border-2 border-paper bg-paper p-7 font-mono text-ink"
          style={{ ['--sh' as string]: '8px', ['--shc' as string]: '#FF5B1F' }}
        >
          <span className="text-[13px] font-bold">THE LEDGER · PILOT SEASON</span>
          <Line k="Pilot hackathon" v={site.pricing.pilotHackathon} />
          <Line k="Per successful hire" v={site.pricing.perHire} />
          <Line k="Resumes you read" v="0" />
          <Line k="Builders pay" v="₹0" />
          <span className="font-sans text-[14px] leading-[1.5] text-muted">No hire, no hiring fee.</span>
          <Btn href={mailto} sh={4} className="self-start bg-ember px-[22px] py-[14px] font-sans text-[16px] font-bold">
            Book a call →
          </Btn>
        </div>
      </div>
    </section>
  );
}
