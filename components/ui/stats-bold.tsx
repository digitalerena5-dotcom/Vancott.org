"use client";

// BOLD STATS — adapted from the stats-bold pattern for the medium-tier specs.
//
// DELIBERATE DEVIATIONS from the source component:
//  1. shadcn tokens (bg-background, text-muted-foreground, border-border) do
//     not exist in this Tailwind config, so they are mapped to VANCOTT values.
//  2. The supporting image is a self-hosted SVG LED panel rather than an
//     Unsplash photograph — brand rules bar stock/fake product imagery.
//  3. Figures carry "up to" / "from" qualifiers because these are maxima
//     across the range, and smaller is better for pitch and depth.

type Stat = { qual?: string; value: string; unit?: string; label: string; blurb?: string };

const HERO: Stat = {
  qual: "up to",
  value: "100,000",
  unit: "hrs",
  label: "Rated lifespan",
  blurb: "Built for years of continuous operation, on walls that never switch off.",
};

const TRIO: Stat[] = [
  { qual: "up to", value: "160", unit: "°", label: "Viewing angle" },
  { value: "16.7", unit: "M", label: "Colour depth" },
  { value: "IP65", label: "Ingress rating" },
];

function PanelArt() {
  return (
    <svg viewBox="0 0 420 240" className="bs__art" role="img"
      aria-label="VANCOTT LED cabinet, front and side profile with pixel matrix">
      <defs>
        <linearGradient id="bs-face" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#13223f" />
          <stop offset="1" stopColor="#060e22" />
        </linearGradient>
        <radialGradient id="bs-px" cx="48%" cy="42%" r="60%">
          <stop offset="0" stopColor="#eaf1ff" />
          <stop offset=".4" stopColor="#6f9dff" />
          <stop offset="1" stopColor="#183a8f" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="420" height="240" rx="10" fill="#081226" />
      <path d="M64 52 L318 74 L318 196 L64 174 Z" fill="url(#bs-face)" stroke="#33456a" strokeWidth="1" />
      <path d="M318 74 L348 60 L348 182 L318 196" fill="#0c1830" stroke="#33456a" strokeWidth="1" />
      <path d="M64 52 L94 38 L348 60" fill="#101d3a" stroke="#33456a" strokeWidth="1" />
      {Array.from({ length: 16 }, (_, c) =>
        Array.from({ length: 8 }, (_, r) => {
          const u = (c + 0.5) / 16, v = (r + 0.5) / 8;
          const tx = 64 + (318 - 64) * u, ty = 52 + (74 - 52) * u;
          const bx = 64 + (318 - 64) * u, by = 174 + (196 - 174) * u;
          return <circle key={`${c}${r}`} cx={tx} cy={ty + (by - ty) * v} r={1.7 - 0.4 * u} fill="url(#bs-px)" />;
        })
      )}
    </svg>
  );
}

export function BoldStats() {
  return (
    <section className="bs">
      <div className="bs__hero">
        <div className="bs__hero-copy">
          <p className="bs__fig">
            {HERO.qual && <span className="bs__qual">{HERO.qual}</span>}
            <span className="bs__num">{HERO.value}</span>
            {HERO.unit && <span className="bs__unit">{HERO.unit}</span>}
          </p>
          <div className="bs__hero-text">
            <h3 className="bs__label">{HERO.label}</h3>
            {HERO.blurb && <p className="bs__blurb">{HERO.blurb}</p>}
          </div>
        </div>
        <PanelArt />
      </div>

      <div className="bs__trio">
        {TRIO.map((s) => (
          <div className="bs__stat" key={s.label}>
            <p className="bs__stat-fig">
              {s.qual && <span className="bs__qual bs__qual--sm">{s.qual}</span>}
              <span className="bs__stat-num">{s.value}</span>
              {s.unit && <span className="bs__stat-unit">{s.unit}</span>}
            </p>
            <p className="bs__stat-lab">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default BoldStats;
