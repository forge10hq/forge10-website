'use client';
import { site, mailto } from '@/content';

export function Footer() {
  return (
    <footer className="on-ink bg-ink text-paper">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-7 px-6 pb-8 pt-14">
        <div
          aria-label="Forge10"
          role="img"
          className="font-wordmark text-[clamp(72px,17vw,236px)] font-bold leading-[0.85] tracking-[-0.06em]"
        >
          FORGE<span className="text-ember">10</span>
        </div>
        <div className="flex flex-wrap justify-between gap-x-8 gap-y-4 border-t-2 border-soot pt-[22px] font-mono text-[13px] font-medium">
          <span className="text-smoke">Where talent is forged. Made with chai in {site.city}.</span>
          <div className="flex flex-wrap gap-[22px]">
            <a href={site.links.instagram} className="text-paper">INSTAGRAM</a>
            <a href={site.links.linkedin} className="text-paper">LINKEDIN</a>
            <a href={site.links.x} className="text-paper">X</a>
            <a href={mailto} className="text-paper">EMAIL</a>
          </div>
          <span className="text-smoke">© 2026 FORGE10</span>
        </div>
      </div>
    </footer>
  );
}
