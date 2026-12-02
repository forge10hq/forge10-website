'use client';
import { useId, useState } from 'react';
import { site } from '@/content';
import { TypeLabel } from './TypeLabel';

export function Faq() {
  const [open, setOpen] = useState(0);
  const base = useId();
  return (
    <section id="faq" className="border-y-2 border-ink bg-paper-2">
      <div className="mx-auto flex max-w-[880px] flex-col gap-8 px-6 py-24">
        <div className="flex flex-col gap-4">
          <TypeLabel text="06 / FAQ" />
          <h2 className="m-0 font-display text-[clamp(36px,4.6vw,58px)] font-extrabold leading-none tracking-[-0.03em]">
            Things people ask us
          </h2>
        </div>
        <div className="flex flex-col gap-3">
          {site.faqs.map((f, i) => {
            const isOpen = open === i;
            const id = `${base}-${i}`;
            return (
              <div key={f.q} className="lift rounded-card border-2 border-ink bg-card">
                <h3 className="m-0">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={id}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className="flex min-h-16 w-full cursor-pointer items-center justify-between gap-4 border-none bg-transparent px-[22px] py-[18px] text-left font-display text-[21px] font-extrabold text-ink"
                  >
                    {f.q}
                    <span aria-hidden="true" className="shrink-0 font-mono text-[20px]">
                      {isOpen ? '[–]' : '[+]'}
                    </span>
                  </button>
                </h3>
                {isOpen && (
                  <div id={id} role="region">
                    <p className="m-0 px-[22px] pb-[22px] text-[17px] leading-[1.6] text-body">{f.a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
