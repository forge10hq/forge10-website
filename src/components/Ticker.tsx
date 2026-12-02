const items = [
  'Free for builders',
  'Real startup problems',
  'Online qualifier + offline final',
  'Top 10 → interviews',
  'No CGPA cutoffs',
];

function Run() {
  return (
    <>
      {items.map((t) => (
        <span key={t}>
          {t} <span className="text-ember">/</span>{' '}
        </span>
      ))}
    </>
  );
}

export function Ticker() {
  return (
    <div className="on-ink overflow-hidden whitespace-nowrap border-b-2 border-ink bg-ink text-paper">
      <p className="sr-only">{items.join(' / ')}</p>
      <div
        aria-hidden="true"
        className="marquee py-4 font-mono text-[15px] font-bold uppercase tracking-[0.04em]"
      >
        <div className="marquee-track flex w-max">
          {/* two identical halves; the track slides -50% for a seamless loop */}
          {[0, 1].map((half) => (
            <div key={half} className="flex shrink-0 whitespace-pre pr-0">
              <Run />
              <Run />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
