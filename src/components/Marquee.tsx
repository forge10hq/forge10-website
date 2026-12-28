import { site } from '@/content';

/** Infinite keyword strip between the hero and the first scene. Pure CSS; stops under reduced motion. */
export function Marquee() {
  const items = [...site.marquee, ...site.marquee];
  return (
    <div className="marquee overflow-hidden border-y-2 border-line bg-ember text-coal py-[14px]" aria-label={site.marquee.join(', ')} role="region">
      <div className="marquee-track flex w-max" aria-hidden="true">
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0">
            {items.map((t, i) => (
              <span key={`${k}-${i}`} className="flex items-center whitespace-nowrap font-display text-[22px] font-extrabold uppercase tracking-[-0.02em] sm:text-[28px]">
                <span className="px-6">{t}</span>
                <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
                  <rect x="4" y="4" width="10" height="10" fill="var(--color-coal)" transform="rotate(45 9 9)" />
                </svg>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
