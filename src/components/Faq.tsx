'use client';
import { useId, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { site } from '@/content';
import { Reveal, RevealItem } from './Reveal';
import { TypeLabel } from './TypeLabel';

export function Faq() {
  const [open, setOpen] = useState(0);
  const base = useId();
  return (
    <section id="faq" className="border-y-2 border-ink bg-paper-2">
      <div className="mx-auto flex max-w-[880px] flex-col gap-8 px-6 py-24">
        <Reveal className="flex flex-col gap-4">
          <TypeLabel text="06 / FAQ" />
          <RevealItem>
            <h2 className="m-0 font-display text-[clamp(36px,4.6vw,58px)] font-extrabold leading-none tracking-[-0.03em]">
              Things people ask us
            </h2>
          </RevealItem>
        </Reveal>
        <Reveal className="flex flex-col gap-3">
          {site.faqs.map((f, i) => {
            const isOpen = open === i;
            const id = `${base}-${i}`;
            return (
              <RevealItem key={f.q}>
                <div className="lift rounded-card border-2 border-ink bg-card">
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
                        [
                        <motion.span
                          key={isOpen ? 'open' : 'closed'}
                          className="inline-block"
                          initial={{ rotate: -90, opacity: 0 }}
                          animate={{ rotate: 0, opacity: 1 }}
                          transition={{ type: 'spring', stiffness: 600, damping: 22 }}
                        >
                          {isOpen ? '–' : '+'}
                        </motion.span>
                        ]
                      </span>
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={id}
                        role="region"
                        aria-label={f.q}
                        className="overflow-hidden"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ type: 'spring', stiffness: 420, damping: 40, opacity: { duration: 0.2 } }}
                      >
                        <p className="m-0 px-[22px] pb-[22px] text-[17px] leading-[1.6] text-body">{f.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </RevealItem>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
