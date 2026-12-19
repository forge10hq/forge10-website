import { site } from '@/content';
import { Scene, Eyebrow } from './fx/Scene';
import { ScrollWords } from './fx/ScrollWords';
import { Reveal, RevealItem } from './Reveal';

/** Dark scene: who Forge10 is for, and honestly who it is not for yet. */
export function Audience() {
  const a = site.audience;
  return (
    <Scene id="who" tone="ink" reveal label="Who it is for">
      <div className="mx-auto flex min-h-[100svh] max-w-[1280px] flex-col justify-center gap-12 px-5 py-24 sm:px-8 lg:py-32">
        <div className="flex flex-col gap-4">
          <Eyebrow tone="ink">{a.eyebrow}</Eyebrow>
          <ScrollWords text={a.statement} className="text-[clamp(52px,11vw,168px)]" accentLast />
        </div>
        <Reveal as="ul" className="m-0 grid list-none gap-5 p-0 md:grid-cols-2 lg:grid-cols-4">
          {a.items.map((it) => (
            <RevealItem as="li" key={it.label} className="lift tilt-card flex flex-col gap-3 rounded-card border-2 border-paper bg-card p-6 text-ink" style={{ ['--sh' as string]: '6px', ['--shc' as string]: '#FF5B1F' }}>
              <span className="font-mono text-[12px] font-bold uppercase tracking-[0.1em] text-ember-ink">{it.label}</span>
              <span className="font-display text-[26px] font-extrabold leading-[1.1] tracking-[-0.02em]">{it.value}</span>
            </RevealItem>
          ))}
          <RevealItem as="li" className="flex flex-col gap-3 rounded-card border-2 border-dashed border-ash p-6">
            <span className="font-mono text-[12px] font-bold uppercase tracking-[0.1em] text-ash">{a.notYet.label}</span>
            <span className="font-display text-[22px] font-extrabold leading-[1.15] tracking-[-0.02em] text-paper">{a.notYet.value}</span>
          </RevealItem>
        </Reveal>
      </div>
    </Scene>
  );
}
