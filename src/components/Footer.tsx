'use client';
import { useRef } from 'react';
import { motion, useScroll, useTransform, type Variants } from 'motion/react';
import { site, mailto } from '@/content';
import { burst } from './sparks';
import { Logo } from './Logo';

const word: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.06 } } };
const letter: Variants = {
  hidden: { y: '0.6em', opacity: 0 },
  show: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 420, damping: 26 } },
};

export function Footer() {
  const tenRef = useRef<HTMLSpanElement>(null);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] });
  const markY = useTransform(scrollYProgress, [0, 1], ['30%', '0%']);

  const startSparks = () => {
    const fire = () => {
      const el = tenRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      burst(r.left + r.width * (0.2 + Math.random() * 0.6), r.top + r.height * 0.18, { count: 3, angle: -Math.PI / 2, spread: Math.PI / 2.5, dist: [40, 110], gravity: -10 });
    };
    fire();
    timer.current = setInterval(fire, 260);
  };
  const stopSparks = () => {
    if (timer.current) clearInterval(timer.current);
    timer.current = null;
  };

  return (
    <footer ref={ref} className="on-ink overflow-hidden bg-ink text-paper">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-8 px-5 pb-8 pt-16 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <p className="m-0 max-w-[560px] font-display text-[28px] font-extrabold leading-[1.1] tracking-[-0.02em] sm:text-[36px]">
            AI work-trials for Indian startups. <span className="text-ember">{site.footer.kicker}</span>
          </p>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-3 font-mono text-[13px] font-bold uppercase tracking-[0.06em]">
            <a href={site.links.demo} className="text-paper">See the demo</a>
            <a href={site.links.linkedin} className="text-paper" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
            <a href={mailto} className="text-paper">{site.contactEmail}</a>
          </nav>
        </div>

        <motion.div style={{ y: markY }}>
          <motion.div
            aria-label="Forge10"
            role="img"
            className="font-wordmark text-[clamp(84px,21vw,300px)] font-bold leading-[0.82] tracking-[-0.06em]"
            variants={word}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.4 }}
          >
            {'FORGE'.split('').map((c, i) => (
              <motion.span key={i} variants={letter} className="inline-block">
                {c}
              </motion.span>
            ))}
            <span ref={tenRef} className="hot text-ember" data-text="10" onPointerEnter={startSparks} onPointerLeave={stopSparks}>
              {'10'.split('').map((c, i) => (
                <motion.span key={i} variants={letter} className="inline-block">
                  {c}
                </motion.span>
              ))}
            </span>
          </motion.div>
        </motion.div>

        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-t-2 border-soot pt-[22px] font-mono text-[13px] font-medium text-smoke">
          <span className="flex items-center gap-2">
            <span className="rounded-[6px] bg-paper p-[2px]"><Logo size={22} /></span>
            Where talent is forged. Made in India.
          </span>
          <span>© 2026 Forge10</span>
        </div>
      </div>
    </footer>
  );
}
