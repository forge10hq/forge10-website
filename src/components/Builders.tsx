'use client';
import { TypeLabel } from './TypeLabel';

const cards = [
  { chip: '₹0', title: 'Always free', body: 'You never pay to compete. Startups and sponsors fund every hackathon.' },
  { chip: 'REAL', title: 'Real problems', body: 'Build what a startup actually needs, then keep it in your portfolio.' },
  { chip: 'SEEN', title: 'Founders see you', body: 'Finals happen with founders in the room, not behind an HR portal.' },
  { chip: 'CREW', title: 'People to build with', body: 'Find teammates and ship in public between hackathons.' },
];

export const judge = [
  { text: 'Does it work?', on: true },
  { text: 'Did you actually ship it?', on: true },
  { text: 'Is the code readable?', on: true },
  { text: 'Can you explain your choices?', on: true },
  { text: "Which college you're from", on: false },
  { text: 'How fancy your resume is', on: false },
];

export function Builders() {
  return (
    <section id="builders" className="border-y-2 border-ink bg-paper-2">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-10 px-6 py-24">
        <div className="flex max-w-[820px] flex-col gap-4">
          <TypeLabel text="03 / FOR BUILDERS" />
          <h2 className="m-0 font-display text-[clamp(36px,4.6vw,58px)] font-extrabold leading-none tracking-[-0.03em]">
            Your college name doesn&apos;t matter here. What you ship does.
          </h2>
          <p className="m-0 text-[18px] leading-[1.6] text-body">
            Tier 1, tier 3, dropout or self-taught. Everyone starts at zero and gets judged on the same work.
          </p>
        </div>
        <div className="flex flex-wrap items-stretch gap-7">
          <div className="grid min-w-0 flex-[999_1_560px] grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-4">
            {cards.map((c) => (
              <div key={c.chip} className="lift flex flex-col gap-2 rounded-card border-2 border-ink bg-card p-[22px]">
                <span className="self-start bg-ember px-[6px] py-[2px] font-mono text-[12px] font-bold">{c.chip}</span>
                <span className="font-display text-[22px] font-extrabold">{c.title}</span>
                <span className="text-[16px] leading-[1.55] text-body">{c.body}</span>
              </div>
            ))}
          </div>
          <div className="on-ink flex min-w-0 flex-[1_1_300px] flex-col gap-4 rounded-card border-2 border-ink bg-ink p-[26px] font-mono text-paper">
            <span className="text-[13px] font-bold text-ember">HOW WE JUDGE</span>
            <ul className="m-0 flex list-none flex-col gap-[14px] p-0 text-[15px] leading-[1.45]">
              {judge.map((j) => (
                <li key={j.text} className={j.on ? '' : 'text-ash'}>
                  {j.on ? '[x]' : '[ ]'} {j.text}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
