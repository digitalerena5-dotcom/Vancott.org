"use client";

// SPEC SHEET — light edition. White, edge-to-edge, typography-led.
// The site is dark; this section flips to white and lets only a whisper of
// the shader through. Hierarchy is carried by SIZE, WEIGHT and COLOUR, never
// by boxes.
//
// LAYOUT: deliberately asymmetric. The lead spec is oversized and offset, the
// second and third sit lower and inset, the medium rows run edge-to-edge with
// a hairline and an index numeral, and the fine grid staggers. Nothing sits on
// a lazy centred axis.
//
// FRAMING (do not soften): maxima across the range, not one cabinet. Pitch and
// depth read "as fine as" / "from" because smaller is better.

import type React from "react";
import { useEffect, useRef } from "react";
import ParallaxHeader from "@/components/ui/parallax-header";
import BoldStats from "@/components/ui/stats-bold";

const I = { fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round" } as const;

const IconPitch = () => (<svg viewBox="0 0 24 24" {...I}>{[7, 12, 17].map((y) => [7, 12, 17].map((x) => <circle key={`${x}${y}`} cx={x} cy={y} r="1.15" />))}</svg>);
const IconNits = () => (<svg viewBox="0 0 24 24" {...I}><circle cx="12" cy="12" r="4" />{[0, 45, 90, 135, 180, 225, 270, 315].map((a) => { const r = (a * Math.PI) / 180; return <line key={a} x1={12 + 6.5 * Math.cos(r)} y1={12 + 6.5 * Math.sin(r)} x2={12 + 9 * Math.cos(r)} y2={12 + 9 * Math.sin(r)} />; })}</svg>);
const IconRefresh = () => (<svg viewBox="0 0 24 24" {...I}><path d="M3 13c2-6 3.5-6 5.5 0s3.5 6 5.5 0 3.5-6 5.5 0" /><path d="M3 17.5c1.6-3.5 3-3.5 4.6 0" opacity=".5" /></svg>);
const IconLife = () => (<svg viewBox="0 0 24 24" {...I}><path d="M4 17a9 9 0 1 1 16 0" /><line x1="12" y1="15.5" x2="17" y2="10.5" /><circle cx="12" cy="15.5" r="1.2" /></svg>);
const IconAngle = () => (<svg viewBox="0 0 24 24" {...I}><path d="M3 17a10 10 0 0 1 18 0" /><line x1="12" y1="17" x2="5" y2="12" /><line x1="12" y1="17" x2="19" y2="12" /></svg>);
const IconColour = () => (<svg viewBox="0 0 24 24" {...I}><circle cx="9.5" cy="10" r="5" /><circle cx="14.5" cy="10" r="5" /><circle cx="12" cy="14.5" r="5" /></svg>);
const IconIp = () => (<svg viewBox="0 0 24 24" {...I}><path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z" /><path d="M12 9c1.6 2 2.6 3.3 2.6 4.6a2.6 2.6 0 0 1-5.2 0C9.4 12.3 10.4 11 12 9z" /></svg>);
const IconDepth = () => (<svg viewBox="0 0 24 24" {...I}><rect x="8" y="4" width="5" height="16" rx="1" /><line x1="17" y1="4" x2="17" y2="20" /><line x1="15" y1="4" x2="19" y2="4" /><line x1="15" y1="20" x2="19" y2="20" /></svg>);
const IconAccess = () => (<svg viewBox="0 0 24 24" {...I}><rect x="4" y="5" width="10" height="14" rx="1" /><path d="M17 12h4M18 9l3 3-3 3" /></svg>);
const IconFrame = () => (<svg viewBox="0 0 24 24" {...I}><path d="M12 3l7 4v10l-7 4-7-4V7z" /><path d="M12 8l3 1.7v4.6L12 16l-3-1.7V9.7z" /></svg>);
const IconChip = () => (<svg viewBox="0 0 24 24" {...I}><rect x="8" y="8" width="8" height="8" rx="1" />{[10, 12, 14].map((p) => (<g key={p}><line x1={p} y1="8" x2={p} y2="5" /><line x1={p} y1="16" x2={p} y2="19" /><line x1="8" y1={p} x2="5" y2={p} /><line x1="16" y1={p} x2="19" y2={p} /></g>))}</svg>);
const IconCloud = () => (<svg viewBox="0 0 24 24" {...I}><path d="M7 18a4 4 0 0 1 .5-8 5.5 5.5 0 0 1 10.5 1.5A3.5 3.5 0 0 1 18 18z" /></svg>);
const IconSeam = () => (<svg viewBox="0 0 24 24" {...I}><rect x="3" y="7" width="8" height="10" /><rect x="13" y="7" width="8" height="10" /><line x1="12" y1="4" x2="12" y2="20" strokeDasharray="2 2" opacity=".55" /></svg>);
const IconFormats = () => (<svg viewBox="0 0 24 24" {...I}><path d="M4 8c4 3 12 3 16 0v8c-4 3-12 3-16 0z" /></svg>);

type Spec = { qual?: string; value: string; unit?: string; label: string; blurb: string; Icon: () => React.JSX.Element };

const LEAD: Spec[] = [
  { qual: "as fine as", value: "P1.25", label: "Pixel pitch", blurb: "Fine-pitch COB for the closest viewing distances", Icon: IconPitch },
  { qual: "up to", value: "6500", unit: "nits", label: "Brightness", blurb: "Readable in direct sun, on the brightest day of the year", Icon: IconNits },
  { qual: "up to", value: "7,680", unit: "Hz", label: "Refresh rate", blurb: "Ultra-smooth and flicker-free on camera", Icon: IconRefresh },
];

const REST: Spec[] = [
  { qual: "up to", value: "100,000", unit: "hrs", label: "Rated lifespan", blurb: "Built for years of continuous operation", Icon: IconLife },
  { qual: "up to", value: "160", unit: "°", label: "Viewing angle", blurb: "Legible across the full optical field", Icon: IconAngle },
  { value: "16.7", unit: "M", label: "Colour depth", blurb: "True-to-life reproduction", Icon: IconColour },
  { value: "IP65", label: "Ingress rating", blurb: "Sealed against rain and dust", Icon: IconIp },
  { qual: "from", value: "48", unit: "mm", label: "Cabinet depth", blurb: "Ultra-thin profile", Icon: IconDepth },
];

const FINE: Spec[] = [
  { value: "Front", label: "Service access", blurb: "Tool-free, magnetic modules", Icon: IconAccess },
  { value: "Aircraft-grade", label: "Aluminium cabinet", blurb: "Die-cast precision frame", Icon: IconFrame },
  { value: "NovaStar", label: "Processing", blurb: "Professional-grade control", Icon: IconChip },
  { value: "Cloud", label: "Managed", blurb: "Run the estate remotely", Icon: IconCloud },
  { value: "Zero", unit: "seam", label: "Continuous surface", blurb: "No visible borders", Icon: IconSeam },
  { value: "Any", unit: "shape", label: "Formats", blurb: "Flat, curved and bespoke", Icon: IconFormats },
];

export default function SpecLight() {
  const root = useRef<HTMLElement>(null);

  // Staggered reveal. Default state is VISIBLE; the hidden state is applied by
  // JS only, so a no-JS or crawler render is never blank.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const items = Array.from(el.querySelectorAll<HTMLElement>("[data-rise]"));
    items.forEach((n, i) => { n.style.transitionDelay = `${(i % 8) * 70}ms`; });
    el.classList.add("is-armed");

    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }),
      { threshold: 0.12, rootMargin: "0px 0px -5% 0px" }
    );
    items.forEach((n) => {
      if (n.getBoundingClientRect().top < window.innerHeight * 0.92) n.classList.add("is-in");
      else io.observe(n);
    });
    const t = window.setTimeout(() => items.forEach((n) => n.classList.add("is-in")), 4000);
    return () => { io.disconnect(); window.clearTimeout(t); };
  }, []);

  return (
    <section className="sl" ref={root}>
      <ParallaxHeader
        kicker="Technical specification"
        title="Engineered"
        titleAccent="to be seen"
        intro="Maximum specifications across the VANCOTT range. No single cabinet reaches every maximum at once, figures vary by product and configuration."
      />

      {/* LEAD — asymmetric: first spec oversized, the other two offset lower */}
      <div className="sl-lead">
        {LEAD.map((s, i) => (
          <article className={`sl-l sl-l--${i}`} key={s.label} data-rise>
            <span className="sl-idx">{String(i + 1).padStart(2, "0")}</span>
            <span className="sl-ico"><s.Icon /></span>
            {s.qual && <span className="sl-qual">{s.qual}</span>}
            <p className="sl-l__fig">
              <span className="sl-l__num">{s.value}</span>
              {s.unit && <span className="sl-l__unit">{s.unit}</span>}
            </p>
            <h3 className="sl-l__lab">{s.label}</h3>
            <p className="sl-blurb">{s.blurb}</p>
          </article>
        ))}
      </div>

      <BoldStats />

      {/* remaining medium specs keep the existing row layout */}
      <div className="sl-rows">
        {REST.filter((r) => ["Cabinet depth"].includes(r.label)).map((s2, i) => (
          <article className="sl-row" key={s2.label} data-rise>
            <span className="sl-row__idx">{String(i + 7).padStart(2, "0")}</span>
            <span className="sl-ico sl-ico--sm"><s2.Icon /></span>
            <h3 className="sl-row__lab">{s2.label}</h3>
            <p className="sl-row__blurb">{s2.blurb}</p>
            <p className="sl-row__fig">
              {s2.qual && <span className="sl-row__qual">{s2.qual} </span>}
              <span className="sl-row__num">{s2.value}</span>
              {s2.unit && <span className="sl-row__unit">{s2.unit}</span>}
            </p>
          </article>
        ))}
      </div>

      <div className="sl-fine">
        {FINE.map((s) => (
          <article className="sl-f" key={s.label} data-rise>
            <span className="sl-ico sl-ico--sm"><s.Icon /></span>
            <p className="sl-f__val">
              {s.value}{s.unit && <span className="sl-f__unit"> {s.unit}</span>}
            </p>
            <h3 className="sl-f__lab">{s.label}</h3>
            <p className="sl-f__blurb">{s.blurb}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
