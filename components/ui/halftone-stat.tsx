// HALFTONE STAT — a figure rendered as a dot-matrix disc with density falloff.
//
// SQUARES, not circles: an SMD emitter is a square package, so a square cell is
// what the product actually looks like. The grid is deliberately fine, because
// the figure it illustrates (P 0.9) is a very fine pitch — a coarse grid would
// contradict the number.
//
// PERFORMANCE: a fine grid means thousands of cells, so this does NOT emit one
// element per cell. Every square is appended to a SINGLE <path> and stroked
// once — one DOM node, one paint, instead of ~6,000 nodes. Stroke-only (no
// fill) keeps overdraw down too.
//
// Server component, zero JS, deterministic — no hydration mismatch.

export default function HalftoneStat({
  value,
  unit,
  label,
  sub,
  fill = 0.7,
  size = 440,
  cell = 6,
  className = "",
}: {
  value: string;
  unit?: string;
  label: string;
  sub?: string;
  /** 0..1 — proportion of the disc that stays dense */
  fill?: number;
  size?: number;
  /** grid pitch in user units. Smaller = finer matrix. */
  cell?: number;
  className?: string;
}) {
  const R = size / 2;
  const n = Math.ceil(size / cell);

  // deterministic PRNG so the dispersal is stable between server and client
  let s = 20260823;
  const rnd = () => ((s = (s * 1664525 + 1013904223) % 4294967296) / 4294967296);

  // ONE path for the whole field
  let d = "";
  let count = 0;
  for (let gy = 0; gy < n; gy++) {
    for (let gx = 0; gx < n; gx++) {
      const x = gx * cell, y = gy * cell;
      const dx = x + cell / 2 - R, dy = y + cell / 2 - R;
      const dist = Math.sqrt(dx * dx + dy * dy) / R;
      if (dist > 1.16) continue;

      const a = dist <= fill ? 1 : Math.max(0, 1 - (dist - fill) / Math.max(0.08, 1.16 - fill));
      if (a < 1 && rnd() > a * a) continue;      // disperse toward the rim

      // square shrinks slightly as the field thins, so falloff reads
      const sq = cell * (0.5 + 0.34 * a);
      const ox = x + (cell - sq) / 2, oy = y + (cell - sq) / 2;
      d += `M${ox.toFixed(1)} ${oy.toFixed(1)}h${sq.toFixed(1)}v${sq.toFixed(1)}h-${sq.toFixed(1)}z`;
      count++;
    }
  }

  return (
    <figure className={`hs ${className}`}>
      <div className="hs__art">
        <svg viewBox={`0 0 ${size} ${size}`} className="hs__svg" aria-hidden>
          {/* single stroked path — `count` cells, one node */}
          <path d={d} fill="none" stroke="currentColor" strokeWidth="0.9" vectorEffect="non-scaling-stroke" />
        </svg>
      </div>
      <figcaption className="hs__cap">
        <p className="hs__fig">
          <span className="hs__val">{value}</span>
          {unit && <span className="hs__unit">{unit}</span>}
        </p>
        <p className="hs__label">{label}</p>
        {sub && <p className="hs__sub">{sub}</p>}
      </figcaption>
    </figure>
  );
}
