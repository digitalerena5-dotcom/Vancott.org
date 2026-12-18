"use client";

// PIXEL PITCH, matched to the VANCOTT house style: Celias display, one blue
// accent, hairline rules. One LED panel renders a readable word; stepping the
// pitch from coarse to fine resolves it. Ten DISCRETE stops only, never a
// value in between.
//
// ENGINE (rewritten). Two problems drove this:
//
//   1. SKIPPING. The old code started TWO autoplay chains at load (it called
//      the self-rescheduling runner twice, 400ms apart, and only tracked the
//      latest timer id), and every manual pick added another chain without
//      cancelling the survivors. The more it was used, the more timers were
//      stepping the pitch at once. There is now exactly ONE timer, owned by
//      schedule(); nothing else may set it.
//
//   2. JITTER. Every pitch change re-rasterised the word and then redrew up
//      to ~68,000 lamps (x3 rects each) on every frame of the fade. Each stop
//      is now rendered ONCE into an offscreen canvas and cached; a transition
//      is a crossfade between two cached bitmaps (two drawImage calls a
//      frame). The next stop is pre-rendered during idle time, so the change
//      itself never has to draw lamps.
//
// HOLD. Tapping a pitch holds it until Play is pressed. Pressing and holding
// the panel pauses the sequence for as long as it is held. Autoplay also
// stops while the section is off screen or the tab is hidden.
//
// The word is rasterised at the DOT-GRID resolution and area-sampled, so
// letter counters (the holes in O, A, R) stay open and the word is centred.
import { useCallback, useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { CONTACTS } from "@/lib/contact";

type Stop = {
  p: number;
  word: string;
  dist: string;
  lamp: "COB" | "SMD";
  // Hikvision-typical, per a 320 x 160 mm module (Hikvision's standard module
  // size, confirmed on DS-D43Q40CA P4 = 80x40 px @ 4,500 cd/m2 >=5000:1, and
  // DS-D41Q25CA P2.5 module 320x160). COB fine-pitch runs 8,000-12,000:1, SMD
  // ~5,000:1. [CONFIRM WITH CLIENT] exact model datasheet before publishing.
  res: string;        // module pixel resolution (320 x 160 mm module)
  contrast: string;   // contrast ratio (COB vs SMD differ, real)
  nits: string;       // brightness, cd/m2
  use: string;
};

const STOPS: Stop[] = [
  { p: 0.9, word: "STUDIO", dist: "1 m",  lamp: "COB", res: "356 × 178", contrast: "10,000:1", nits: "600",   use: "Broadcast studios and virtual production. The camera comes close, so the lamps have to disappear." },
  { p: 1.2, word: "DETAIL", dist: "2 m",  lamp: "COB", res: "267 × 133", contrast: "10,000:1", nits: "600",   use: "XR stages and premium boardrooms. Fine enough to hold small type across a table." },
  { p: 1.5, word: "BOARD",  dist: "2 m",  lamp: "COB", res: "213 × 107", contrast: "10,000:1", nits: "800",   use: "Control rooms and conference walls. Sharp at the distance of a conversation." },
  { p: 1.8, word: "LOBBY",  dist: "3 m",  lamp: "SMD", res: "178 × 89",  contrast: "5,000:1",  nits: "800",   use: "Corporate lobbies and reception walls. Close viewing without the finest-pitch premium." },
  { p: 2.5, word: "RETAIL", dist: "4 m",  lamp: "SMD", res: "128 × 64",  contrast: "5,000:1",  nits: "800",   use: "Storefronts, showrooms and exhibition stands. Product detail survives at a few metres." },
  { p: 4,   word: "STAGE",  dist: "8 m",  lamp: "SMD", res: "80 × 40",   contrast: "5,000:1",  nits: "4,500", use: "Live events and concert backdrops. Bright, seamless, and built to be filmed." },
  { p: 5,   word: "ATRIUM", dist: "12 m", lamp: "SMD", res: "64 × 32",   contrast: "5,000:1",  nits: "5,000", use: "Mall atriums and indoor concourses. Reads cleanly across a large interior." },
  { p: 6,   word: "ROAD",   dist: "18 m", lamp: "SMD", res: "53 × 27",   contrast: "5,000:1",  nits: "5,500", use: "Roadside and forecourt signage. Legible from passing traffic." },
  { p: 8,   word: "WALL",   dist: "30 m", lamp: "SMD", res: "40 × 20",   contrast: "5,000:1",  nits: "6,000", use: "Building facades and large-format outdoor. The wall becomes the campaign." },
  { p: 10,  word: "ROOF",   dist: "40 m", lamp: "SMD", res: "32 × 16",   contrast: "5,000:1",  nits: "6,500", use: "Rooftop and billboard displays. Read across a junction, built for sun and weather." },
];

const N = STOPS.length;
const HOLD = 3200;   // time a pitch is shown before the next one, ms
const FADE = 460;    // crossfade between two pitches, ms
// coarse -> fine, then back to the coarsest: the word "resolves" as it steps
const nextOf = (i: number) => (i - 1 + N) % N;

type Engine = {
  hold: (i: number) => void;
  resume: () => void;
  press: (down: boolean) => void;
};

/**
 * `as` sets the heading level. This section renders BOTH standalone at /process
 * (where it owns the page, so h1) and embedded in the homepage scroll (where
 * Hero already owns the h1, so it must be h2). Two h1s on one page is an SEO
 * fault and breaks screen-reader document outline, hence the prop.
 */
export default function ProcessFilm({ as = "h2" }: { as?: "h1" | "h2" }) {
  const Heading = as;
  const wrap = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [idx, setIdx] = useState(N - 1);
  const [held, setHeld] = useState(false);       // user picked a pitch
  const [pressed, setPressed] = useState(false); // panel is being held down
  const [live, setLive] = useState(false);       // autoplay timer is running
  const engine = useRef<Engine | null>(null);

  const select = useCallback((i: number) => engine.current?.hold(i), []);
  const toggle = useCallback(() => {
    if (held) engine.current?.resume();
    else engine.current?.hold(idx);
  }, [held, idx]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = wrap.current;
    if (!canvas || !host) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const buf = document.createElement("canvas");
    const bctx = buf.getContext("2d", { willReadFrequently: true })!;

    let W = 0, H = 0;
    let cancelled = false;

    // ---- one cached bitmap per stop -------------------------------------
    let frames: Array<HTMLCanvasElement | null> = STOPS.map(() => null);

    const noise = (gx: number, gy: number) => {
      const n = Math.sin(gx * 12.9898 + gy * 78.233) * 43758.5453;
      return n - Math.floor(n);
    };

    // Rasterise the word at the dot-grid resolution (supersampled 4x, then
    // area averaged). Preserves letter counters, centres by real ink bounds.
    const coverage = (word: string, cols: number, rows: number) => {
      const SS = 4, cw = cols * SS, ch = rows * SS;
      buf.width = cw; buf.height = ch;
      bctx.clearRect(0, 0, cw, ch);
      bctx.textAlign = "left";
      bctx.textBaseline = "alphabetic";
      const fam = '"Celias","Sora",system-ui,sans-serif';
      let size = ch;
      for (let i = 0; i < 20; i++) {
        bctx.font = `400 ${size}px ${fam}`;   // Celias Regular, a weight the font ships
        const m = bctx.measureText(word);
        const w = m.actualBoundingBoxLeft + m.actualBoundingBoxRight;
        const h = m.actualBoundingBoxAscent + m.actualBoundingBoxDescent;
        // 66% width / 54% height keeps margins clear of the corner readouts
        if (w <= cw * 0.66 && h <= ch * 0.54) break;
        size *= 0.93;
      }
      bctx.font = `400 ${size}px ${fam}`;
      const m = bctx.measureText(word);
      const w = m.actualBoundingBoxLeft + m.actualBoundingBoxRight;
      const asc = m.actualBoundingBoxAscent, desc = m.actualBoundingBoxDescent;
      const x = (cw - w) / 2 + m.actualBoundingBoxLeft;
      const y = ch / 2 + (asc - desc) / 2;
      bctx.fillStyle = "#fff";
      bctx.fillText(word, x, y);
      const d = bctx.getImageData(0, 0, cw, ch).data;
      const g = new Float32Array(cols * rows);
      for (let gy = 0; gy < rows; gy++) {
        for (let gx = 0; gx < cols; gx++) {
          let s = 0;
          for (let a = 0; a < SS; a++)
            for (let b = 0; b < SS; b++)
              s += d[(((gy * SS + b) * cw) + (gx * SS + a)) * 4 + 3];
          g[gy * cols + gx] = s / (SS * SS * 255);
        }
      }
      return g;
    };

    // Draw stop i, fully lit, into its own canvas. Runs once per stop per size.
    const render = (i: number) => {
      const s = STOPS[i];
      const c = document.createElement("canvas");
      c.width = Math.max(1, Math.floor(W * dpr));
      c.height = Math.max(1, Math.floor(H * dpr));
      const x = c.getContext("2d")!;
      x.setTransform(dpr, 0, 0, dpr, 0, 0);

      const cols = Math.max(26, Math.round(440 / s.p));
      const cell = W / cols;
      const rows = Math.ceil(H / cell);
      const cov = coverage(s.word, cols, rows);

      const cob = s.p <= 1.5;                // COB lamp: tall, narrow
      const dotW = cell * (cob ? 0.4 : 0.66);
      const dotH = cell * (cob ? 0.82 : 0.66);
      const offX = (cell - dotW) / 2, offY = (cell - dotH) / 2;
      x.globalCompositeOperation = "lighter";
      for (let gy = 0; gy < rows; gy++) {
        for (let gx = 0; gx < cols; gx++) {
          // a lamp lights only if its cell is MOSTLY covered, keeps holes open
          if (cov[gy * cols + gx] < 0.42) continue;
          const lit = 0.92 + noise(gx, gy) * 0.08;
          const px = gx * cell + offX, py = gy * cell + offY;
          if (cell > 4.5) {
            x.fillStyle = `rgba(120,150,220,${lit * 0.1})`;
            x.fillRect(px - dotW * 0.85, py - dotH * 0.55, dotW * 2.7, dotH * 2.1);
            x.fillStyle = `rgba(150,180,240,${lit * 0.2})`;
            x.fillRect(px - dotW * 0.4, py - dotH * 0.28, dotW * 1.8, dotH * 1.56);
          }
          x.fillStyle = `rgba(255,255,255,${lit})`;
          x.fillRect(px, py, dotW, dotH);
        }
      }
      return c;
    };
    const frame = (i: number) => (frames[i] ??= render(i));

    // pre-render a stop while the browser is idle, so showing it is free
    const idle =
      (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number })
        .requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 120));
    const prewarm = (i: number) => idle(() => { if (!cancelled && W > 1) frame(i); }, { timeout: 1500 });

    // ---- compositing ------------------------------------------------------
    let cur = N - 1;          // stop being shown
    let from = -1;            // stop being faded out, -1 when settled
    let mix = 1;              // 0..1 progress of the fade into `cur`
    let raf = 0, fadeStart = 0;

    const paint = () => {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (from >= 0 && mix < 1) {
        ctx.globalAlpha = 1 - mix;
        ctx.drawImage(frame(from), 0, 0);
      }
      ctx.globalAlpha = mix;
      ctx.drawImage(frame(cur), 0, 0);
      ctx.globalAlpha = 1;
    };
    const tick = (t: number) => {
      const k = Math.min(1, (t - fadeStart) / FADE);
      mix = 1 - Math.pow(1 - k, 3);          // ease-out cubic
      paint();
      if (k < 1) raf = requestAnimationFrame(tick);
      else { from = -1; mix = 1; }
    };

    const show = (i: number, animate: boolean) => {
      cancelAnimationFrame(raf);
      if (i === cur && mix === 1) { paint(); return; }
      from = animate && !reduced ? cur : -1;
      cur = i;
      setIdx(i);
      if (from < 0) { mix = 1; paint(); }
      else { mix = 0; fadeStart = performance.now(); raf = requestAnimationFrame(tick); }
      prewarm(nextOf(i));
    };

    // ---- the ONE autoplay timer -------------------------------------------
    let timer: number | undefined;
    let isHeld = false, isPressed = false, onScreen = false;

    const schedule = () => {
      window.clearTimeout(timer);
      timer = undefined;
      const run = !reduced && !isHeld && !isPressed && onScreen && !document.hidden;
      setLive(run);
      if (!run) return;
      timer = window.setTimeout(() => {
        if (cancelled) return;
        show(nextOf(cur), true);
        schedule();
      }, HOLD);
    };

    engine.current = {
      hold: (i) => { isHeld = true; setHeld(true); show(i, true); schedule(); },
      resume: () => { isHeld = false; setHeld(false); schedule(); },
      press: (down) => { isPressed = down; setPressed(down); schedule(); },
    };

    // ---- sizing -----------------------------------------------------------
    const resize = () => {
      const r = host.getBoundingClientRect();
      const w = Math.max(1, Math.floor(r.width)), h = Math.max(1, Math.floor(r.height));
      if (w === W && h === H) return;
      W = w; H = h;
      canvas.width = Math.floor(W * dpr); canvas.height = Math.floor(H * dpr);
      canvas.style.width = W + "px"; canvas.style.height = H + "px";
      frames = STOPS.map(() => null);       // cached bitmaps are size-specific
      cancelAnimationFrame(raf);
      from = -1; mix = 1;
      paint();
      prewarm(nextOf(cur));
    };

    const io = new IntersectionObserver(
      ([e]) => { onScreen = e.isIntersecting; schedule(); },
      { threshold: 0.2 }
    );
    const onVis = () => schedule();
    document.addEventListener("visibilitychange", onVis);

    const ro = new ResizeObserver(() => resize());

    const start = () => {
      if (cancelled) return;
      resize();
      ro.observe(host);
      io.observe(host);
      if (reduced) { isHeld = true; setHeld(true); }
    };
    if (document.fonts?.ready) document.fonts.ready.then(start);
    else start();

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", onVis);
      io.disconnect();
      ro.disconnect();
      engine.current = null;
    };
  }, []);

  const s = STOPS[idx];
  const label = s.p < 2 ? `P${s.p.toFixed(1)}` : `P${s.p}`;
  const pressProps = {
    onPointerDown: () => engine.current?.press(true),
    onPointerUp: () => engine.current?.press(false),
    onPointerLeave: () => engine.current?.press(false),
    onPointerCancel: () => engine.current?.press(false),
  };

  return (
    <section id="pitch" className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden px-6 py-[2.5vh] md:px-12 lg:px-16">
      {/* darken ONLY this section (absolute, not fixed) so it does not tint the
          rest of the page when embedded in the homepage scroll */}
      {/* a bed: z-index -2, under the site-wide dot matrix (globals.css, LAYER ORDER) */}
      <div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: "rgba(0,0,0,0.3)", zIndex: -2 }} />

      <header className="pf-head relative z-10 mx-auto w-full max-w-6xl">
        <p className="hud mb-3" style={{ color: "#fff" }}>PIXEL PITCH</p>
        <Heading className="h-display h-lg" style={{ color: "#fff" }}>Read the room</Heading>
        <p className="mt-3 max-w-[54ch] text-sm font-light leading-relaxed text-white">
          Pixel pitch is the gap between two lamps, in millimetres. It is the one
          number that decides whether a screen works where you put it.
        </p>
      </header>

      {/* the panel */}
      <div className="relative z-10 mx-auto mt-6 w-full max-w-6xl">
        <div className="pf-panel relative w-full overflow-hidden" {...pressProps}>
          {/* client-supplied brand gradient as the panel ground */}
          <picture aria-hidden>
            <source type="image/avif" srcSet="/bg/pitch-bg.avif" />
            <source type="image/webp" srcSet="/bg/pitch-bg.webp" />
            <img
              src="/bg/pitch-bg.jpg"
              alt=""
              width={1920}
              height={1353}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </picture>
          {/* The gradient runs to near-white in two corners, and the lamps and
              readouts are white. This scrim holds them above 4.5:1 everywhere
              without flattening the colour. */}
          <div aria-hidden className="pf-panel__scrim absolute inset-0" />

          <div ref={wrap} className="absolute inset-0" aria-hidden>
            <canvas ref={canvasRef} className="absolute inset-0" />
          </div>

          {/* instrument readouts, the three specs live here, per pitch */}
          <div className="pf-readout pointer-events-none absolute inset-0 flex flex-col justify-between p-4 md:p-7">
            <div className="flex items-start justify-between gap-6">
              <span className="h-display leading-none" style={{ fontSize: "clamp(1.8rem,3.6vw,3rem)", color: "#fff" }}>
                {label}
              </span>
              <div className="hud text-right leading-[1.9]" style={{ color: "#fff" }}>
                <div>{s.res} PX / MODULE</div>
                <div>CONTRAST {s.contrast}</div>
                <div>{s.nits} CD/M²</div>
              </div>
            </div>
            <div className="flex items-end justify-between gap-6">
              <span className="hud" style={{ color: "#fff" }}>VIEW FROM {s.dist}</span>
              <span className="hud" style={{ color: "#fff" }}>{s.lamp} LAMP</span>
            </div>
          </div>

          {/* time left on this pitch. Restarts per stop (key), freezes on hold */}
          <div
            key={idx}
            aria-hidden
            className="pf-timer"
            style={{ animationDuration: `${HOLD}ms`, animationPlayState: live ? "running" : "paused" }}
          />
        </div>

        {/* the ten stops, a ruler, not a free slider. discrete only. */}
        <div className="mt-6">
          <div className="relative h-px w-full" style={{ background: "rgba(255,255,255,0.16)" }}>
            <div
              className="absolute top-0 h-px transition-all duration-500"
              style={{ background: "#ffffff", left: 0, width: `${(idx / (N - 1)) * 100}%` }}
            />
          </div>
          <div className="mt-4 flex justify-between">
            {STOPS.map((stop, i) => {
              const active = i === idx;
              return (
                <button
                  key={stop.p}
                  onClick={() => select(i)}
                  data-haptic="select"
                  className="hud pf-stop"
                  style={{ fontSize: "0.72rem", letterSpacing: "0.1em" }}
                  aria-pressed={active}
                  aria-label={`Hold pitch P${stop.p}`}
                >
                  {stop.p < 2 ? stop.p.toFixed(1) : stop.p}
                </button>
              );
            })}
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
            <button type="button" onClick={toggle} className="pf-play" aria-pressed={held} data-hover>
              {held ? <Play size={13} strokeWidth={1.75} aria-hidden /> : <Pause size={13} strokeWidth={1.75} aria-hidden />}
              {held ? "Play" : "Pause"}
            </button>
            <p className="text-[0.72rem] uppercase tracking-[0.16em] text-white">
              {held
                ? `Holding ${label}. Press play to resume.`
                : pressed
                  ? "Paused while you hold."
                  : "Coarse to fine. Tap a pitch to hold it, or press and hold the screen."}
            </p>
          </div>
          <p className="mt-2 text-[0.72rem] uppercase tracking-[0.16em] text-white/65">
            Hikvision-typical specs, per 320 × 160 mm module.
          </p>
        </div>

        {/* the readable use-case */}
        <div
          className="mt-4 grid gap-x-12 gap-y-3 border-t pt-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]"
          style={{ borderColor: "rgba(169,198,247,0.14)" }}
        >
          <div>
            <p className="hud mb-2" style={{ color: "#fff" }}>TYPICAL USE</p>
            <p className="h-display" style={{ fontSize: "clamp(1.4rem,2.4vw,2rem)", color: "#fff" }}>{s.word}</p>
          </div>
          <p className="max-w-[52ch] self-center text-base font-light leading-relaxed text-white">{s.use}</p>
        </div>
      </div>

      <div className="relative z-10 mx-auto mt-5 w-full max-w-6xl">
        {/* the enquiry line (lib/contact.ts) */}
        <p className="hud inline-flex flex-wrap items-center gap-x-5 gap-y-2" style={{ color: "#fff" }}>
          Tell us the wall <span aria-hidden>&rarr;</span>
          {CONTACTS.map((c) => (
            <a key={c.wa} href={c.tel} className="transition-opacity duration-300 hover:opacity-70">
              {c.display}
            </a>
          ))}
        </p>
      </div>
    </section>
  );
}
