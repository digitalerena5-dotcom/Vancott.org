"use client";

// PRODUCTS, "Four ways to own a wall." An interactive expand-on-hover row.
// Each product is a live LED-macro render at its own dot density (coarse outdoor
// to fine COB). Hovering a panel expands it and lights its lamps; the others dim
// to narrow strips. Replaces the old scroll-pinned card theatre.
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { products } from "@/lib/projects";

// per-product render character: dot cell size (implies pitch), curved surface for
// the flexible line, glow for the COB flagship
const RENDER = [
  { cell: 28, curve: false, glow: false, cob: false, outdoor: true },  // Outdoor SMD: real 3535 packages, macro
  { cell: 10, curve: false, glow: false, cob: false, outdoor: false }, // Indoor SMD, medium
  { cell: 13, curve: true,  glow: false, cob: false, outdoor: false }, // Flexible SMD, curved
  { cell: 15, curve: false, glow: true,  cob: true,  outdoor: false }, // COB, macro: 3 sub-pixel stripes under resin
];

// OUTDOOR SMD, drawn as the real part (client direction): an outdoor P-series
// module is a black face carrying SMD3535 lamps, each a 3.5mm matte-black
// epoxy package with the red, green and blue chips under a clear lens, and a
// row of black sun-shade ribs above each line of lamps to keep daylight off
// them. The package and rib are painted once into sprites; each frame only
// stamps them and adds the light, so it costs no more than the old dots.
type Sprites = { base: HTMLCanvasElement; glow: HTMLCanvasElement; cell: number; dpr: number };
function makeOutdoorSprites(cell: number, dpr: number): Sprites {
  const mk = (w: number, h: number) => {
    const c = document.createElement("canvas");
    c.width = Math.ceil(w * dpr); c.height = Math.ceil(h * dpr);
    const x = c.getContext("2d")!; x.scale(dpr, dpr);
    return [c, x] as const;
  };
  const C = cell;
  // --- base: one cell of module face, rib, package, lens, chips (unlit) ---
  const [base, b] = mk(C, C);
  b.fillStyle = "#040507"; b.fillRect(0, 0, C, C);                 // module face
  const pk = C * 0.5, px = (C - pk) / 2, py = C * 0.34;              // 3535 package
  const r = pk * 0.12;
  const body = b.createLinearGradient(px, py, px + pk, py + pk);
  body.addColorStop(0, "#1b1d22"); body.addColorStop(0.5, "#0d0e11"); body.addColorStop(1, "#08090b");
  b.fillStyle = body;
  b.beginPath(); b.roundRect(px, py, pk, pk, r); b.fill();
  b.strokeStyle = "rgba(255,255,255,0.07)"; b.lineWidth = 0.6;      // machined edge catching light
  b.beginPath(); b.roundRect(px + 0.3, py + 0.3, pk - 0.6, pk - 0.6, r); b.stroke();
  const lx = C / 2, ly = py + pk / 2, lr = pk * 0.36;               // clear lens
  const lens = b.createRadialGradient(lx - lr * 0.3, ly - lr * 0.3, lr * 0.1, lx, ly, lr);
  lens.addColorStop(0, "#2a2e36"); lens.addColorStop(1, "#111318");
  b.fillStyle = lens; b.beginPath(); b.arc(lx, ly, lr, 0, Math.PI * 2); b.fill();
  const chip = lr * 0.32;                                           // R G B dies in a row
  [["#7a1f22", -1], ["#1f6a35", 0], ["#22348a", 1]].forEach(([col, k]) => {
    b.fillStyle = col as string;
    b.fillRect(lx + (k as number) * chip * 1.25 - chip / 2, ly - chip / 2, chip, chip);
  });
  b.fillStyle = "rgba(255,255,255,0.35)";                           // lens specular
  b.beginPath(); b.ellipse(lx - lr * 0.38, ly - lr * 0.42, lr * 0.28, lr * 0.13, -0.6, 0, Math.PI * 2); b.fill();
  // sun-shade rib above the lamp row, with its shadow falling onto the package
  const rib = C * 0.2;
  const rg = b.createLinearGradient(0, 0, 0, rib);
  rg.addColorStop(0, "#15171c"); rg.addColorStop(1, "#060709");
  b.fillStyle = rg; b.fillRect(0, 0, C, rib);
  b.fillStyle = "rgba(255,255,255,0.06)"; b.fillRect(0, 0, C, 0.7);  // lit top lip
  const sh = b.createLinearGradient(0, rib, 0, rib + C * 0.22);
  sh.addColorStop(0, "rgba(0,0,0,0.75)"); sh.addColorStop(1, "rgba(0,0,0,0)");
  b.fillStyle = sh; b.fillRect(0, rib, C, C * 0.22);
  // --- glow: what one lit lamp adds (drawn additively, scaled by brightness) ---
  const G = C * 2;
  const [glow, g] = mk(G, G);
  const gx = G / 2, gy = G / 2;
  const bloom = g.createRadialGradient(gx, gy, 0, gx, gy, G / 2);
  // tight bloom: light stays around the lens so the black package, its edge
  // and the chips stay crisp (a wide soft bloom read as blur)
  bloom.addColorStop(0, "rgba(150,185,255,0.42)"); bloom.addColorStop(0.12, "rgba(70,120,255,0.2)");
  bloom.addColorStop(0.32, "rgba(30,77,255,0.05)"); bloom.addColorStop(1, "rgba(30,77,255,0)");
  g.fillStyle = bloom; g.fillRect(0, 0, G, G);
  const core = g.createRadialGradient(gx, gy, 0, gx, gy, lr);
  core.addColorStop(0, "rgba(245,250,255,0.95)"); core.addColorStop(0.5, "rgba(190,212,255,0.7)"); core.addColorStop(0.92, "rgba(110,150,255,0.15)"); core.addColorStop(1, "rgba(110,150,255,0)");
  g.fillStyle = core; g.beginPath(); g.arc(gx, gy, lr, 0, Math.PI * 2); g.fill();
  return { base, glow, cell: C, dpr };
}

export default function SpecDeck() {
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);
  const canvases = useRef<(HTMLCanvasElement | null)[]>([]);

  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const wide = window.matchMedia("(min-width: 768px)").matches;
    let raf = 0;
    let outdoorSprites: Sprites | null = null;

    const noise = (x: number, y: number) => {
      const n = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
      return n - Math.floor(n);
    };

    const drawSlice = (i: number, t: number) => {
      const c = canvases.current[i];
      if (!c) return;
      const ctx = c.getContext("2d");
      if (!ctx) return;
      const p = RENDER[i];
      // SHARPNESS: the outdoor card is a macro of real parts, so it draws at
      // the screen's FULL pixel density (up to 3x on phones). Capped at 1.5x
      // it was half resolution on a phone and stretched up: visibly soft.
      // The three dot fields keep the 1.5x cap; they are tiny squares.
      const pr = p.outdoor ? Math.min(window.devicePixelRatio || 1, 3) : dpr;
      const W = Math.max(1, Math.floor(c.clientWidth));
      const H = Math.max(1, Math.floor(c.clientHeight));
      if (c.width !== Math.floor(W * pr) || c.height !== Math.floor(H * pr)) {
        c.width = Math.floor(W * pr);
        c.height = Math.floor(H * pr);
        ctx.setTransform(pr, 0, 0, pr, 0, 0);
      }
      const isActive = i === activeRef.current;
      // DETAIL ON DESKTOP. A phone draws the 28px lamp at 3x, so the lens, RGB
      // dies and sun-shade rib all read. A desktop screen is 1x to 1.5x, where
      // the same 28px collapses to a dot. From 768px up the outdoor lamp is
      // sized off the panel HEIGHT instead (about 9 rows, like a phone shows),
      // which is fixed at 60vh, so hovering between panels never re-sizes it.
      const cell = p.outdoor && wide
        ? Math.round(Math.min(84, Math.max(p.cell, H / 9)))
        : p.cell;
      if (p.outdoor) {
        if (!outdoorSprites || outdoorSprites.cell !== cell || outdoorSprites.dpr !== pr)
          outdoorSprites = makeOutdoorSprites(cell, pr);
        ctx.imageSmoothingQuality = "high";
        const sp = outdoorSprites;
        const cols = Math.ceil(W / cell) + 1, rows = Math.ceil(H / cell) + 1;
        const scanX = isActive ? ((t * 0.0004) % 1.6) - 0.3 : -99;
        const base = isActive ? 0.55 : 0.22;
        ctx.globalCompositeOperation = "source-over";
        ctx.globalAlpha = 1;
        for (let gy = 0; gy < rows; gy++)
          for (let gx = 0; gx < cols; gx++) ctx.drawImage(sp.base, gx * cell, gy * cell, cell, cell);
        ctx.globalCompositeOperation = "lighter";
        const lensY = cell * 0.34 + cell * 0.25;   // centre of the lens inside its cell
        for (let gy = 0; gy < rows; gy++) {
          for (let gx = 0; gx < cols; gx++) {
            const d = Math.abs(gx / cols - scanX);
            const scan = d < 0.14 ? (1 - d / 0.14) * 0.5 : 0;
            const lit = Math.min(1, base * (0.8 + noise(gx, gy) * 0.2) + scan);
            if (lit < 0.05) continue;
            ctx.globalAlpha = lit;
            ctx.drawImage(sp.glow, gx * cell + cell / 2 - cell, gy * cell + lensY - cell, cell * 2, cell * 2);
          }
        }
        ctx.globalAlpha = 1;
        ctx.globalCompositeOperation = "source-over";
        return;
      }
      const cols = Math.ceil(W / cell) + 1;
      const rows = Math.ceil(H / cell) + 2;
      const dot = cell * 0.62;
      const scanX = isActive ? ((t * 0.0004) % 1.6) - 0.3 : -99;
      const base = isActive ? 0.55 : 0.22; // active lamps burn brighter

      ctx.clearRect(0, 0, W, H);
      ctx.globalCompositeOperation = "lighter";
      for (let gy = 0; gy < rows; gy++) {
        for (let gx = 0; gx < cols; gx++) {
          const x = gx * cell;
          // curved surface: displace the row vertically along a sine wave
          const curveY = p.curve ? Math.sin((gx / cols) * Math.PI * 2 + 0.6) * cell * 1.4 : 0;
          const y = gy * cell - cell + curveY;
          const jitter = 0.8 + noise(gx, gy) * 0.2;
          const d = Math.abs(gx / cols - scanX);
          const scan = d < 0.14 ? (1 - d / 0.14) * 0.5 : 0;
          const lit = Math.min(1, base * jitter + scan);
          if (lit < 0.03) continue;
          const core = `rgba(${(169 + 70 * lit) | 0},${(198 + 45 * lit) | 0},255,${lit})`;
          if (p.cob) {
            // COB macro: three micro stretched-vertical sub-pixels grouped
            // together (R/G/B), then a gap of dark before the next pixel
            const subW = cell * 0.12;
            const subH = cell * 0.74;
            const gap = cell * 0.05;
            const groupW = subW * 3 + gap * 2;
            const sx0 = x + (cell - groupW) / 2;
            const sy0 = y + (cell - subH) / 2;
            ctx.fillStyle = `rgba(140,170,255,${lit * 0.09})`;
            ctx.fillRect(sx0 - subW * 2.4, sy0 - subW * 2, groupW + subW * 4.8, subH + subW * 4);
            ctx.fillStyle = `rgba(150,180,255,${lit * 0.16})`;
            ctx.fillRect(sx0 - subW, sy0 - subW, groupW + subW * 2, subH + subW * 2);
            ctx.fillStyle = core;
            for (let s = 0; s < 3; s++) ctx.fillRect(sx0 + s * (subW + gap), sy0, subW, subH);
          } else {
            if (p.glow) {
              ctx.fillStyle = `rgba(140,170,255,${lit * 0.18})`;
              ctx.fillRect(x - dot * 0.4, y - dot * 0.4, dot * 1.8, dot * 1.8);
            }
            ctx.fillStyle = core;
            ctx.fillRect(x, y, dot, dot);
          }
        }
      }
      ctx.globalCompositeOperation = "source-over";
    };

    if (reduced) {
      RENDER.forEach((_, i) => drawSlice(i, 0));
      return;
    }

    // PERF: only animate while the section is actually on screen and the tab is
    // visible. Four canvases redrawing thousands of rects per frame off-screen
    // was the single largest cost on the page.
    let running = false;
    const loop = (t: number) => {
      for (let i = 0; i < RENDER.length; i++) drawSlice(i, t);
      raf = requestAnimationFrame(loop);
    };
    const play = () => {
      if (running || document.hidden) return;
      running = true;
      raf = requestAnimationFrame(loop);
    };
    const pause = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    const host = canvases.current[0]?.closest("section");
    let onScreen = false;
    const io = new IntersectionObserver(
      ([e]) => {
        onScreen = e.isIntersecting;
        if (onScreen) play();
        else pause();
      },
      { rootMargin: "200px" }
    );
    if (host) io.observe(host);

    const onVis = () => (document.hidden || !onScreen ? pause() : play());
    document.addEventListener("visibilitychange", onVis);

    return () => {
      pause();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return (
    <section id="products" className="relative w-full overflow-hidden px-6 py-[11vh] md:px-12">
      {/* wave-light backdrop, dimmed so the panels read on top */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <Image src="/bg/four-ways.jpg" alt="" role="presentation" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0" style={{ background: "rgba(3,3,10,0.62)" }} />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <p className="hud mb-3" style={{ color: "#fff" }}>PRODUCTS</p>
        {/* heading, then its line directly beneath. The explainer used to float
            in the far top-right corner at 12px, aligned to nothing. */}
        <div className="mb-9">
          <h2 className="h-display h-xl" style={{ color: "#fff" }}>Four ways to own a wall</h2>
          <p className="mt-4 max-w-[52ch] text-sm font-light leading-relaxed text-white/70 md:text-base">
            Coarse and bright for the street, flawless and close for the studio.
            Hover to bring each one to life.
          </p>
        </div>

        <div className="mx-auto flex w-[95%] flex-col gap-2 md:h-[60vh] md:flex-row">
          {products.map((p, i) => {
            const isActive = i === active;
            return (
              <div
                key={p.name}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                tabIndex={0}
                role="button"
                data-haptic="select"
                aria-pressed={isActive}
                aria-label={p.name}
                className={`group relative cursor-pointer overflow-hidden rounded-xl border transition-[flex,min-height,border-color] duration-500 ease-out focus:outline-none ${
                  isActive
                    ? "border-white/25 min-h-[42vh] md:min-h-0"
                    : "border-white/10 min-h-[15vh] md:min-h-0"
                }`}
                style={{ flex: isActive ? 3 : 1 }}
              >
                {/* live LED render */}
                <canvas
                  ref={(el) => { canvases.current[i] = el; }}
                  className="absolute inset-0 h-full w-full"
                  /* bloom is baked into the canvas draw; a CSS drop-shadow here
                     would re-filter the whole surface every animated frame */
                  aria-hidden
                />
                {/* COB only: matte black-tinted resin mask over the sub-pixels, 
                    flat (no gloss) with a soft inner darkening, like real COB */}
                {RENDER[i].cob && (
                  <div
                    aria-hidden
                    className="absolute inset-0"
                    style={{ background: "rgba(4,5,11,0.42)", boxShadow: "inset 0 0 70px rgba(0,0,0,0.55)" }}
                  />
                )}
                {/* legibility scrim, stronger when active */}
                <div
                  aria-hidden
                  className="absolute inset-0 transition-opacity duration-500"
                  style={{ background: "linear-gradient(180deg, rgba(3,3,10,0.35) 0%, rgba(3,3,10,0.82) 78%)" }}
                />

                {/* content */}
                <div className="relative flex h-full flex-col justify-end p-5 md:p-7">
                  <div className="flex items-baseline gap-3">
                    <span className="hud" style={{ color: "#a9c6f7" }}>{String(i + 1).padStart(2, "0")}</span>
                    {RENDER[i].glow && (
                      <span className="hud" style={{ color: "#a9c6f7" }}>FLAGSHIP</span>
                    )}
                  </div>
                  {/* A collapsed panel is narrow, so its name is set smaller there.
                      At one size for both states, "FLEXIBLE SMD" was cut off to
                      "FLEXIBL" by the panel edge. (Phones stack the panels full
                      width, so the small size applies from 768px up only.) */}
                  <h3
                    className={`h-display mt-2 ${isActive ? "" : "spec-name--closed"}`}
                    style={{ color: "#fff", fontSize: "clamp(1.5rem,2.6vw,2.4rem)", lineHeight: 1 }}
                  >
                    {p.name}
                  </h3>

                  {/* detail revealed on active */}
                  <div
                    className="grid transition-all duration-500"
                    style={{
                      gridTemplateRows: isActive ? "1fr" : "0fr",
                      opacity: isActive ? 1 : 0,
                    }}
                  >
                    <div className="overflow-hidden">
                      <p className="mt-4 max-w-[42ch] text-sm font-light leading-relaxed text-white/75">
                        {p.desc}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1">
                        {p.spec.split("·").map((chip) => (
                          <span key={chip} className="text-xs tracking-wide text-blue-300/80">
                            {chip.trim()}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
