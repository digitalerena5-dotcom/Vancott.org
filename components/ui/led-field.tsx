// LED FIELD — the brand's native motif: an idle SMD wall.
//
// A dot matrix with a scatter of individually LIT pixels that breathe at
// different rates, exactly like a wall running at low brightness. Positions are
// deterministic (seeded), so the server and client render identically and there
// is no hydration mismatch.
//
// Decorative only (aria-hidden). Animation is opacity on a handful of small
// elements, so it stays cheap; it collapses entirely under reduced motion.

/** deterministic PRNG so SSR and client agree */
function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

export default function LedField({
  count = 26,
  seed = 7,
  className = "",
  variant = "hero",
}: {
  count?: number;
  seed?: number;
  className?: string;
  variant?: "hero" | "cell";
}) {
  // RETIRED (client direction: one dot matrix for the whole site, see .fx-dots
  // in globals.css). This drew a grid per section plus a scatter of lit
  // pixels on top of it. With a single fixed site-wide grid those pixels would
  // sit off the grid and slide against it on scroll, and each field also kept
  // dozens of animations running forever. It now renders nothing; every call
  // site is left in place, so restoring the effect is a one-line change here.
  const RETIRED: boolean = true;
  if (RETIRED) return null;

  const rand = seeded(seed);
  // snap to the 9px matrix so lit pixels sit ON the grid, not between it
  const pixels = Array.from({ length: count }, () => {
    const x = Math.round(rand() * 100);
    const y = Math.round(rand() * 100);
    const delay = (rand() * 6).toFixed(2);
    const dur = (2.6 + rand() * 3.4).toFixed(2);
    const bright = rand() > 0.78;
    return { x, y, delay, dur, bright };
  });

  return (
    <div className={`ledf ledf--${variant} ${className}`} aria-hidden>
      <div className="ledf__matrix led-dots" />
      <div className="ledf__lit">
        {pixels.map((p, i) => (
          <span
            key={i}
            className={`ledf__px${p.bright ? " ledf__px--hot" : ""}`}
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              animationDelay: `${p.delay}s`,
              animationDuration: `${p.dur}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
