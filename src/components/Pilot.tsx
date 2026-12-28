import { site, pilotMailto, mailto } from '@/content';
import { Scene, Eyebrow } from './fx/Scene';
import { ScrollWords } from './fx/ScrollWords';
import { Counter } from './fx/Counter';
import { Magnetic } from './fx/Magnetic';
import { Reveal, RevealItem } from './Reveal';
import { Btn } from './Btn';

/** Light scene: the free pilot offer and the two calls to action. */
export function Pilot() {
  const p = site.pilot;
  return (
    <Scene id="pilot" tone="paper" label="Free pilot" className="paper-grid">
      <div className="mx-auto flex min-h-[100svh] max-w-[1280px] flex-col justify-center gap-12 px-5 py-24 sm:px-8 lg:py-32">
        <div className="flex flex-col gap-4">
          <Eyebrow>{p.eyebrow}</Eyebrow>
          <ScrollWords text={p.statement} className="text-[clamp(48px,9.6vw,148px)]" accentLast />
        </div>

        <Reveal as="ul" className="m-0 grid list-none gap-5 p-0 md:grid-cols-3">
          {p.facts.map((f, i) => (
            <RevealItem as="li" key={f.label} className={`lift tilt-card flex flex-col gap-2 rounded-card border-2 border-line p-6 ${i === 0 ? 'bg-ember text-coal' : 'bg-card'}`} style={{ ['--sh' as string]: '6px' }}>
              <span className="font-display text-[56px] font-extrabold leading-[0.9] tracking-[-0.05em]">
                {f.value.startsWith('~') ? <Counter prefix="~" to={Number(f.value.replace(/\D/g, ''))} suffix={f.value.replace(/^~\d+/, '')} duration={1} /> : f.value}
              </span>
              <span className="font-mono text-[13px] font-bold uppercase tracking-[0.08em]">{f.label}</span>
            </RevealItem>
          ))}
        </Reveal>

        <div className="flex flex-col gap-6 rounded-card border-2 border-line bg-paper p-6 text-ink sm:p-10" style={{ boxShadow: '10px 10px 0 #F97316' }}>
          <p className="m-0 max-w-[720px] text-[19px] leading-[1.5] text-smoke sm:text-[22px]">{p.body}</p>
          <div className="on-ink flex flex-wrap items-center gap-4">
            <Magnetic>
              <Btn href={pilotMailto} sh={5} spark className="bg-ember text-coal px-6 py-[15px] text-[17px] font-bold" style={{ ['--shc' as string]: 'var(--color-shade)' }}>
                {p.cta} →
              </Btn>
            </Magnetic>
            <Magnetic>
              <Btn href={site.links.demo} sh={5} className="bg-card px-6 py-[15px] text-[17px] font-bold" style={{ ['--shc' as string]: '#F97316' }}>
                See the demo
              </Btn>
            </Magnetic>
          </div>
          <p className="m-0 font-mono text-[13px] font-medium text-ash">
            Or write to{' '}
            <a href={mailto} className="font-bold text-ink underline underline-offset-4">
              {site.contactEmail}
            </a>{' '}
            · Follow us on{' '}
            <a href={site.links.linkedin} target="_blank" rel="noopener noreferrer" className="font-bold text-ink underline underline-offset-4">
              LinkedIn ↗
            </a>
          </p>
        </div>
      </div>
    </Scene>
  );
}
