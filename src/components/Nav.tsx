'use client';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Logo } from './Logo';
import { Btn } from './Btn';

const links = [
  { href: '#how', label: 'How it works' },
  { href: '#builders', label: 'Builders' },
  { href: '#startups', label: 'Startups' },
  { href: '#season', label: 'Season 01' },
  { href: '#faq', label: 'FAQ' },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    const mq = window.matchMedia('(min-width: 721px)');
    const onMq = () => mq.matches && setOpen(false);
    window.addEventListener('keydown', onKey);
    mq.addEventListener('change', onMq);
    return () => {
      window.removeEventListener('keydown', onKey);
      mq.removeEventListener('change', onMq);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b-2 border-ink bg-paper">
      <nav
        aria-label="Main"
        className={`mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-4 px-6 transition-[padding] duration-200 ease-out ${
          scrolled ? 'py-[10px]' : 'py-4'
        }`}
      >
        <a href="#top" className="logo-hover flex items-center gap-2" aria-label="Forge10 home">
          <Logo animated />
          <span className="font-wordmark text-[24px] font-bold tracking-[-0.04em]">
            FORGE<span className="ml-[2px] bg-ember px-[3px]">10</span>
          </span>
        </a>

        <div className="hidden flex-wrap items-center gap-[22px] font-mono text-[13px] font-medium uppercase tracking-[0.04em] min-[721px]:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
          <Btn href="#join" sh={3} className="bg-ember px-4 py-[10px] font-bold">
            Join the crew →
          </Btn>
        </div>

        <button
          type="button"
          className="nb min-h-[44px] rounded-btn border-2 border-ink bg-card px-[14px] font-mono text-[13px] font-bold uppercase tracking-[0.04em] min-[721px]:hidden"
          style={{ ['--sh' as string]: '3px' }}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? 'Close [–]' : 'Menu [+]'}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ type: 'spring', stiffness: 520, damping: 34 }}
            className="absolute inset-x-0 top-full border-b-2 border-ink bg-paper min-[721px]:hidden"
          >
            <div className="flex flex-col px-6 pb-6 pt-2 font-mono text-[15px] font-bold uppercase tracking-[0.04em]">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="border-b-2 border-ink py-4"
                >
                  {l.label}
                </a>
              ))}
              <Btn
                href="#join"
                sh={3}
                className="mt-5 self-start bg-ember px-4 py-3"
                onClick={() => setOpen(false)}
              >
                Join the crew →
              </Btn>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
