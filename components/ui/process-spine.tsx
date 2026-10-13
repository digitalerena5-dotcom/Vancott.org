"use client";

// PROCESS SPINE — a hand-drawn pen scribble that draws itself down the page as
// the reader scrolls, circling each step and carrying a staggered typographic
// reveal.
//
// WHY A SCRIBBLE DRAWS WELL: it is ONE continuous path, so the reveal is a
// genuine progressive draw via stroke-dashoffset rather than a mask sliding
// over something already rendered. Two <path> nodes total, no SVG filter.
//
//   • ink  — dasharray "1 1", offset (1 - p)      -> visible from 0 to p
//   • tip  — dasharray "TIP 1", offset (TIP - p)  -> a short bright segment
//            sitting exactly at the leading edge, so a lit pen nib travels
//            along the line as it is written.
//
// pathLength="1" normalises both, so the maths is independent of the actual
// path length and of how many steps are passed in.
//
// The line is a seeded hand-wobble — low-frequency sine noise on the normal —
// run through Catmull-Rom smoothing so it flows like a pen stroke instead of a
// polyline. At each step it loops around the anchor the way you would circle
// something in a notebook.
//
// Motion law: the type reveal is transform/opacity only. stroke-dashoffset is
// the one exception and it runs on a single path.

import { useEffect, useRef } from "react";

export type Step = { k: string; v: string };

const W = 1000;
const LANE_L = 300, LANE_R = 700;
const TOP = 180, GAP = 400, BOTTOM = 200;

const LOOP_R = 52;        // radius of the scribbled circle at each step
const WOBBLE = 7.5;       // hand-shake amplitude, user units
const TIP = 0.014;        // pen-nib length as a fraction of the whole path

type P = { x: number; y: number };

/** deterministic hand-shake: a few detuned sines, so it never repeats visibly */
function shake(t: number, seed: number) {
  return (
    Math.sin(t * 11.3 + seed * 2.1) * 0.55 +
    Math.sin(t * 27.7 + seed * 5.7) * 0.3 +
    Math.sin(t * 61.1 + seed * 1.3) * 0.15
  );
}

function buildPoints(anchors: P[]): P[] {
  const pts: P[] = [];

  anchors.forEach((a, i) => {
    // --- circle the step, like circling a word ---
    const turns = 1.18;
    const start = i % 2 === 0 ? Math.PI * 0.82 : Math.PI * 0.18;
    const N = 34;
    for (let k = 0; k <= N; k++) {
      const u = k / N;
      const ang = start + u * Math.PI * 2 * turns;
      const r = LOOP_R * (0.86 + 0.2 * u) + shake(u * 6, i) * 3.2;
      pts.push({ x: a.x + Math.cos(ang) * r * 1.22, y: a.y + Math.sin(ang) * r });
    }

    // --- run on to the next step ---
    const b = anchors[i + 1];
    if (!b) return;
    const dx = b.x - a.x, dy = b.y - a.y;
    const L = Math.hypot(dx, dy);
    const ux = dx / L, uy = dy / L;
    const nx = -uy, ny = ux;
    const M = 46;
    for (let k = 1; k < M; k++) {
      const u = k / M;
      // ease away from the loop so the exit is not a hard corner
      const fade = Math.min(1, u * 4) * Math.min(1, (1 - u) * 4);
      const off = shake(u * 5 + i, i + 3) * WOBBLE * (0.5 + fade);
      pts.push({
        x: a.x + ux * L * u + nx * off,
        y: a.y + uy * L * u + ny * off,
      });
    }
  });

  return pts;
}

/** Catmull-Rom through the points, emitted as cubics — a flowing pen line */
function toPath(pts: P[]) {
  if (pts.length < 4) return "";
  let d = `M${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    const c1x = p1.x + (p2.x - p0.x) / 6, c1y = p1.y + (p2.y - p0.y) / 6;
    const c2x = p2.x - (p3.x - p1.x) / 6, c2y = p2.y - (p3.y - p1.y) / 6;
    d += `C${c1x.toFixed(1)} ${c1y.toFixed(1)} ${c2x.toFixed(1)} ${c2y.toFixed(1)} ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
  }
  return d;
}

export default function ProcessSpine({
  steps, kicker, heading,
}: { steps: Step[]; kicker?: string; heading?: string }) {
  const root = useRef<HTMLDivElement>(null);

  const H = TOP + GAP * (steps.length - 1) + BOTTOM;
  const anchors: P[] = steps.map((_, i) => ({ x: i % 2 === 0 ? LANE_L : LANE_R, y: TOP + i * GAP }));
  const d = toPath(buildPoints(anchors));

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const stepEls = Array.from(el.querySelectorAll<HTMLElement>("[data-step]"));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.setProperty("--p", "1");
      stepEls.forEach((n) => n.classList.add("is-on"));
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const p = Math.max(0, Math.min(1, (window.innerHeight * 0.72 - r.top) / Math.max(1, r.height * 0.8)));
      el.style.setProperty("--p", p.toFixed(4));
      // a step's type lands just as the pen finishes circling it
      stepEls.forEach((s, i) => {
        const at = (TOP + i * GAP) / H;
        s.classList.toggle("is-on", p >= at * 0.96);
      });
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [H]);

  return (
    <section className="ps" ref={root}>
      <div className="ps__tint" aria-hidden />

      <header className="ps__head">
        {kicker && <p className="cb-kicker">{kicker}</p>}
        {heading && <h2 className="ps__h">{heading}</h2>}
      </header>

      <div className="ps__stage">
        <svg className="ps__svg" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMin meet" aria-hidden>
          {/* the ink, written from the top down */}
          <path className="ps__ink" d={d} pathLength="1" />
          {/* the nib: a short lit segment pinned to the leading edge */}
          <path className="ps__tip" d={d} pathLength="1" />
        </svg>

        <ol className="ps__steps">
          {steps.map((s, i) => {
            const laneL = i % 2 === 0;
            const words = s.k.split(" ");
            const hdr = laneL
              ? { "--r": "72%", "--ta": "right", "--jc": "flex-end" }
              : { "--l": "72%", "--ta": "left", "--jc": "flex-start" };
            const body = laneL
              ? { "--l": "40%", "--ta": "left" }
              : { "--r": "40%", "--ta": "right" };
            return (
              <li key={s.k} data-step className="ps__step" style={{ top: `${((TOP + i * GAP) / H) * 100}%` }}>
                <div className="ps__side ps__hdr" style={hdr as React.CSSProperties}>
                  <span className="ps__n">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="ps__k">
                    {words.map((w, wi) => (
                      <span className="ps__w" key={wi}>
                        <i style={{ transitionDelay: `${0.06 + wi * 0.055}s` }}>{w}</i>
                      </span>
                    ))}
                  </h3>
                </div>
                <div className="ps__side ps__body" style={body as React.CSSProperties}>
                  <p className="ps__v">{s.v}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
