'use client';
import { useEffect, useRef, useState, type PointerEvent } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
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
    <div
      className="lift w-full max-w-[380px] overflow-hidden rounded-badge border-2 border-ink bg-card font-mono"
      style={{ ['--sh' as string]: '8px' }}
    >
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
          <Field
            k="STATUS"
            v={
              <>
                <span className="sr-only">Forging…</span>
                <span aria-hidden="true">
                  Forging
                  <span className="dots">
                    <span>.</span>
                    <span>.</span>
                    <span>.</span>
                  </span>
                </span>
              </>
            }
          />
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
    <div
      className="lift w-full max-w-[380px] overflow-hidden rounded-badge border-2 border-ink bg-card font-mono"
      style={{ ['--sh' as string]: '8px' }}
    >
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

/** Splits text into words that rise in on load, staggered. */
function Words({ text, from, intro }: { text: string; from: number; intro: boolean }) {
  const words = text.split(' ');
  return (
    <>
      {words.map((w, i) => (
        <span key={i}>
          <span className={intro ? 'rise' : undefined} style={intro ? { animationDelay: `${120 + (from + i) * 60}ms` } : undefined}>
            {w}
          </span>
          {i < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </>
  );
}

function BuilderCopy({ intro }: { intro: boolean }) {
  return (
    <div className="flex flex-col gap-6">
      <span className={kicker}>// resume nahi, kaam bolta hai.</span>
      <h1 className={`${h1} text-[clamp(44px,6.2vw,84px)]`}>
        <Words text="Skip the resume." from={0} intro={intro} />
        <br />
        <Highlight mode="load" delay={intro ? 620 : 180}>
          <Words text="Ship the work." from={3} intro={intro} />
        </Highlight>
      </h1>
      <p className={lede}>
        Solve a real problem from a real startup. If you&apos;re in the top 10, you go straight to an interview.
        Nobody asks your CGPA. Nobody asks for a referral.
      </p>
      <div className="flex flex-wrap gap-[14px]">
        <Btn href="#join" sh={5} spark className={primaryCta}>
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
      <span className={kicker}>// for founders tired of reading resumes.</span>
      <h1 className={`${h1} text-[clamp(44px,6vw,80px)]`}>
        Hire people who&apos;ve{' '}
        <Highlight mode="load" delay={180}>
          already done the job.
        </Highlight>
      </h1>
      <p className={lede}>
        Tell us the role. We turn it into a hackathon on a real problem from your product, run it, judge it, and
        hand you a top-10 shortlist.
      </p>
      <div className="flex flex-wrap gap-[14px]">
        <Btn href={mailto} sh={5} spark className={primaryCta}>
          Book a call
        </Btn>
        <Btn href="#startups" className={secondaryCta}>
          How pricing works
        </Btn>
      </div>
    </div>
  );
}

const flipIn = { type: 'spring', stiffness: 260, damping: 20, delay: 0.17 } as const;
const flipOut = { duration: 0.17, ease: [0.5, 0, 0.75, 0] } as const;
// near-critically damped: heights glide to size without bouncing the page below
const heightSpring = { type: 'spring', stiffness: 300, damping: 34 } as const;

/** Live offsetHeight of the ref'd element; undefined until mounted. */
function useHeight<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [h, setH] = useState<number>();
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setH(el.offsetHeight));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, h] as const;
}

/**
 * One face of the flip stack. The active face sits in flow and sizes the stack; the inactive one
 * is pulled out of flow (top-aligned in the same spot), edge-on and inert.
 */
function Face({
  active,
  out,
  ref,
  children,
}: {
  active: boolean;
  out: number;
  ref: React.Ref<HTMLDivElement>;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      ref={ref}
      className={`flex w-full justify-center [backface-visibility:hidden] ${active ? 'relative' : 'pointer-events-none absolute inset-x-0 top-0'}`}
      initial={false}
      animate={active ? { rotateY: 0, opacity: 1 } : { rotateY: out, opacity: 0 }}
      transition={active ? flipIn : flipOut}
      aria-hidden={!active}
      inert={!active}
    >
      {children}
    </motion.div>
  );
}

function Toggle({ isB, pick }: { isB: boolean; pick: (a: Aud) => void }) {
  const tab = 'relative min-h-[44px] cursor-pointer border-none bg-transparent px-[18px] py-3 transition-colors duration-200';
  const pill = <motion.span layoutId="aud-pill" className="absolute inset-0 bg-ink" transition={{ type: 'spring', stiffness: 520, damping: 38 }} />;
  return (
    <div
      role="group"
      aria-label="Choose who you are"
      className="flex self-start overflow-hidden rounded-btn border-2 border-ink bg-card font-mono text-[14px] font-bold"
    >
      <button type="button" aria-pressed={isB} onClick={() => pick('b')} className={`${tab} ${isB ? 'text-paper' : 'text-ink'}`}>
        {isB && pill}
        <span className="relative">I&apos;m a builder</span>
      </button>
      <button
        type="button"
        aria-pressed={!isB}
        onClick={() => pick('s')}
        className={`${tab} border-0 border-l-2 border-solid border-ink ${!isB ? 'text-paper' : 'text-ink'}`}
      >
        {!isB && pill}
        <span className="relative">I&apos;m hiring</span>
      </button>
    </div>
  );
}

export function Hero() {
  const [aud, setAud] = useState<Aud>('b');
  const [intro, setIntro] = useState(true);
  const isB = aud === 'b';
  const reduced = useReducedMotion();

  const [copyRef, copyH] = useHeight<HTMLDivElement>();
  const [passRef, passH] = useHeight<HTMLDivElement>();
  const [briefRef, briefH] = useHeight<HTMLDivElement>();
  const stackH = isB ? passH : briefH;
  const heightT = reduced ? { duration: 0 } : heightSpring;

  const pick = (a: Aud) => {
    if (a === aud) return;
    setIntro(false);
    setAud(a);
  };

  // graph paper drifts slowly with scroll
  const { scrollY } = useScroll();
  const gridY = useTransform(scrollY, (v) => (reduced ? 0 : -Math.min(v * 0.12, 96)));

  // Builder Pass tilts toward the cursor (desktop, fine pointer only)
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 220, damping: 18 });
  const sry = useSpring(ry, { stiffness: 220, damping: 18 });
  const tiltRef = useRef<HTMLDivElement>(null);
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reduced || e.pointerType !== 'mouse' || !tiltRef.current) return;
    const r = tiltRef.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    ry.set(Math.max(-6, Math.min(6, px * 12)));
    rx.set(Math.max(-6, Math.min(6, -py * 12)));
  };
  const onLeave = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <section id="top" className="relative overflow-hidden border-b-2 border-ink bg-paper">
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 bottom-[-96px]"
        style={{
          y: gridY,
          backgroundImage:
            'linear-gradient(#E4DCCE 1px, transparent 1px), linear-gradient(90deg, #E4DCCE 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />
      <div className="relative mx-auto flex max-w-[1200px] flex-wrap items-center gap-14 px-6 pb-[88px] pt-[72px]">
        <div className="flex min-w-0 flex-[999_1_540px] flex-col gap-[26px]">
          <Toggle isB={isB} pick={pick} />
          {/* the two copies differ in height; glide between them instead of snapping the page */}
          <motion.div initial={false} animate={{ height: copyH ?? 'auto' }} transition={heightT}>
            <div ref={copyRef} className="relative">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div
                  key={aud}
                  initial={{ opacity: 0, x: 18 }}
                  animate={{ opacity: 1, x: 0, transition: { type: 'spring', stiffness: 420, damping: 34, delay: 0.06 } }}
                  exit={{ opacity: 0, x: -18, transition: { duration: 0.14 } }}
                >
                  {isB ? <BuilderCopy intro={intro} /> : <HiringCopy />}
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>

        <div
          ref={tiltRef}
          onPointerMove={onMove}
          onPointerLeave={onLeave}
          className="flex min-w-0 flex-[1_1_340px] justify-center [perspective:1200px]"
        >
          {/* sized to the active card (cards differ by ~40px); height animates across the flip */}
          <motion.div
            className="relative w-full max-w-[384px]"
            style={{ rotateX: srx, rotateY: sry, transformStyle: 'preserve-3d' }}
            initial={false}
            animate={{ height: stackH ?? 'auto' }}
            transition={heightT}
          >
            <Face active={isB} out={-90} ref={passRef}>
              <div className="drop-in w-full max-w-[384px]">
                <BuilderPass />
              </div>
            </Face>
            <Face active={!isB} out={90} ref={briefRef}>
              <div className="w-full max-w-[384px] rotate-2">
                <HiringBrief />
              </div>
            </Face>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
