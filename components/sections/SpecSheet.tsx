"use client";

// TECHNICAL SPECIFICATIONS — mobile.
// Real crawlable text in place of the old raster infographic.
//
// BELONGING: paints NO background. `.ambient` is a fixed WebGL field at
// z-index -1 and every sibling section is transparent over it; an opaque
// panel here reads as a foreign object pasted onto the page.
//
// ART: every graphic from the infographic is redrawn as stroke-only line art
// (components/spec/wireframes) and traced on entry with anime.js v4
// `svg.createDrawable`. Plates alternate side to break the grid.
//
// FRAMING (do not soften): MAXIMA ACROSS THE RANGE, not one cabinet. Pitch
// and depth read "as fine as" / "from" because smaller is better.

import { useEffect, useRef } from "react";
import {
  WfPitch, WfBright, WfRefresh, WfLife, WfAngle, WfColour, WfIp, WfDepth,
  WfAccess, WfFrame, WfChip, WfCloud, WfSeam, WfFormats, WfWall,
} from "@/components/spec/wireframes";

type Spec = { qual?: string; value: string; unit?: string; label: string; note: string; art: React.ReactNode };

const SPECS: Spec[] = [
  // [CONFIRM WITH CLIENT] finest pitch VANCOTT can actually supply.
  { qual: "as fine as", value: "P1.25", label: "Pixel pitch", note: "Fine-pitch COB for close viewing", art: <WfPitch /> },
  { qual: "up to", value: "6500", unit: "nits", label: "Brightness", note: "Readable in direct sun", art: <WfBright /> },
  { qual: "up to", value: "7680", unit: "Hz", label: "Refresh rate", note: "Flicker-free on camera", art: <WfRefresh /> },
  { qual: "up to", value: "100,000", unit: "hrs", label: "Rated lifespan", note: "Years of continuous run", art: <WfLife /> },
  { qual: "up to", value: "160", unit: "°", label: "Viewing angle", note: "Legible from the kerb", art: <WfAngle /> },
  { value: "16.7", unit: "M", label: "Colour depth", note: "True-to-life reproduction", art: <WfColour /> },
  { value: "IP65", label: "Ingress rating", note: "Sealed against rain and dust", art: <WfIp /> },
  { qual: "from", value: "48", unit: "mm", label: "Cabinet depth", note: "Ultra-thin profile", art: <WfDepth /> },
  { value: "Front", label: "Service access", note: "Tool-free, magnetic modules", art: <WfAccess /> },
  { value: "Aluminium", label: "Cabinet build", note: "Aircraft-grade, die-cast frame", art: <WfFrame /> },
  { value: "NovaStar", label: "Processing", note: "Professional-grade control", art: <WfChip /> },
  { value: "Cloud", label: "Management", note: "Run the estate remotely", art: <WfCloud /> },
  { value: "Zero", unit: "seam", label: "Panel joints", note: "Continuous across cabinets", art: <WfSeam /> },
  { value: "Any", unit: "shape", label: "Formats", note: "Flat, curved and bespoke", art: <WfFormats /> },
];

export default function SpecSheet() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const plates = Array.from(el.querySelectorAll<HTMLElement>("[data-plate]"));
    const ios: IntersectionObserver[] = [];

    const timers: number[] = [];

    // Reduced motion: leave every plate fully drawn, no tracing at all.
    if (reduce) return;

    for (const plate of plates) {
      const paths = Array.from(plate.querySelectorAll<SVGElement>(".wf"));
      if (!paths.length) continue;

      // pathLength="1" normalises EVERY shape to a unit length, so the draw is
      // a plain CSS dashoffset 1 -> 0. No runtime length measurement, no
      // library, and it degrades to "fully drawn" if anything below fails.
      paths.forEach((p, i) => {
        p.setAttribute("pathLength", "1");
        p.style.transitionDelay = `${i * 26}ms`;
      });

      // arm (hide) only now, from JS — the no-JS/crawler render stays drawn
      plate.classList.add("is-armed");

      let done = false;
      const fire = () => {
        if (done) return;
        done = true;
        plate.classList.add("is-in");
      };

      // already on screen at mount? draw immediately, don't wait for anything
      if (plate.getBoundingClientRect().top < window.innerHeight * 0.92) {
        requestAnimationFrame(() => requestAnimationFrame(fire));
        continue;
      }

      const io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) if (e.isIntersecting) { fire(); io.unobserve(plate); }
        },
        { threshold: 0.2, rootMargin: "0px 0px -8% 0px" }
      );
      io.observe(plate);
      ios.push(io);

      // failsafe: never ship blank art if the observer never reports
      timers.push(window.setTimeout(fire, 5000));
    }
    return () => {
      ios.forEach((o) => o.disconnect());
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  return (
    <section ref={root} aria-labelledby="sp-h" className="sp md:hidden">
      {/* shared stroke gradient — this is what stops the line art reading flat */}
      <svg width="0" height="0" aria-hidden focusable="false" className="sp-defs">
        <defs>
          <linearGradient id="wf-l" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
            <stop offset="52%" stopColor="#d8e6ff" stopOpacity="0.82" />
            <stop offset="100%" stopColor="#5f86ff" stopOpacity="0.4" />
          </linearGradient>
        </defs>
      </svg>

      <header className="sp-head">
        <h2 id="sp-h" className="sp-title">
          Every figure
          <br />
          at its limit
        </h2>
        <p className="sp-sub">
          Maximum specifications across the VANCOTT range, no single cabinet
          reaches every maximum at once
        </p>
      </header>

      <div className="sp-hero" data-plate>
        <span className="sp-glow sp-glow--hero" aria-hidden />
        <div className="sp-hero__art" aria-hidden>
          <WfWall />
        </div>
      </div>

      <ol className="sp-plates">
        {SPECS.map((s) => (
          <li className="sp-plate" key={s.label} data-plate>
            <div className="sp-plate__art" aria-hidden>
              <span className="sp-glow" />
              {s.art}
            </div>
            <div className="sp-plate__txt">
              {s.qual && <span className="sp-qual">{s.qual}</span>}
              <p className="sp-fig">
                <span className="sp-num">{s.value}</span>
                {s.unit && <span className="sp-unit">{s.unit}</span>}
              </p>
              <h3 className="sp-lab">{s.label}</h3>
              <p className="sp-note">{s.note}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
