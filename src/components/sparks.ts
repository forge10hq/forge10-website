/**
 * Ember sparks: tiny divs animated with the Web Animations API, removed after ~600ms.
 * No-ops under prefers-reduced-motion.
 */
const reduced = () =>
  typeof window === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches;

type Opts = {
  count?: number;
  /** centre angle in radians (0 = right, -π/2 = up) */
  angle?: number;
  /** total spread in radians */
  spread?: number;
  dist?: [number, number];
  gravity?: number;
};

export function burst(x: number, y: number, { count = 10, angle = 0, spread = Math.PI * 2, dist = [28, 72], gravity = 26 }: Opts = {}) {
  if (reduced()) return;
  for (let i = 0; i < count; i++) {
    const el = document.createElement('div');
    const size = 4 + Math.random() * 4;
    const a = angle - spread / 2 + Math.random() * spread;
    const d = dist[0] + Math.random() * (dist[1] - dist[0]);
    const dx = Math.cos(a) * d;
    const dy = Math.sin(a) * d;
    const rot = (Math.random() - 0.5) * 360;
    Object.assign(el.style, {
      position: 'fixed',
      left: `${x}px`,
      top: `${y}px`,
      width: `${size}px`,
      height: `${size}px`,
      background: '#FF5B1F',
      border: '1.5px solid #16120F',
      pointerEvents: 'none',
      zIndex: '9999',
      willChange: 'transform, opacity',
    } satisfies Partial<CSSStyleDeclaration>);
    document.body.appendChild(el);
    const dur = 420 + Math.random() * 180;
    el.animate(
      [
        { transform: 'translate(-50%, -50%) scale(1) rotate(0deg)', opacity: 1 },
        { transform: `translate(calc(-50% + ${dx * 0.7}px), calc(-50% + ${dy * 0.7}px)) scale(0.9) rotate(${rot / 2}deg)`, opacity: 1, offset: 0.55 },
        { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy + gravity}px)) scale(0.3) rotate(${rot}deg)`, opacity: 0 },
      ],
      { duration: dur, easing: 'cubic-bezier(.2,.8,.4,1)', fill: 'forwards' },
    );
    setTimeout(() => el.remove(), 600);
  }
}

/** Burst from a click point, or from the element's centre for keyboard activation. */
export function burstFromEvent(e: { clientX: number; clientY: number; detail: number; currentTarget: EventTarget }) {
  let { clientX: x, clientY: y } = e;
  if (e.detail === 0 || (x === 0 && y === 0)) {
    const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
    x = r.left + r.width / 2;
    y = r.top + r.height / 2;
  }
  burst(x, y, { count: 10 });
}
