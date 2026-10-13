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
  { cell: 16, curve: false, glow: false, cob: false }, // Outdoor SMD, coarse
  { cell: 10, curve: false, glow: false, cob: false }, // Indoor SMD, medium
  { cell: 13, curve: true,  glow: false, cob: false }, // Flexible SMD, curved
  { cell: 15, curve: false, glow: true,  cob: true },  // COB, macro: 3 sub-pixel stripes under resin
];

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
    let raf = 0;

    const noise = (x: number, y: number) => {
      const n = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
      return n - Math.floor(n);
    };

    const drawSlice = (i: number, t: number) => {
      const c = canvases.current[i];
      if (!c) return;
      const ctx = c.getContext("2d");
      if (!ctx) return;
      const W = Math.max(1, Math.floor(c.clientWidth));
      const H = Math.max(1, Math.floor(c.clientHeight));
      if (c.width !== Math.floor(W * dpr) || c.height !== Math.floor(H * dpr)) {
        c.width = Math.floor(W * dpr);
        c.height = Math.floor(H * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      const p = RENDER[i];
      const isActive = i === activeRef.current;
      const cell = p.cell;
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
        <Image src="/bg/waves.jpg" alt="" role="presentation" fill sizes="100vw" className="object-cover" />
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
