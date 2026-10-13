// SECTOR ICONOGRAPHY, flat 2D geometry with an extruded 3D shadow.
//
// Replaces the generic lucide line-glyphs. Each icon is drawn twice: a darker
// "depth" copy offset down-right (the extrusion you read as 3D), then the face
// on top in the VANCOTT blue ramp, with a light top edge. It is the same visual
// logic as the pixel package in the hero, a flat shape given physical depth by
// a hard offset rather than a rendered 3D model.
//
// Pure inline SVG: no JS, no runtime cost, scales crisply, and inherits the
// section's server-component status (zero client bytes).

export type SectorIconName =
  | "bank"
  | "retail"
  | "mall"
  | "port"
  | "oil"
  | "broadcast"
  | "factory";

// Shape geometry only, the extrude/face/edge treatment is applied once, below,
// so every icon stays visually consistent.
const SHAPES: Record<SectorIconName, React.ReactNode> = {
  // columned facade, banking
  bank: (
    <>
      <path d="M24 8 L40 17 L8 17 Z" />
      <rect x="11" y="20" width="4.5" height="14" rx="1" />
      <rect x="19" y="20" width="4.5" height="14" rx="1" />
      <rect x="27" y="20" width="4.5" height="14" rx="1" />
      <rect x="8" y="36" width="32" height="4" rx="1.2" />
    </>
  ),
  // shopping bag
  retail: (
    <>
      <path d="M12 16 H36 L38 40 H10 Z" />
      <path d="M18 16 V13 a6 6 0 0 1 12 0 v3" fill="none" strokeWidth="3" strokeLinecap="round" />
    </>
  ),
  // three towers, malls
  mall: (
    <>
      <rect x="8" y="22" width="9" height="18" rx="1.2" />
      <rect x="19.5" y="12" width="9" height="28" rx="1.2" />
      <rect x="31" y="26" width="9" height="14" rx="1.2" />
    </>
  ),
  // stacked shipping containers, ports & logistics
  port: (
    <>
      <rect x="9" y="26" width="14" height="7" rx="1" />
      <rect x="25" y="26" width="14" height="7" rx="1" />
      <rect x="17" y="17" width="14" height="7" rx="1" />
      <rect x="8" y="35" width="32" height="5" rx="1.2" />
    </>
  ),
  // derrick + drop, oil & gas
  oil: (
    <>
      <path d="M24 10 L34 36 H14 Z" />
      <rect x="8" y="38" width="32" height="4" rx="1.2" />
    </>
  ),
  // broadcast screen with play mark
  broadcast: (
    <>
      <rect x="7" y="12" width="34" height="22" rx="3" />
      <path d="M21 19 L29 23 L21 27 Z" fill="#03030A" opacity="0.55" />
      <rect x="19" y="37" width="10" height="3" rx="1.2" />
    </>
  ),
  // sawtooth roof plant, manufacturing
  factory: (
    <>
      <path d="M8 24 L16 18 V24 L24 18 V24 L32 18 V24 L40 18 V40 H8 Z" />
      <rect x="13" y="29" width="5" height="5" rx="0.8" fill="#03030A" opacity="0.45" />
      <rect x="22" y="29" width="5" height="5" rx="0.8" fill="#03030A" opacity="0.45" />
      <rect x="31" y="29" width="5" height="5" rx="0.8" fill="#03030A" opacity="0.45" />
    </>
  ),
};

export function SectorIcon({
  name,
  size = 40,
  className = "",
}: {
  name: SectorIconName;
  size?: number;
  className?: string;
}) {
  const uid = `si-${name}`;
  const shape = SHAPES[name];
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      className={className}
      aria-hidden
      focusable="false"
    >
      <defs>
        {/* face: light ice-blue top → brand blue bottom, so the form reads lit
            from above without any 3D rendering */}
        <linearGradient id={`${uid}-face`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#CFE6F7" />
          <stop offset="42%" stopColor="#7FB6E8" />
          <stop offset="100%" stopColor="#2769B3" />
        </linearGradient>
        {/* the extruded side, deep navy, never pure black, so it sits in the
            palette rather than punching a hole in the card */}
        <linearGradient id={`${uid}-depth`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1E4DFF" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#0B2A49" stopOpacity="0.95" />
        </linearGradient>
        <filter id={`${uid}-glow`} x="-40%" y="-40%" width="180%" height="180%">
          <feDropShadow dx="0" dy="2" stdDeviation="2.6" floodColor="#1E4DFF" floodOpacity="0.5" />
        </filter>
      </defs>

      {/* 1. EXTRUSION: the same geometry, pushed down-right. This single offset
          copy is what makes a flat icon read as a solid object. */}
      <g transform="translate(2.2, 3)" fill={`url(#${uid}-depth)`} stroke={`url(#${uid}-depth)`}>
        {shape}
      </g>

      {/* 2. FACE */}
      <g fill={`url(#${uid}-face)`} stroke={`url(#${uid}-face)`} filter={`url(#${uid}-glow)`}>
        {shape}
      </g>

      {/* 3. TOP HIGHLIGHT: a hairline of near-white along the lit edge, which
          is what sells the material as glass/plastic rather than paper */}
      <g
        fill="none"
        stroke="#EAF4FF"
        strokeOpacity="0.55"
        strokeWidth="0.9"
        strokeLinejoin="round"
        style={{ mixBlendMode: "screen" }}
      >
        {shape}
      </g>
    </svg>
  );
}

export default SectorIcon;
