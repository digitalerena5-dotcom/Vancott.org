// RATIO DIAL — reference #1, executed as described.
//
// CONSTRUCTION (three layers, bottom to top):
//   1. a normal pie chart, two segments, sharp
//   2. a SLIGHTLY LARGER frosted-glass disc sitting exactly over it — real
//      frosting via backdrop-filter, so it genuinely blurs the pie beneath
//   3. that frosted disc is MASKED with a conic gradient whose transparent
//      wedges sit exactly on the pie's segment boundaries — so the frosting is
//      "erased" along those cuts and the sharp pie reveals through the slots
//
// The mask angles are derived from the same percentages that draw the pie, so
// the cutouts always land on the real boundaries rather than being eyeballed.

export default function RatioDial({
  primary, secondary, className = "",
}: {
  primary: { pct: number; label: string; sub?: string };
  secondary: { pct: number; label: string; sub?: string };
  className?: string;
}) {
  const total = primary.pct + secondary.pct;
  const pDeg = (primary.pct / total) * 360;

  // conic-gradient starts at 12 o'clock, matching the pie below.
  // SLOT = angular width of the erased cut, in degrees.
  const SLOT = 7.5;
  const cuts = [0, pDeg];
  const stops: string[] = [];
  let cursor = 0;
  for (const cut of cuts) {
    const from = (cut - SLOT / 2 + 360) % 360;
    const to = (cut + SLOT / 2) % 360;
    if (from > cursor) stops.push(`#000 ${cursor}deg ${from}deg`);
    stops.push(`transparent ${from}deg ${to}deg`);
    cursor = to;
  }
  stops.push(`#000 ${cursor}deg 360deg`);
  const slots = `conic-gradient(from 0deg, ${stops.join(", ")})`;
  // ring: hollow centre so the lit core reads through, as in the reference
  const ring = "radial-gradient(circle at 50% 50%, transparent 45%, #000 46%)";
  const mask = `${slots}, ${ring}`;

  return (
    <div className={`rd ${className}`}>
      <div className="rd__stack">
        {/* 1 — the pie, sharp, underneath everything */}
        <svg viewBox="0 0 400 400" className="rd__pie" role="img"
          aria-label={`${primary.pct}% ${primary.label}, ${secondary.pct}% ${secondary.label}`}>
          <defs>
            <linearGradient id="rd-a" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#7fb0ff" /><stop offset="55%" stopColor="#2f62ff" /><stop offset="1" stopColor="#1230a8" />
            </linearGradient>
            <linearGradient id="rd-b" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#2a3f6b" /><stop offset="1" stopColor="#101a33" />
            </linearGradient>
            <radialGradient id="rd-core" cx="50%" cy="46%" r="54%">
              <stop offset="0" stopColor="#9cc4ff" stopOpacity=".95" />
              <stop offset="60%" stopColor="#2f62ff" stopOpacity=".5" />
              <stop offset="100%" stopColor="#1e4dff" stopOpacity="0" />
            </radialGradient>
          </defs>
          <path d={wedge(200, 200, 168, 0, pDeg)} fill="url(#rd-a)" />
          <path d={wedge(200, 200, 168, pDeg, 360)} fill="url(#rd-b)" />
        </svg>

        {/* 2 + 3 — larger frosted disc, erased along the segment boundaries.
             The cuts are where the sharp pie beneath reveals through. */}
        <div
          className="rd__frost"
          style={{
            WebkitMaskImage: mask,
            maskImage: mask,
            WebkitMaskComposite: "source-in",
            maskComposite: "intersect",
          }}
          aria-hidden
        />

        {/* 4 — the lit core sits ABOVE the frost so it stays sharp and emits,
             rather than being veiled by it */}
        <div className="rd__core" aria-hidden />
      </div>

      <div className="rd__legend">
        <div className="rd__item">
          <p className="rd__pct">{primary.pct}<span>%</span></p>
          <p className="rd__lab">{primary.label}</p>
          {primary.sub && <p className="rd__sub">{primary.sub}</p>}
        </div>
        <div className="rd__item rd__item--muted">
          <p className="rd__pct">{secondary.pct}<span>%</span></p>
          <p className="rd__lab">{secondary.label}</p>
          {secondary.sub && <p className="rd__sub">{secondary.sub}</p>}
        </div>
      </div>
    </div>
  );
}

/** full pie wedge from `from`° to `to`°, measured clockwise from 12 o'clock */
function wedge(cx: number, cy: number, r: number, from: number, to: number) {
  const a0 = (from - 90) * (Math.PI / 180);
  const a1 = (to - 90) * (Math.PI / 180);
  const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
  const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
  const large = to - from > 180 ? 1 : 0;
  return `M${cx} ${cy} L${x0} ${y0} A${r} ${r} 0 ${large} 1 ${x1} ${y1} Z`;
}
