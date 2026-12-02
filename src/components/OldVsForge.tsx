'use client';
import { TypeLabel } from './TypeLabel';

const old = [
  'Post a Google Form on LinkedIn',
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

export function OldVsForge() {
  return (
    <section className="mx-auto flex max-w-[1200px] flex-col gap-8 px-6 pb-24">
      <TypeLabel text="02 / THE OLD WAY VS. THE FORGE" />
      <div className="flex flex-wrap gap-7">
        <div className="flex min-w-0 flex-[1_1_360px] flex-col gap-4 rounded-card border-2 border-stone bg-paper-2 p-[30px] text-muted">
          <span className="font-mono text-[13px] font-bold">HOW MOST HIRING WORKS</span>
          <span className="font-display text-[30px] font-extrabold leading-[1.1]">Google Form → pray</span>
          <ul className="m-0 flex list-none flex-col gap-[10px] p-0 text-[17px]">
            {old.map((t) => (
              <li key={t}>
                <span className="line-through">{t}</span>
              </li>
            ))}
          </ul>
        </div>
        <div
          className="lift flex min-w-0 flex-[1_1_360px] flex-col gap-4 rounded-card border-2 border-ink bg-card p-[30px]"
          style={{ ['--sh' as string]: '8px', ['--shc' as string]: '#FF5B1F' }}
        >
          <span className="font-mono text-[13px] font-bold">HOW FORGE10 WORKS</span>
          <span className="font-display text-[30px] font-extrabold leading-[1.1]">Real problem → real proof</span>
          <ul className="m-0 flex list-none flex-col gap-[10px] p-0 text-[17px] font-medium">
            {forge.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
