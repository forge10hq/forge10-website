'use client';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { site } from '@/content';
import { Logo } from './Logo';
import { Btn } from './Btn';

const links = [
  { href: '#how', label: 'How it works' },
  { href: '#scoring', label: 'Scoring' },
  { href: '#who', label: 'Who it is for' },
  { href: '#pilot', label: 'Free pilot' },
];

/** Fixed (out of flow, so shrinking never shifts the page), shrinks after 40px, thin ember scroll-progress bar. */
export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 260, damping: 40, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    const mq = window.matchMedia('(min-width: 900px)');
    const onMq = () => mq.matches && setOpen(false);
    window.addEventListener('keydown', onKey);
    mq.addEventListener('change', onMq);
    return () => {
      window.removeEventListener('keydown', onKey);
      mq.removeEventListener('change', onMq);
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b-2 border-line bg-paper">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <nav
        aria-label="Main"
        className={`mx-auto flex max-w-[1280px] items-center justify-between gap-4 px-5 transition-[padding] duration-200 ease-out sm:px-8 ${
          scrolled ? 'py-2' : 'py-[14px]'
        }`}
      >
        <a href="#top" className="logo-hover flex items-center gap-2 hover:no-underline" aria-label="Forge10, back to top">
          <Logo animated size={scrolled ? 32 : 38} />
          <span className="font-wordmark text-[22px] font-bold tracking-[-0.04em] sm:text-[24px]">
            FORGE<span className="ml-[2px] bg-ember text-coal px-[3px]">10</span>
          </span>
        </a>

        <div className="hidden items-center gap-6 font-mono text-[13px] font-medium uppercase tracking-[0.04em] min-[900px]:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
          <Btn href={site.links.demo} sh={3} className="bg-ember text-coal px-4 py-[9px] font-bold">
            See the demo
          </Btn>
        </div>

        <button
          type="button"
          className="nb min-h-[44px] rounded-btn border-2 border-line bg-card px-[14px] font-mono text-[13px] font-bold uppercase tracking-[0.04em] min-[900px]:hidden"
          style={{ ['--sh' as string]: '3px' }}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? 'Close [–]' : 'Menu [+]'}
        </button>
      </nav>

      <motion.div aria-hidden="true" className="absolute inset-x-0 -bottom-[2px] h-[3px] origin-left bg-ember" style={{ scaleX: progress }} />

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ type: 'spring', stiffness: 520, damping: 34 }}
            className="absolute inset-x-0 top-full border-b-2 border-line bg-paper min-[900px]:hidden"
          >
            <div className="flex flex-col px-5 pb-6 pt-2 font-mono text-[15px] font-bold uppercase tracking-[0.04em]">
              {links.map((l) => (
                <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="border-b-2 border-line py-4">
                  {l.label}
                </a>
              ))}
              <Btn href={site.links.demo} sh={3} className="mt-5 self-start bg-ember text-coal px-4 py-3" onClick={() => setOpen(false)}>
                See the demo
              </Btn>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
