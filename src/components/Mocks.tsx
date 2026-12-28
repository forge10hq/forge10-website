/**
 * HTML/CSS mocks of the real product, one per "How it works" step. Decorative (aria-hidden):
 * the step text carries the meaning. Sample content only, labelled as an illustration.
 * Each mock animates when its wrapper has data-on="true" (see globals.css, .mock*).
 */
import { demoShortlist } from '@/content';

function Frame({ title, children, tag }: { title: string; children: React.ReactNode; tag?: string }) {
  return (
    <div className="mock-frame overflow-hidden rounded-card border-2 border-line bg-card text-ink">
      <div className="flex items-center justify-between gap-3 border-b-2 border-line bg-paper-2 px-4 py-[9px]">
        <span className="flex gap-[6px]" aria-hidden="true">
          <i className="block size-[10px] rounded-full border-2 border-line bg-ember" />
          <i className="block size-[10px] rounded-full border-2 border-line bg-card" />
          <i className="block size-[10px] rounded-full border-2 border-line bg-card" />
        </span>
        <span className="truncate font-mono text-[11px] font-bold uppercase tracking-[0.08em]">{title}</span>
        <span className="font-mono text-[10px] font-bold uppercase tracking-[0.08em] text-muted">{tag ?? 'Illustration'}</span>
      </div>
      <div className="p-4 sm:p-5">{children}</div>
    </div>
  );
}

const Chip = ({ children, ember = false }: { children: React.ReactNode; ember?: boolean }) => (
  <span className={`inline-block rounded-chip border-2 border-line px-2 py-[2px] font-mono text-[11px] font-bold uppercase ${ember ? 'bg-ember text-coal' : 'bg-card'}`}>{children}</span>
);

export function RoleMock() {
  return (
    <Frame title="New role · intake">
      <div className="flex flex-col gap-3 text-[14px]">
        <Row k="Role" v="Junior Backend Developer" />
        <Row k="Level" v="Fresher" />
        <div className="flex flex-col gap-1">
          <span className="font-mono text-[11px] font-bold uppercase text-muted">Real problem</span>
          <p className="mock-type m-0 border-l-4 border-ember bg-paper px-3 py-2 leading-[1.45]">
            At 11:30 every office books the 1:00 lunch slot. Kitchens overload and riders run late.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Chip>Node.js</Chip>
          <Chip>TypeScript</Chip>
          <Chip>Postgres</Chip>
        </div>
      </div>
    </Frame>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b-2 border-dotted border-hairline pb-2">
      <span className="font-mono text-[11px] font-bold uppercase text-muted">{k}</span>
      <span className="font-semibold">{v}</span>
    </div>
  );
}

export function ChallengeMock() {
  const rubric = [
    ['Never double-books the last meals', 30],
    ['Respects kitchen and rider limits', 30],
    ['Explains the locking choice', 25],
    ['Tests for the busy slot', 15],
  ] as const;
  return (
    <Frame title="Challenge · draft">
      <div className="relative flex flex-col gap-3">
        <h4 className="m-0 font-display text-[20px] font-extrabold leading-[1.1]">FairSlot: a slot-booking API that never overbooks</h4>
        <ul className="m-0 flex list-none flex-col gap-2 p-0">
          {rubric.map(([t, w], i) => (
            <li key={t} className="mock-row flex items-center justify-between gap-3 text-[14px]" style={{ ['--i' as string]: i }}>
              <span>{t}</span>
              <span className="font-mono text-[12px] font-bold">{w}%</span>
            </li>
          ))}
        </ul>
        <span className="mock-stamp absolute -right-1 top-10 rotate-[-8deg] rounded-btn border-[3px] border-ember-ink px-3 py-1 font-mono text-[15px] font-bold uppercase tracking-[0.08em] text-ember-ink">
          Approved
        </span>
      </div>
    </Frame>
  );
}

export function RepoMock() {
  const files = ['src/allocate.ts', 'src/lock.ts', 'src/booking.ts', 'test/booking.test.ts', 'README.md'];
  return (
    <Frame title="Submit your work">
      <div className="flex flex-col gap-3 text-[14px]">
        <div className="flex items-center gap-2 rounded-btn border-2 border-line bg-paper px-3 py-2 font-mono text-[13px]">
          <span className="text-muted">github.com/</span>
          <span className="mock-typing font-bold">builder/fairslot</span>
        </div>
        <p className="mock-pop m-0 flex items-center gap-2 font-mono text-[12px] font-bold uppercase">
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8.5 L6 12.5 L14 3.5" fill="none" stroke="var(--color-ink)" strokeWidth="3" /></svg>
          Public repo found
        </p>
        <ul className="m-0 flex list-none flex-col gap-[6px] p-0 font-mono text-[12px]">
          {files.map((f, i) => (
            <li key={f} className="mock-row flex items-center gap-2" style={{ ['--i' as string]: i }}>
              <span className="inline-block size-[8px] bg-ink" />
              {f}
            </li>
          ))}
        </ul>
      </div>
    </Frame>
  );
}

export function RedactMock() {
  const lines = [
    ['export async function book(o: Office, slot: Slot) {', false],
    ['  return lock(slot.kitchenId, async () => {', true],
    ['    const room = roomIn(slot, o.headcount);', false],
    ['    if (room <= 0) return suggestNext(slot);', true],
    ['    return save(o, slot, room);', false],
    ['  });', false],
    ['}', false],
  ] as const;
  return (
    <Frame title="AI screening · identity hidden">
      <div className="flex flex-col gap-3">
        <div className="grid grid-cols-2 gap-2 font-mono text-[11px] font-bold uppercase">
          <span className="flex items-center gap-2">Name <i className="mock-redact inline-block h-[12px] w-[70px] bg-ink" /></span>
          <span className="flex items-center gap-2">College <i className="mock-redact inline-block h-[12px] w-[60px] bg-ink" /></span>
          <span className="flex items-center gap-2">City <i className="mock-redact inline-block h-[12px] w-[52px] bg-ink" /></span>
          <span className="flex items-center gap-2">College points <b className="rounded-chip bg-ember text-coal px-1">+0</b></span>
        </div>
        <pre className="m-0 overflow-hidden rounded-btn border-2 border-line bg-paper p-3 font-mono text-[11px] leading-[1.6] text-ink sm:text-[12px]">
          {lines.map(([l, hit], i) => (
            <span key={i} className={`mock-code block ${hit ? 'mock-hit' : ''}`} style={{ ['--i' as string]: i }}>
              <span className="mr-3 select-none text-ash">{String(i + 12).padStart(2, '0')}</span>
              {l}
            </span>
          ))}
        </pre>
        <p className="m-0 text-[13px] leading-[1.45] text-body">
          <b>Note:</b> per-kitchen lock around read and write. Two offices cannot take the same last meals.
        </p>
      </div>
    </Frame>
  );
}

export function VoiceMock() {
  const bars = Array.from({ length: 28 }, (_, i) => 0.3 + 0.7 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.6)));
  return (
    <Frame title="AI voice interview · live">
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between font-mono text-[11px] font-bold uppercase">
          <span className="flex items-center gap-2">
            <span className="live-dot" /> Recording
          </span>
          <span>Q3 of 6 · 04:12</span>
        </div>
        <div className="flex h-[70px] items-center gap-[4px]" aria-hidden="true">
          {bars.map((h, i) => (
            <span key={i} className="mock-bar block w-full rounded-[2px] bg-ink" style={{ height: `${Math.round(h * 100)}%`, ['--i' as string]: i }} />
          ))}
        </div>
        <div className="rounded-btn border-2 border-line bg-paper p-3 text-[14px] leading-[1.45]">
          <span className="font-mono text-[11px] font-bold uppercase text-ember-ink">Interviewer · about src/lock.ts:14</span>
          <p className="m-0 mt-1">Why did you lock per kitchen and not with one global lock?</p>
        </div>
        <p className="mock-pop m-0 text-[14px] leading-[1.45]">
          <span className="font-mono text-[11px] font-bold uppercase text-muted">Candidate</span>
          <br />
          Bookings for different kitchens never conflict, so they can run at the same time.
        </p>
      </div>
    </Frame>
  );
}

export function ShortlistMini() {
  return (
    <Frame title="Shortlist · top 10" tag="Demo">
      <ol className="m-0 flex list-none flex-col gap-2 p-0">
        {[...demoShortlist.top.map((t) => ({ rank: t.rank, name: t.name, overall: t.overall })), ...demoShortlist.rest.slice(0, 3)].map((c, i) => (
          <li key={c.rank} className="mock-row flex items-center gap-3 text-[14px]" style={{ ['--i' as string]: i }}>
            <span className={`grid size-[28px] shrink-0 place-items-center rounded-chip border-2 border-line font-mono text-[12px] font-bold ${c.rank <= 3 ? 'bg-ember text-coal' : 'bg-card'}`}>{c.rank}</span>
            <span className="flex-1 font-semibold">{c.name}</span>
            <span className="h-[10px] w-[90px] overflow-hidden rounded-full border-2 border-line bg-paper">
              <span className="mock-fill block h-full bg-ink" style={{ width: `${c.overall}%` }} />
            </span>
            <span className="w-[26px] text-right font-mono text-[13px] font-bold">{c.overall}</span>
          </li>
        ))}
      </ol>
    </Frame>
  );
}

export const MOCKS = [RoleMock, ChallengeMock, RepoMock, RedactMock, VoiceMock, ShortlistMini];
