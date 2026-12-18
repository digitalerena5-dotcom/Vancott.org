// PIXEL BARS — reference #5. A grid where cells become rounded squares whose
// size follows a value, with 4-point sparkles filling the negative space.
//
// Used here for what the reference implies: a chart made of pixels. Each column
// is a value, drawn as a stack of LED cells rather than a solid bar — which is
// how an LED wall would actually render a bar chart.
//
// Server component, zero JS. Deterministic, so no hydration mismatch.

export type PixelBar = { label: string; value: number };

export default function PixelBars({
  bars,
  rows = 10,
  cell = 34,
  className = "",
  caption,
}: {
  bars: PixelBar[];
  rows?: number;
  cell?: number;
  className?: string;
  caption?: string;
}) {
  const cols = bars.length;
  const max = Math.max(...bars.map((b) => b.value));
  const W = cols * cell, H = rows * cell;
  const pad = cell * 0.14;
  const r = cell * 0.3;

  const sparkle = (cx: number, cy: number, s: number, key: string) => (
    <path
      key={key}
      d={`M${cx} ${cy - s} Q${cx + s * 0.2} ${cy - s * 0.2} ${cx + s} ${cy}
          Q${cx + s * 0.2} ${cy + s * 0.2} ${cx} ${cy + s}
          Q${cx - s * 0.2} ${cy + s * 0.2} ${cx - s} ${cy}
          Q${cx - s * 0.2} ${cy - s * 0.2} ${cx} ${cy - s} Z`}
      fill="currentColor"
      opacity={0.5}
    />
  );

  const cells: React.JSX.Element[] = [];
  bars.forEach((b, c) => {
    const filled = Math.round((b.value / max) * rows);
    for (let rIdx = 0; rIdx < rows; rIdx++) {
      const fromBottom = rows - 1 - rIdx;
      const on = fromBottom < filled;
      const x = c * cell + pad, y = rIdx * cell + pad;
      const size = cell - pad * 2;
      if (on) {
        // brightness ramps toward the top of the stack
        const t = filled <= 1 ? 1 : fromBottom / (filled - 1);
        cells.push(
          <rect key={`c${c}-${rIdx}`} x={x} y={y} width={size} height={size} rx={r}
            fill="currentColor" opacity={0.35 + 0.65 * t} />
        );
      } else {
        cells.push(sparkle(c * cell + cell / 2, rIdx * cell + cell / 2, cell * 0.16, `s${c}-${rIdx}`));
      }
    }
  });

  return (
    <figure className={`pb ${className}`}>
      <svg viewBox={`0 0 ${W} ${H}`} className="pb__svg" role="img"
        aria-label={caption ?? bars.map((b) => `${b.label}: ${b.value}`).join(", ")}>
        {/* faint grid, as in the reference */}
        <g stroke="currentColor" strokeWidth="0.6" opacity=".12">
          {Array.from({ length: cols + 1 }, (_, i) => <line key={`v${i}`} x1={i * cell} y1="0" x2={i * cell} y2={H} />)}
          {Array.from({ length: rows + 1 }, (_, i) => <line key={`h${i}`} x1="0" y1={i * cell} x2={W} y2={i * cell} />)}
        </g>
        {cells}
      </svg>
      <figcaption className="pb__labels">
        {bars.map((b) => <span key={b.label}>{b.label}</span>)}
      </figcaption>
    </figure>
  );
}
