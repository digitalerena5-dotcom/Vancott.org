// WIREFRAME PLATES — one per specification, replacing the raster graphics in
// the old infographic. Drawn as stroke-only line art so anime.js can trace
// each path on entry (svg.createDrawable). Every drawable element carries
// `.wf`; decorative fills do not.
//
// Shared viewBox 160x112 so the plates sit on a common optical baseline.

const P = {
  fill: "none",
  stroke: "url(#wf-l)",
  strokeWidth: 1.05,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

const dots = (cols: number, rows: number, x0: number, y0: number, gap: number, r = 1.15) =>
  Array.from({ length: cols }, (_, c) =>
    Array.from({ length: rows }, (_, i) => (
      <circle key={`${c}-${i}`} className="wf" cx={x0 + c * gap} cy={y0 + i * gap} r={r} />
    ))
  );

/* 01 — pixel pitch: matrix under a magnifier, with the pitch dimensioned */
export const WfPitch = () => (
  <svg viewBox="0 0 160 112" {...P}>
    <rect className="wf" x="18" y="16" width="124" height="80" rx="2" opacity=".5" />
    <g opacity=".62">{dots(11, 7, 28, 26, 10.4, 1)}</g>
    <circle className="wf" cx="98" cy="62" r="27" />
    <line className="wf" x1="117" y1="81" x2="132" y2="96" strokeWidth="1.6" />
    <g>
      <circle className="wf" cx="88" cy="52" r="3.1" />
      <circle className="wf" cx="108" cy="52" r="3.1" />
      <circle className="wf" cx="88" cy="72" r="3.1" />
      <circle className="wf" cx="108" cy="72" r="3.1" />
    </g>
    <g opacity=".85">
      <line className="wf" x1="88" y1="43" x2="108" y2="43" />
      <line className="wf" x1="88" y1="40" x2="88" y2="46" />
      <line className="wf" x1="108" y1="40" x2="108" y2="46" />
    </g>
  </svg>
);

/* 02 — brightness: sun over a horizon, panel catching the light */
export const WfBright = () => (
  <svg viewBox="0 0 160 112" {...P}>
    <circle className="wf" cx="80" cy="46" r="15" />
    <circle className="wf" cx="80" cy="46" r="23" opacity=".3" />
    {Array.from({ length: 16 }, (_, i) => {
      const a = (i * 22.5 * Math.PI) / 180;
      const long = i % 2 === 0;
      return (
        <line
          key={i}
          className="wf"
          x1={80 + 27 * Math.cos(a)}
          y1={46 + 27 * Math.sin(a)}
          x2={80 + (long ? 38 : 33) * Math.cos(a)}
          y2={46 + (long ? 38 : 33) * Math.sin(a)}
          opacity={long ? 0.95 : 0.45}
        />
      );
    })}
    <path className="wf" d="M10 92 H150" opacity=".55" />
    <path className="wf" d="M28 92 L44 74 L60 92 Z" opacity=".4" />
    <path className="wf" d="M100 92 L118 70 L136 92 Z" opacity=".4" />
  </svg>
);

/* 03 — refresh rate: frequency climbing down the stack, scan line crossing */
export const WfRefresh = () => (
  <svg viewBox="0 0 160 112" {...P}>
    <path className="wf" d="M14 34c9-20 18-20 27 0s18 20 27 0 18-20 27 0 18 20 27 0" opacity=".32" />
    <path className="wf" d="M14 58c6-16 12-16 18 0s12 16 18 0 12-16 18 0 12 16 18 0 12-16 18 0 12 16 18 0" opacity=".6" />
    <path className="wf" d="M14 84c4.5-12 9-12 13.5 0s9 12 13.5 0 9-12 13.5 0 9 12 13.5 0 9-12 13.5 0 9 12 13.5 0 9-12 13.5 0 9 12 13.5 0" />
    <line className="wf" x1="122" y1="18" x2="122" y2="98" strokeDasharray="3 4" opacity=".7" />
    <circle className="wf" cx="122" cy="84" r="2.6" />
  </svg>
);

/* 04 — lifespan: instrument gauge, needle deep into the run */
export const WfLife = () => (
  <svg viewBox="0 0 160 112" {...P}>
    <path className="wf" d="M28 88a52 52 0 1 1 104 0" />
    <path className="wf" d="M42 88a38 38 0 1 1 76 0" opacity=".28" />
    {Array.from({ length: 15 }, (_, i) => {
      const a = Math.PI + (i / 14) * Math.PI;
      const maj = i % 7 === 0;
      return (
        <line
          key={i}
          className="wf"
          x1={80 + 46 * Math.cos(a)}
          y1={88 + 46 * Math.sin(a)}
          x2={80 + (maj ? 34 : 39) * Math.cos(a)}
          y2={88 + (maj ? 34 : 39) * Math.sin(a)}
          opacity={maj ? 0.95 : 0.45}
        />
      );
    })}
    <line className="wf" x1="80" y1="88" x2="112" y2="58" strokeWidth="1.5" />
    <circle className="wf" cx="80" cy="88" r="4" />
  </svg>
);

/* 05 — viewing angle: 160 degrees of sight lines off a panel */
export const WfAngle = () => (
  <svg viewBox="0 0 160 112" {...P}>
    <path className="wf" d="M14 86a70 70 0 0 1 132 0" opacity=".45" />
    <rect className="wf" x="66" y="80" width="28" height="18" rx="1.5" />
    {[-78, -52, -26, 0, 26, 52, 78].map((d) => {
      const a = ((d - 90) * Math.PI) / 180;
      return <line key={d} className="wf" x1="80" y1="80" x2={80 + 62 * Math.cos(a)} y2={80 + 62 * Math.sin(a)} opacity={d === 0 ? 0.9 : 0.42} />;
    })}
    <path className="wf" d="M34 60a58 58 0 0 1 92 0" strokeDasharray="2 3" opacity=".6" />
  </svg>
);

/* 06 — colour depth: additive circles over a graduated matrix */
export const WfColour = () => (
  <svg viewBox="0 0 160 112" {...P}>
    <circle className="wf" cx="66" cy="40" r="22" />
    <circle className="wf" cx="94" cy="40" r="22" opacity=".72" />
    <circle className="wf" cx="80" cy="62" r="22" opacity=".48" />
    <g>
      {Array.from({ length: 14 }, (_, i) => (
        <circle key={i} className="wf" cx={22 + i * 9} cy="96" r={1 + (i / 13) * 2.2} opacity={0.28 + (i / 13) * 0.72} />
      ))}
    </g>
  </svg>
);

/* 07 — ingress: weather off the face, shield behind */
export const WfIp = () => (
  <svg viewBox="0 0 160 112" {...P}>
    <path className="wf" d="M80 14l30 11v25c0 19-12.5 31-30 37-17.5-6-30-18-30-37V25z" opacity=".55" />
    <rect className="wf" x="60" y="38" width="40" height="30" rx="1.5" />
    <g opacity=".62">{dots(4, 3, 68, 46, 8, 1)}</g>
    {[26, 40, 120, 134].map((x, i) => (
      <line key={x} className="wf" x1={x} y1={20 + i * 4} x2={x - 8} y2={44 + i * 4} opacity=".55" />
    ))}
    <path className="wf" d="M44 84c2.6 3.2 4.2 5.4 4.2 7.2a4.2 4.2 0 0 1-8.4 0c0-1.8 1.6-4 4.2-7.2z" />
    <path className="wf" d="M116 84c2.6 3.2 4.2 5.4 4.2 7.2a4.2 4.2 0 0 1-8.4 0c0-1.8 1.6-4 4.2-7.2z" opacity=".7" />
  </svg>
);

/* 08 — cabinet depth: panel on edge, dimension across the thickness */
export const WfDepth = () => (
  <svg viewBox="0 0 160 112" {...P}>
    <path className="wf" d="M40 20 L96 32 L96 92 L40 104 Z" opacity=".85" />
    <path className="wf" d="M96 32 L108 28 L108 88 L96 92" />
    <path className="wf" d="M40 20 L52 16 L108 28" opacity=".6" />
    <g opacity=".55">{dots(3, 5, 52, 40, 12, 1)}</g>
    <g>
      <line className="wf" x1="96" y1="102" x2="108" y2="98" />
      <line className="wf" x1="96" y1="98" x2="96" y2="106" />
      <line className="wf" x1="108" y1="94" x2="108" y2="102" />
    </g>
  </svg>
);

/* 09 — front access: a module drawn out of the wall, face-side */
export const WfAccess = () => (
  <svg viewBox="0 0 160 112" {...P}>
    <rect className="wf" x="16" y="22" width="54" height="68" rx="2" opacity=".45" />
    <g opacity=".4">{dots(4, 5, 26, 32, 12, 1)}</g>
    <rect className="wf" x="86" y="14" width="58" height="72" rx="2" />
    <g opacity=".8">{dots(4, 5, 97, 25, 12.5, 1.15)}</g>
    <path className="wf" d="M86 86 L100 96 L158 96 L144 86" opacity=".6" />
    <path className="wf" d="M74 44 H84 M80 39 l5 5 -5 5" strokeWidth="1.3" />
  </svg>
);

/* 10 — cabinet build: rear frame exploded off the face */
export const WfFrame = () => (
  <svg viewBox="0 0 160 112" {...P}>
    <rect className="wf" x="22" y="26" width="70" height="62" rx="2" opacity=".5" />
    <rect className="wf" x="62" y="14" width="76" height="66" rx="2" />
    <g opacity=".62">
      <line className="wf" x1="62" y1="34" x2="138" y2="34" />
      <line className="wf" x1="62" y1="54" x2="138" y2="54" />
      <line className="wf" x1="88" y1="14" x2="88" y2="80" />
      <line className="wf" x1="112" y1="14" x2="112" y2="80" />
    </g>
    {[[68, 20], [132, 20], [68, 74], [132, 74]].map(([x, y]) => (
      <circle key={`${x}${y}`} className="wf" cx={x} cy={y} r="2.4" />
    ))}
    <line className="wf" x1="46" y1="92" x2="58" y2="84" strokeDasharray="2 3" opacity=".5" />
  </svg>
);

/* 11 — processing: controller die with fan-out traces */
export const WfChip = () => (
  <svg viewBox="0 0 160 112" {...P}>
    <rect className="wf" x="56" y="34" width="48" height="44" rx="2" />
    <rect className="wf" x="70" y="48" width="20" height="16" rx="1" opacity=".75" />
    {[44, 56, 68].map((y) => (
      <g key={y} opacity=".7">
        <line className="wf" x1="56" y1={y} x2="26" y2={y} />
        <line className="wf" x1="104" y1={y} x2="134" y2={y} />
      </g>
    ))}
    {[68, 80, 92].map((x) => (
      <g key={x} opacity=".55">
        <line className="wf" x1={x} y1="34" x2={x} y2="18" />
        <line className="wf" x1={x} y1="78" x2={x} y2="94" />
      </g>
    ))}
    {[26, 134].map((x) => <circle key={x} className="wf" cx={x} cy="56" r="2.2" />)}
  </svg>
);

/* 12 — cloud control: uplink from a handset to the estate */
export const WfCloud = () => (
  <svg viewBox="0 0 160 112" {...P}>
    <path className="wf" d="M52 46a15 15 0 0 1 2-29 21 21 0 0 1 39 6 13 13 0 0 1 1 26z" />
    <g opacity=".6">
      <line className="wf" x1="60" y1="52" x2="42" y2="72" strokeDasharray="2 3" />
      <line className="wf" x1="76" y1="52" x2="76" y2="72" strokeDasharray="2 3" />
      <line className="wf" x1="92" y1="52" x2="110" y2="72" strokeDasharray="2 3" />
    </g>
    {[42, 76, 110].map((x) => (
      <rect key={x} className="wf" x={x - 13} y="74" width="26" height="20" rx="1.5" opacity=".8" />
    ))}
    <rect className="wf" x="126" y="60" width="20" height="34" rx="3" />
    <line className="wf" x1="131" y1="88" x2="141" y2="88" opacity=".7" />
  </svg>
);

/* 13 — seam: two cabinets meeting, matrix continuous across the joint */
export const WfSeam = () => (
  <svg viewBox="0 0 160 112" {...P}>
    <rect className="wf" x="14" y="26" width="64" height="60" rx="1.5" />
    <rect className="wf" x="82" y="26" width="64" height="60" rx="1.5" />
    <g opacity=".72">{dots(11, 5, 22, 34, 12, 1.05)}</g>
    <line className="wf" x1="80" y1="18" x2="80" y2="94" strokeDasharray="3 4" opacity=".55" />
    <circle className="wf" cx="80" cy="56" r="19" />
    <line className="wf" x1="94" y1="70" x2="106" y2="82" strokeWidth="1.4" />
  </svg>
);

/* 14 — formats: flat, convex, concave, bespoke */
export const WfFormats = () => (
  <svg viewBox="0 0 160 112" {...P}>
    <rect className="wf" x="12" y="38" width="28" height="38" rx="1.5" />
    <path className="wf" d="M50 40c9 4 19 4 28 0v34c-9 4-19 4-28 0z" />
    <path className="wf" d="M88 40c9-4 19-4 28 0v34c-9-4-19-4-28 0z" opacity=".8" />
    <path className="wf" d="M126 38h22v14h-10v24h-12z" opacity=".72" />
    <line className="wf" x1="12" y1="88" x2="148" y2="88" strokeDasharray="2 4" opacity=".35" />
  </svg>
);

/* HERO — the wall itself, in perspective on its stand */
export const WfWall = () => (
  <svg viewBox="0 0 300 200" {...P}>
    <path className="wf" d="M40 22 L246 40 L246 150 L40 168 Z" />
    <path className="wf" d="M246 40 L268 32 L268 142 L246 150" opacity=".85" />
    <path className="wf" d="M40 22 L62 14 L268 32" opacity=".6" />
    <g opacity=".45">
      {[1, 2, 3, 4].map((i) => <line key={`v${i}`} className="wf" x1={40 + i * 41} y1={22 + i * 3.6} x2={40 + i * 41} y2={168 - i * 3.6} />)}
      {[1, 2].map((i) => <line key={`h${i}`} className="wf" x1="40" y1={22 + i * 48} x2="246" y2={40 + i * 36} />)}
    </g>
    <g opacity=".9">
      {Array.from({ length: 5 }, (_, c) =>
        Array.from({ length: 3 }, (_, r) => (
          <circle key={`${c}${r}`} className="wf" cx={60 + c * 41} cy={52 + r * 40 + c * 3.2} r="2" />
        ))
      )}
    </g>
    <path className="wf" d="M143 168 V182 M112 182 H174" opacity=".7" />
    <path className="wf" d="M40 176 L246 158" strokeDasharray="3 5" opacity=".3" />
  </svg>
);
