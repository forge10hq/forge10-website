'use client';
import { useRef } from 'react';
import { motion, type Variants } from 'motion/react';
import { site, mailto } from '@/content';
import { burst } from './sparks';

const word: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.06 } } };
const letter: Variants = {
  hidden: { y: '0.6em', opacity: 0 },
  show: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 420, damping: 26 } },
};

export function Footer() {
  const tenRef = useRef<HTMLSpanElement>(null);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  // a few sparks rise off the hot "10" while hovered
  const startSparks = () => {
    const fire = () => {
      const el = tenRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      burst(r.left + r.width * (0.2 + Math.random() * 0.6), r.top + r.height * 0.18, {
        count: 3,
        angle: -Math.PI / 2,
        spread: Math.PI / 2.5,
        dist: [40, 110],
        gravity: -10,
      });
    };
    fire();
    timer.current = setInterval(fire, 260);
  };
  const stopSparks = () => {
    if (timer.current) clearInterval(timer.current);
    timer.current = null;
  };

  return (
    <footer className="on-ink bg-ink text-paper">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-7 px-6 pb-8 pt-14">
        <motion.div
          aria-label="Forge10"
          role="img"
          className="font-wordmark text-[clamp(72px,17vw,236px)] font-bold leading-[0.85] tracking-[-0.06em]"
          variants={word}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.5 }}
        >
          {'FORGE'.split('').map((c, i) => (
            <motion.span key={i} variants={letter} className="inline-block">
              {c}
            </motion.span>
          ))}
          <span
            ref={tenRef}
            className="hot text-ember"
            data-text="10"
            onPointerEnter={startSparks}
            onPointerLeave={stopSparks}
          >
            {'10'.split('').map((c, i) => (
              <motion.span key={i} variants={letter} className="inline-block">
                {c}
              </motion.span>
            ))}
          </span>
        </motion.div>
        <div className="flex flex-wrap justify-between gap-x-8 gap-y-4 border-t-2 border-soot pt-[22px] font-mono text-[13px] font-medium">
          <span className="text-smoke">Where talent is forged. Made with chai in {site.city}.</span>
          <div className="flex flex-wrap gap-[22px]">
            <a href={site.links.instagram} className="text-paper">
              INSTAGRAM
            </a>
            <a href={site.links.linkedin} className="text-paper">
              LINKEDIN
            </a>
            <a href={site.links.x} className="text-paper">
              X
            </a>
            <a href={mailto} className="text-paper">
              EMAIL
            </a>
          </div>
          <span className="text-smoke">© 2026 FORGE10</span>
        </div>
      </div>
    </footer>
  );
}
