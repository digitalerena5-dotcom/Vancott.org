// THE IMPACT ECOSYSTEM CLOCK.
//
// Every moving part in the Impact bento is a pure function of ONE clock, `t`
// in seconds. Nothing keeps its own timers or state, so nothing can drift out
// of step, stall half way, or be left in a broken pose: whatever frame is
// drawn, it is exactly what that moment of the cycle looks like.
//
// The clock only advances while the grid is on screen (ImpactFX runs it), so
// it never jumps: scroll away mid-move and it carries on from the same frame.
//
// TEMPO. Everything is counted in BEATS. Each tile has its own cycle length
// and its own first move (data-p / data-f on the tile, in beats), so the
// tiles go out and come back at different times and speeds, but every move
// starts on the shared beat, like players in one band.
export const BEAT = 0.6;

type Fn = (t: number) => void;
const subs = new Set<Fn>();
export const clock = { t: 0 };

/** Last pointer position and when it moved (seconds, on the clock). */
export const pointer = { x: 0, y: 0, at: -99 };

export function onTick(fn: Fn) {
  subs.add(fn);
  safe(fn, clock.t);
  return () => { subs.delete(fn); };
}

export function advance(dt: number) {
  clock.t += dt;
  subs.forEach((fn) => safe(fn, clock.t));
}

// one part failing must never take the rest of the wall down with it
function safe(fn: Fn, t: number) {
  try { fn(t); } catch { /* skip this frame for this part only */ }
}

/** Seconds into the tile's current cycle. The first move happens `f` beats
 *  after the grid first appears; until then every tile is at rest, showing
 *  its full figures. */
export function cycleOf(el: Element) {
  const tile = el.closest<HTMLElement>("[data-p]");
  const P = Number(tile?.dataset.p ?? 14) * BEAT;
  const F = Number(tile?.dataset.f ?? 3) * BEAT;
  return (t: number) => (t < F ? P : (t - F) % P);
}

export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
/** progress 0..1 of u through the window [a, a + d] */
export const seg = (u: number, a: number, d: number) => clamp01((u - a) / d);
export const easeIn = (k: number) => k * k * k;
export const easeOut = (k: number) => 1 - Math.pow(1 - k, 3);
export const easeOutQuart = (k: number) => 1 - Math.pow(1 - k, 4);
export const easeInOut = (k: number) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);
export const easeOutBack = (k: number) => {
  const c1 = 1.5, c3 = c1 + 1;
  return 1 + c3 * Math.pow(k - 1, 3) + c1 * Math.pow(k - 1, 2);
};

/** A ring of light sent out every `every` beats, shifted by `shift` beats.
 *  Returns [scale, opacity]. */
export function ping(t: number, every: number, shift = 0, life = 1.4): [number, number] {
  const x = (t + shift * BEAT) % (every * BEAT);
  if (x > life) return [1, 0];
  const k = x / life;
  return [1 + 1.6 * easeOut(k), 0.85 * (1 - k)];
}

/** Write a style only when it changed (a few hundred writes a second
 *  otherwise, all of them no-ops). */
const last = new WeakMap<Element, Record<string, string>>();
export function setStyle(el: HTMLElement | SVGElement, prop: "transform" | "opacity", v: string) {
  let m = last.get(el);
  if (!m) { m = {}; last.set(el, m); }
  if (m[prop] === v) return;
  m[prop] = v;
  el.style[prop] = v;
}
export function setText(el: Element, v: string) {
  if (el.textContent !== v) el.textContent = v;
}
