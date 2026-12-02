'use client';
import { useState } from 'react';
import { site, mailto } from '@/content';
import { Btn, primaryCta, secondaryCta } from './Btn';
import { Highlight } from './Highlight';

type Aud = 'b' | 's';

const barcode = [
  [0, 4], [7, 2], [12, 6], [21, 2], [26, 3], [33, 5], [41, 2], [46, 4], [54, 2], [59, 6], [68, 3], [74, 2],
  [80, 5], [88, 2], [93, 4], [100, 2], [105, 6], [114, 3], [120, 2], [125, 5], [133, 2], [138, 4], [145, 5],
];

function BuilderPass() {
  return (
    <div className="w-full max-w-[380px] -rotate-2 overflow-hidden rounded-badge border-2 border-ink bg-card font-mono shadow-hard-8">
      <div className="flex justify-between border-b-2 border-ink bg-ember px-5 py-[14px] text-[13px] font-bold">
        <span>FORGE10 / BUILDER PASS</span>
        <span>S{site.season.number}</span>
      </div>
      <div className="flex flex-col gap-4 px-5 py-[22px]">
        <div className="flex items-center gap-[14px]">
          <div className="flex h-16 w-16 items-center justify-center rounded-btn border-2 border-ink bg-paper-2 text-[18px] font-bold">
            YOU
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-[12px] text-muted">No. 0001</span>
            <span className="font-display text-[26px] font-extrabold leading-none">[YOUR NAME]</span>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-x-4 gap-y-3 text-[13px]">
          <Field k="COLLEGE" v="Any" />
          <Field k="CGPA" v="Doesn't matter" />
          <Field k="RESUME" v="Not needed" />
          <Field k="STATUS" v="Forging…" />
        </div>
        <div className="flex items-center justify-between border-t-2 border-dashed border-ink pt-[14px]">
          <svg width="150" height="34" viewBox="0 0 150 34" aria-hidden="true">
            <g fill="#16120F">
              {barcode.map(([x, w]) => (
                <rect key={x} x={x} y="0" width={w} height="34" />
              ))}
            </g>
          </svg>
          <span className="text-[12px] font-bold">ADMIT ONE</span>
        </div>
      </div>
    </div>
  );
}

function Field({ k, v }: { k: string; v: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-[3px]">
      <span className="text-muted">{k}</span>
      <span className="font-bold">{v}</span>
    </div>
  );
}

function Row({ k, v, last, hot }: { k: string; v: string; last?: boolean; hot?: boolean }) {
  return (
    <div className={`flex justify-between gap-3 py-[11px] ${last ? '' : 'border-b border-hairline'}`}>
      <span className="text-muted">{k}</span>
      <span className={`text-right font-bold ${hot ? 'bg-ember px-[6px]' : ''}`}>{v}</span>
    </div>
  );
}

function HiringBrief() {
  return (
    <div className="w-full max-w-[380px] rotate-2 overflow-hidden rounded-badge border-2 border-ink bg-card font-mono shadow-hard-8">
      <div className="flex justify-between bg-ink px-5 py-[14px] text-[13px] font-bold text-paper">
        <span>FORGE10 / HIRING BRIEF</span>
        <span>#001</span>
      </div>
      <div className="flex flex-col p-5 text-[14px]">
        <Row k="ROLE" v={site.season.hackathon.role} />
        <Row k="FORMAT" v="Online + offline" />
        <Row k="YOU GET" v="Top 10 shortlist" />
        <Row k="TIMELINE" v="~3 weeks" />
        <Row k="RESUMES TO READ" v="0" last hot />
      </div>
    </div>
  );
}

const kicker = 'font-mono text-[15px] font-medium';
const lede = 'm-0 max-w-[590px] text-[20px] leading-[1.55] text-body';
const h1 = 'm-0 font-display font-extrabold leading-[0.95] tracking-[-0.035em]';

function BuilderCopy() {
  return (
    <div className="flex flex-col gap-6">
      <span className={kicker}>// resume nahi, kaam bolta hai.</span>
      <h1 className={`${h1} text-[clamp(44px,6.2vw,84px)]`}>
        Skip the resume.
        <br />
        <Highlight>Ship the work.</Highlight>
      </h1>
      <p className={lede}>
        Solve a real problem from a real startup. If you&apos;re in the top 10, you go straight to an interview.
        Nobody asks your CGPA. Nobody asks for a referral.
      </p>
      <div className="flex flex-wrap gap-[14px]">
        <Btn href="#join" sh={5} className={primaryCta}>
          Join as a builder
        </Btn>
        <Btn href="#season" className={secondaryCta}>
          See Season 01
        </Btn>
      </div>
    </div>
  );
}

function HiringCopy() {
  return (
    <div className="flex flex-col gap-6">
      <span className={kicker}>// for founders who are tired of google forms.</span>
      <h1 className={`${h1} text-[clamp(44px,6vw,80px)]`}>
        Hire people who&apos;ve <Highlight>already done the job.</Highlight>
      </h1>
      <p className={lede}>
        Tell us the role. We turn it into a hackathon on a real problem from your product, run it, judge it, and
        hand you a top-10 shortlist.
      </p>
      <div className="flex flex-wrap gap-[14px]">
        <Btn href={mailto} sh={5} className={primaryCta}>
          Book a call
        </Btn>
        <Btn href="#startups" className={secondaryCta}>
          How pricing works
        </Btn>
      </div>
    </div>
  );
}

export function Hero() {
  const [aud, setAud] = useState<Aud>('b');
  const isB = aud === 'b';

  return (
    <section
      id="top"
      className="border-b-2 border-ink bg-paper"
      style={{
        backgroundImage:
          'linear-gradient(#E4DCCE 1px, transparent 1px), linear-gradient(90deg, #E4DCCE 1px, transparent 1px)',
        backgroundSize: '32px 32px',
      }}
    >
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-14 px-6 pb-[88px] pt-[72px]">
        <div className="flex min-w-0 flex-[999_1_540px] flex-col gap-[26px]">
          <div
            role="group"
            aria-label="Choose who you are"
            className="flex self-start overflow-hidden rounded-btn border-2 border-ink bg-card font-mono text-[14px] font-bold"
          >
            <button
              type="button"
              aria-pressed={isB}
              onClick={() => setAud('b')}
              className={`min-h-[44px] cursor-pointer border-none px-[18px] py-3 ${isB ? 'bg-ink text-paper' : 'bg-card text-ink'}`}
            >
              I&apos;m a builder
            </button>
            <button
              type="button"
              aria-pressed={!isB}
              onClick={() => setAud('s')}
              className={`min-h-[44px] cursor-pointer border-0 border-l-2 border-solid border-ink px-[18px] py-3 ${!isB ? 'bg-ink text-paper' : 'bg-card text-ink'}`}
            >
              I&apos;m hiring
            </button>
          </div>
          {isB ? <BuilderCopy /> : <HiringCopy />}
        </div>

        <div className="flex min-w-0 flex-[1_1_340px] justify-center">
          {isB ? <BuilderPass /> : <HiringBrief />}
        </div>
      </div>
    </section>
  );
}
