// SIGNAL FLOW — sankey of the real processing chain.
//
// FOUR columns, because the wall is genuinely LAST: sources feed the
// scaling/processing/sending stage, that stage feeds configurative bit mapping
// and the redundant path, and both of those converge on the LED wall — which
// is lit, since it is the only thing in the diagram that emits.
//
// Server component, zero JS. Node heights are proportional to throughput and
// ribbon widths are derived from the link weights, so the geometry is honest.
// Weights describe a signal path, not business metrics — no invented stats.

type N = { id: string; label: string; weight: number };
type L = { from: string; to: string; weight: number };

const C0: N[] = [
  { id: "live", label: "Live camera", weight: 3 },
  { id: "media", label: "Media player", weight: 4 },
  { id: "pc", label: "PC / laptop", weight: 3 },
];
const C1: N[] = [
  { id: "scale", label: "Scaling", weight: 4 },
  { id: "proc", label: "Processing", weight: 4 },
  { id: "send", label: "Sending card", weight: 3 },
];
const C2: N[] = [
  { id: "bitmap", label: "Configurative bit mapping", weight: 6 },
  { id: "redun", label: "Redundant path", weight: 5 },
];
const C3: N[] = [{ id: "wall", label: "LED wall", weight: 11 }];

const LINKS: L[] = [
  { from: "live", to: "scale", weight: 2 }, { from: "live", to: "proc", weight: 1 },
  { from: "media", to: "scale", weight: 2 }, { from: "media", to: "proc", weight: 2 },
  { from: "pc", to: "proc", weight: 1 }, { from: "pc", to: "send", weight: 2 },
  { from: "scale", to: "bitmap", weight: 3 }, { from: "scale", to: "redun", weight: 1 },
  { from: "proc", to: "bitmap", weight: 2 }, { from: "proc", to: "redun", weight: 2 },
  { from: "send", to: "bitmap", weight: 1 }, { from: "send", to: "redun", weight: 2 },
  // both converge on the wall
  { from: "bitmap", to: "wall", weight: 6 },
  { from: "redun", to: "wall", weight: 5 },
];

// Each node owns a colour, and every ribbon is a gradient from its SOURCE
// node's colour to its TARGET's — so the hue flows along the chain and the
// boxes agree with the paths leaving them. The palette walks left to right
// into the aquamarine→violet spectrum the wall emits.
const HUE: Record<string, string> = {
  live:   "#7FFFD4",   // aquamarine
  media:  "#40E0D0",   // turquoise
  pc:     "#6FE3FF",   // cyan
  scale:  "#2EC4B6",   // teal
  proc:   "#21A0C8",   // sea
  send:   "#2f8fc7",   // deep sea
  bitmap: "#2447D6",   // royal
  redun:  "#5B53D8",   // indigo
  wall:   "#7B4FE0",   // violet
};

const W = 1200, H = 480, NW = 24, PAD = 16;
const WALL_W = Math.round(NW * 0.7);   // the wall strip, 30% narrower

function col(nodes: N[], x: number) {
  const total = nodes.reduce((a, n) => a + n.weight, 0);
  const avail = H - PAD * (nodes.length - 1);
  let y = 0;
  return nodes.map((n) => {
    const h = (n.weight / total) * avail;
    const box = { ...n, x, y, h };
    y += h + PAD;
    return box;
  });
}

export default function SignalFlow({ className = "" }: { className?: string }) {
  // source nodes are SQUARES — side equals their weight-proportional height —
  // so the first column reads as physical inputs rather than thin bars.
  const a0 = col(C0, 0);
  const srcMax = Math.max(...a0.map((n) => n.h));
  const a = a0.map((n) => ({ ...n, sq: n.h }));
  const step = (W - srcMax - NW) / 3;
  const b = col(C1, srcMax + step), c = col(C2, srcMax + step * 2), d = col(C3, W - NW);
  const all = [...a, ...b, ...c, ...d];
  const by = Object.fromEntries(all.map((n) => [n.id, n]));

  const oOff: Record<string, number> = {}, iOff: Record<string, number> = {};
  const ribbons = LINKS.map((l, i) => {
    const s = by[l.from], t = by[l.to];
    const sTot = LINKS.filter((x) => x.from === l.from).reduce((n, x) => n + x.weight, 0);
    const tTot = LINKS.filter((x) => x.to === l.to).reduce((n, x) => n + x.weight, 0);
    const sh = (l.weight / sTot) * s.h, th = (l.weight / tTot) * t.h;
    const sy = s.y + (oOff[l.from] ?? 0), ty = t.y + (iOff[l.to] ?? 0);
    oOff[l.from] = (oOff[l.from] ?? 0) + sh;
    iOff[l.to] = (iOff[l.to] ?? 0) + th;
    const x1 = s.x + ((s as { sq?: number }).sq ?? NW), x2 = t.x + (l.to === "wall" ? NW - WALL_W : 0), cx = (x1 + x2) / 2;
    const final = l.to === "wall";
    return (
      <path key={i}
        d={`M${x1} ${sy} C${cx} ${sy}, ${cx} ${ty}, ${x2} ${ty}
            L${x2} ${ty + th} C${cx} ${ty + th}, ${cx} ${sy + sh}, ${x1} ${sy + sh} Z`}
        fill={`url(#sf-l${i})`}
        className={`sf__ribbon${final ? " sf__ribbon--final" : ""}`} />
    );
  });

  return (
    <div className={`sf ${className}`}>
      <svg viewBox={`0 0 ${W} ${H}`} className="sf__svg" role="img"
        aria-label="Signal path: live camera, media player and PC sources feed scaling, processing and sending-card stages; those feed configurative bit mapping and a redundant path, and both converge on the LED wall.">
        <defs>
          {/* one gradient per link: source hue -> target hue */}
          {LINKS.map((l, i) => (
            <linearGradient key={i} id={`sf-l${i}`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor={HUE[l.from]} stopOpacity=".72" />
              <stop offset="1" stopColor={HUE[l.to]} stopOpacity={l.to === "wall" ? ".9" : ".8"} />
            </linearGradient>
          ))}
          <linearGradient id="sf-wall" x1="0" y1="0" x2="0" y2="1">
            <stop className="sf__s0" offset="0" stopColor="#7FFFD4" />
            <stop className="sf__s1" offset="34%" stopColor="#2EC4B6" />
            <stop className="sf__s2" offset="68%" stopColor="#2447D6" />
            <stop className="sf__s3" offset="1" stopColor="#7B4FE0" />
          </linearGradient>
          <filter id="sf-glow" x="-160%" y="-60%" width="420%" height="220%">
            <feGaussianBlur stdDeviation="14" result="g" />
            <feMerge><feMergeNode in="g" /><feMergeNode in="g" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>

        <g>{ribbons}</g>

        {/* squares (sources) — module grid inside, not a flat block */}
        {a.map((n) => {
          const cells = 4, g = n.sq / cells;
          return (
            <g key={n.id}>
              <rect x={n.x} y={n.y} width={n.sq} height={n.sq} rx="3" fill={HUE[n.id]} />
              <g stroke="#07142e" strokeOpacity=".22" strokeWidth="1">
                {Array.from({ length: cells - 1 }, (_, i) => (
                  <line key={`v${i}`} x1={n.x + g * (i + 1)} y1={n.y} x2={n.x + g * (i + 1)} y2={n.y + n.sq} />
                ))}
                {Array.from({ length: cells - 1 }, (_, i) => (
                  <line key={`h${i}`} x1={n.x} y1={n.y + g * (i + 1)} x2={n.x + n.sq} y2={n.y + g * (i + 1)} />
                ))}
              </g>
              {/* emitter dots, one per module */}
              <g fill="#07142e" fillOpacity=".28">
                {Array.from({ length: cells }, (_, r) =>
                  Array.from({ length: cells }, (_, cIdx) => (
                    <circle key={`d${r}${cIdx}`} cx={n.x + g * cIdx + g / 2} cy={n.y + g * r + g / 2} r={g * 0.09} />
                  ))
                )}
              </g>
              <rect x={n.x + n.sq - 3} y={n.y} width="3" height={n.sq} fill="#fff" fillOpacity=".45" />
            </g>
          );
        })}

        {/* stage + mapping strips — seams and a lit edge */}
        {[...b, ...c].map((n) => {
          const seams = Math.max(2, Math.round(n.h / 26));
          return (
            <g key={n.id}>
              <rect x={n.x} y={n.y} width={NW} height={n.h} rx="3" fill={HUE[n.id]} />
              <g stroke="#07142e" strokeOpacity=".26" strokeWidth="1">
                {Array.from({ length: seams - 1 }, (_, i) => (
                  <line key={i} x1={n.x} y1={n.y + (n.h / seams) * (i + 1)} x2={n.x + NW} y2={n.y + (n.h / seams) * (i + 1)} />
                ))}
                <line x1={n.x + NW / 2} y1={n.y} x2={n.x + NW / 2} y2={n.y + n.h} strokeOpacity=".16" />
              </g>
              <rect x={n.x} y={n.y} width="2.5" height={n.h} fill="#fff" fillOpacity=".4" />
              <rect x={n.x + NW - 2.5} y={n.y} width="2.5" height={n.h} fill="#07142e" fillOpacity=".22" />
            </g>
          );
        })}
        {/* the wall emits — narrower strip, live gradient, rapid pulse */}
        {d.map((n) => (
          <g key={n.id} className="sf__wall">
            <rect className="sf__wallglow" x={n.x + (NW - WALL_W)} y={n.y}
              width={WALL_W} height={n.h} rx="2.5" fill="url(#sf-wall)" filter="url(#sf-glow)" />
            <rect x={n.x + (NW - WALL_W)} y={n.y} width={WALL_W} height={n.h} rx="2.5" fill="url(#sf-wall)" />
            <g stroke="#07142e" strokeOpacity=".2" strokeWidth="1">
              {Array.from({ length: Math.round(n.h / 22) - 1 }, (_, i) => (
                <line key={i} x1={n.x + (NW - WALL_W)} y1={n.y + (n.h / Math.round(n.h / 22)) * (i + 1)}
                  x2={n.x + NW} y2={n.y + (n.h / Math.round(n.h / 22)) * (i + 1)} />
              ))}
            </g>
          </g>
        ))}
      </svg>

      <div className="sf__labels">
        {[a, b, c, d].map((cl, ci) => (
          <ul key={ci} className={`sf__col sf__col--${ci}`}>
            {cl.map((n) => (
              <li key={n.id} style={{ top: `${((n.y + n.h / 2) / H) * 100}%` }}>{n.label}</li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
