// TECHNICAL ILLUSTRATION SYSTEM — Direction C language.
//
// Stroke tiers, used consistently across every plate:
//   .t-back  receding construction geometry, dimmest
//   .t-geo   primary technical geometry, blue-white, 1.5px
//   .t-sub   secondary geometry, 1px, dimmer
//   .t-hot   active/focal detail, electric blue
//   .t-dim   dimension + leader lines
//   .t-draw  marks a shape as traceable (pathLength normalised at runtime)
//
// Everything is stroke-only, transparent, independently animatable.
// `.m-hide` layers drop on narrow screens so mobile is not a squeezed desktop.

export const wave = (w: number, mid: number, amp: number, period: number, step = 2) => {
  let d = `M0 ${mid}`;
  for (let x = 0; x <= w; x += step) d += ` L${x} ${(mid - amp * Math.sin((x / period) * Math.PI * 2)).toFixed(2)}`;
  return d;
};

const px = (cols: number, rows: number, x0: number, y0: number, gx: number, gy: number, skew: number, cls = "t-draw t-hot") =>
  Array.from({ length: cols }, (_, c) =>
    Array.from({ length: rows }, (_, r) => (
      <circle key={`${c}-${r}`} className={cls} cx={x0 + c * gx} cy={y0 + r * gy + c * skew} r="2.3" />
    ))
  );

type Quad = [number, number, number, number, number, number, number, number];

/** Bilinear pixel field inside a perspective quad (TL,TR,BR,BL) — a real
 *  foreshortened LED matrix rather than a flat grid pasted onto a box. */
const field = (q: Quad, cols: number, rows: number, cls = "t-draw t-px", r = 1.9, inset = 0.5) => {
  const [x0, y0, x1, y1, x2, y2, x3, y3] = q;
  const out: React.JSX.Element[] = [];
  for (let c = 0; c < cols; c++) {
    for (let rw = 0; rw < rows; rw++) {
      const u = (c + inset) / cols, v = (rw + inset) / rows;
      const tx = x0 + (x1 - x0) * u, ty = y0 + (y1 - y0) * u;
      const bx = x3 + (x2 - x3) * u, by = y3 + (y2 - y3) * u;
      out.push(<circle key={`${c}-${rw}`} className={cls} cx={tx + (bx - tx) * v} cy={ty + (by - ty) * v} r={r} />);
    }
  }
  return out;
};

/** Module seam lines across a perspective quad, both axes. */
const seams = (q: Quad, cols: number, rows: number, cls = "t-draw t-sub") => {
  const [x0, y0, x1, y1, x2, y2, x3, y3] = q;
  const out: React.JSX.Element[] = [];
  for (let c = 1; c < cols; c++) {
    const u = c / cols;
    out.push(<line key={`v${c}`} className={cls} x1={x0 + (x1 - x0) * u} y1={y0 + (y1 - y0) * u}
      x2={x3 + (x2 - x3) * u} y2={y3 + (y2 - y3) * u} />);
  }
  for (let r = 1; r < rows; r++) {
    const v = r / rows;
    out.push(<line key={`h${r}`} className={cls} x1={x0 + (x3 - x0) * v} y1={y0 + (y3 - y0) * v}
      x2={x1 + (x2 - x1) * v} y2={y1 + (y2 - y1) * v} />);
  }
  return out;
};

/* ---------- A. 48 mm ULTRA-THIN CABINET ---------- */
export const ArtDepth = () => (
  <svg viewBox="0 0 1000 560" className="t-svg" aria-hidden>
    <g className="m-hide">
      {Array.from({ length: 6 }, (_, i) => (
        <line key={i} className="t-draw t-back" x1="80" y1={90 + i * 76} x2="920" y2={90 + i * 76} />
      ))}
    </g>
    {/* front plane, with a real matrix so it reads as a display not a frame */}
    <path className="t-draw t-geo t-face" d="M250 130 L640 168 L640 420 L250 458 Z" />
    <path className="t-draw t-sub" d="M266 150 L624 185 L624 403 L266 438 Z" />
    <g>{seams([266, 150, 624, 185, 624, 403, 266, 438], 3, 2)}</g>
    <g>{field([266, 150, 624, 185, 624, 403, 266, 438], 20, 11, "t-draw t-px", 1.5)}</g>
    {/* side profile — the whole point of the plate */}
    <path className="t-draw t-geo" d="M640 168 L680 150 L680 402 L640 420" />
    <path className="t-draw t-geo" d="M250 130 L290 112 L680 150" />
    {/* internal structure: extrusion ribs and a PCB layer set back */}
    <g>
      {[0, 1, 2, 3, 4].map((i) => (
        <line key={i} className="t-draw t-sub" x1="644" y1={190 + i * 46} x2="676" y2={172 + i * 46} />
      ))}
      <line className="t-draw t-hot" x1="652" y1="176" x2="652" y2="412" />
      <line className="t-draw t-sub" x1="668" y1="164" x2="668" y2="404" />
    </g>
    {/* depth dimension, given room to read */}
    <g className="t-dimg">
      <line className="t-draw t-dim" x1="640" y1="424" x2="640" y2="502" />
      <line className="t-draw t-dim" x1="680" y1="406" x2="680" y2="492" />
      <line className="t-draw t-dim" x1="596" y1="496" x2="724" y2="484" />
      <path className="t-draw t-dim" d="M640 492 l-16 -3 l1 9 z" />
      <path className="t-draw t-dim" d="M680 488 l16 3 l-1 -9 z" />
    </g>
  </svg>
);

/* ---------- B. 6500 NITS ----------
   An irradiance diagram, not a sun. Collimated ray bundle from an aperture,
   angle of incidence measured against the surface normal, and a luminance
   scale reading against the panel. Nothing here is a weather glyph.        */
export const ArtNits = () => {
  const face: Quad = [470, 214, 812, 252, 812, 468, 470, 430];
  return (
    <svg viewBox="0 0 1000 560" className="t-svg" aria-hidden>
      {/* source aperture — a slit, drawn as optics hardware */}
      <line className="t-draw t-geo" x1="96" y1="96" x2="96" y2="270" />
      <line className="t-draw t-geo" x1="84" y1="96" x2="108" y2="96" />
      <line className="t-draw t-geo" x1="84" y1="270" x2="108" y2="270" />
      <line className="t-draw t-sub" x1="96" y1="150" x2="96" y2="216" strokeDasharray="4 5" />
      {/* collimated bundle — parallel, not radial */}
      {Array.from({ length: 7 }, (_, i) => (
        <line key={i} className={`t-draw ${i === 3 ? "t-hot" : "t-sub"}`}
          x1="102" y1={104 + i * 27} x2={470 + i * 6} y2={236 + i * 30} />
      ))}
      {/* arrowheads landing on the face */}
      {[1, 3, 5].map((i) => (
        <path key={i} className="t-draw t-hot" d={`M${470 + i * 6} ${236 + i * 30} l-13 -2.5 l4 9 z`} />
      ))}
      {/* surface normal + angle of incidence */}
      <line className="t-draw t-dim" x1="560" y1="300" x2="470" y2="196" strokeDasharray="5 6" />
      <path className="t-draw t-dim" d="M519 253 a56 56 0 0 0 34 22" />

      {/* the panel actually receiving it */}
      <path className="t-draw t-geo t-face" d={`M${face[0]} ${face[1]} L${face[2]} ${face[3]} L${face[4]} ${face[5]} L${face[6]} ${face[7]} Z`} />
      <path className="t-draw t-geo" d="M812 252 L846 234 L846 450 L812 468" />
      <path className="t-draw t-geo" d="M470 214 L504 196 L846 234" />
      <g>{seams(face, 3, 2)}</g>
      <g>{field(face, 18, 10, "t-draw t-px", 1.7)}</g>

      {/* luminance scale, read against the surface */}
      <g className="t-dimg">
        <line className="t-draw t-dim" x1="884" y1="252" x2="884" y2="468" />
        {[0, 1, 2, 3, 4].map((i) => (
          <line key={i} className="t-draw t-dim" x1="878" y1={252 + i * 54} x2={i === 0 ? 898 : 890} y2={252 + i * 54} />
        ))}
        <path className="t-draw t-hot" d="M884 252 l-5 12 h10 z" />
      </g>
    </svg>
  );
};

/* ---------- C. 16.7M COLOURS ----------
   The magnifier is the whole point, so it stays on every breakpoint. Left:
   the matrix. Right: one pixel opened up into its R/G/B emitters with an
   8-bit-per-channel depth ladder beside it.                               */
export const ArtColour = () => {
  const face: Quad = [120, 168, 560, 168, 560, 412, 120, 412];
  return (
    <svg viewBox="0 0 1000 560" className="t-svg" aria-hidden>
      <path className="t-draw t-geo" d="M120 168 L560 168 L560 412 L120 412 Z" />
      <g>{seams(face, 3, 2)}</g>
      <g>{field(face, 30, 16, "t-draw t-px", 1.6)}</g>

      {/* extraction cone from one pixel out to the magnifier */}
      <g className="t-dimg">
        <rect className="t-draw t-dim" x="418" y="256" width="22" height="22" />
        <line className="t-draw t-dim" x1="440" y1="256" x2="700" y2="176" />
        <line className="t-draw t-dim" x1="440" y1="278" x2="700" y2="404" />
      </g>

      {/* the opened pixel: three emitters in a package */}
      <rect className="t-draw t-geo" x="700" y="176" width="150" height="228" rx="4" />
      <rect className="t-draw t-sub" x="716" y="192" width="118" height="150" rx="2" />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect className="t-draw t-hot" x={732 + i * 36} y="212" width="20" height="110" rx="2" />
          <line className="t-draw t-sub" x1={742 + i * 36} y1="322" x2={742 + i * 36} y2="352" />
        </g>
      ))}
      <line className="t-draw t-geo" x1="716" y1="366" x2="834" y2="366" />

      {/* 8 bits per channel — the depth ladder */}
      <g className="t-dimg">
        <line className="t-draw t-dim" x1="884" y1="192" x2="884" y2="342" />
        {Array.from({ length: 8 }, (_, i) => (
          <line key={i} className="t-draw t-dim" x1="878" y1={192 + i * 21.4} x2={i % 2 ? 890 : 896} y2={192 + i * 21.4} />
        ))}
      </g>
    </svg>
  );
};

/* ---------- D. 7,680 Hz (the approved plate) ---------- */
export const ArtRefresh = () => (
  <svg viewBox="0 0 1000 560" className="t-svg" aria-hidden>
    <defs>
      <linearGradient id="t-sig" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#2E6BFF" stopOpacity="0" />
        <stop className="t-pulse" offset="0" stopColor="#7FB0FF" stopOpacity="1" />
        <stop offset="1" stopColor="#2E6BFF" stopOpacity="0" />
      </linearGradient>
    </defs>
    {/* the trace stops AT the panel edge — it feeds the display, not through it */}
    <g transform="translate(46,0)">
      <path className="t-draw t-back" d={wave(454, 238, 66, 190)} />
      <path className="t-draw t-back" d={wave(454, 252, 50, 128)} />
      <path className="t-draw t-w1" d={wave(454, 266, 36, 84)} />
    </g>
    {/* one cycle dimensioned = 1/7,680 s */}
    <g className="t-dimg">
      <line className="t-draw t-dim" x1="130" y1="150" x2="130" y2="196" />
      <line className="t-draw t-dim" x1="214" y1="150" x2="214" y2="196" />
      <line className="t-draw t-dim" x1="130" y1="176" x2="214" y2="176" />
      <path className="t-draw t-dim" d="M130 176 l10 -4 v8 z" />
      <path className="t-draw t-dim" d="M214 176 l-10 -4 v8 z" />
    </g>
    <path className="t-draw t-trace" d="M60 452 L430 452 L470 412 L548 412" />
    <path className="t-sigline" d="M60 452 L430 452 L470 412 L548 412" stroke="url(#t-sig)" />
    <circle className="t-draw t-trace" cx="60" cy="452" r="5" />
    {/* the display */}
    <path className="t-draw t-geo t-face" d="M560 150 L900 186 L900 406 L560 442 Z" />
    <path className="t-draw t-geo" d="M900 186 L936 172 L936 392 L900 406" />
    <path className="t-draw t-geo" d="M560 150 L596 136 L936 172" />
    <g>{seams([560, 150, 900, 186, 900, 406, 560, 442], 3, 2)}</g>
    <g>{field([560, 150, 900, 186, 900, 406, 560, 442], 18, 10, "t-draw t-px", 1.5)}</g>
    <rect className="t-scan" x="562" y="152" width="336" height="3" />
  </svg>
);

/* ---------- E. 100,000+ HOURS ---------- */
export const ArtLife = () => (
  <svg viewBox="0 0 1000 560" className="t-svg" aria-hidden>
    <g transform="translate(500,330)">
      <path className="t-draw t-geo" d="M-210 0a210 210 0 0 1 420 0" />
      <path className="t-draw t-sub" d="M-168 0a168 168 0 0 1 336 0" />
      <path className="t-draw t-back m-hide" d="M-244 0a244 244 0 0 1 488 0" />
      {/* fine graduations — 41 divisions, always present */}
      {Array.from({ length: 41 }, (_, i) => {
        const a = Math.PI + (i / 40) * Math.PI;
        const maj = i % 10 === 0, mid = i % 5 === 0;
        const inner = maj ? 164 : mid ? 178 : 190;
        return (
          <line key={i} className={`t-draw ${maj ? "t-geo" : "t-sub"}`}
            x1={210 * Math.cos(a)} y1={210 * Math.sin(a)}
            x2={inner * Math.cos(a)} y2={inner * Math.sin(a)} />
        );
      })}
      {/* travelled arc, electric — reads to ~85% of scale */}
      <path className="t-draw t-hot t-arc" d="M-196 0 a196 196 0 0 1 355 -83" />
      {/* precision pointer: tapered blade, counterweight, jewelled hub */}
      {/* pointer aligned to the arc terminus (~85% of a 180 deg sweep) */}
      <path className="t-draw t-hot t-needle" d="M-13 9 L153 -78 L-16 -3 Z" />
      <line className="t-draw t-geo" x1="0" y1="0" x2="-42" y2="21" />
      <circle className="t-draw t-geo" cx="0" cy="0" r="13" />
      <circle className="t-draw t-hot" cx="0" cy="0" r="5" />
      <circle className="t-draw t-sub" cx="0" cy="0" r="26" />
    </g>
  </svg>
);

/* ---------- F. FRONT ACCESS ---------- */
export const ArtAccess = () => (
  <svg viewBox="0 0 1000 560" className="t-svg" aria-hidden>
    {/* the wall it comes out of */}
    <path className="t-draw t-back" d="M120 150 L470 186 L470 430 L120 466 Z" />
    <g className="m-hide">
      <line className="t-draw t-back" x1="237" y1="162" x2="237" y2="454" />
      <line className="t-draw t-back" x1="354" y1="174" x2="354" y2="442" />
    </g>
    {/* the module, detached */}
    <path className="t-draw t-geo t-face" d="M600 176 L880 206 L880 412 L600 442 Z" />
    <path className="t-draw t-geo" d="M880 206 L912 190 L912 396 L880 412" />
    <path className="t-draw t-geo" d="M600 176 L632 160 L912 190" />
    <g className="m-hide">{px(3, 3, 646, 224, 78, 62, 8)}</g>
    {/* magnetic connection points */}
    {[[600, 200], [600, 418], [872, 226], [872, 392]].map(([x, y], i) => (
      <g key={i}>
        <circle className="t-draw t-hot" cx={x} cy={y} r="7" />
        <circle className="t-draw t-hot m-hide" cx={x} cy={y} r="14" />
      </g>
    ))}
    {/* extraction vector */}
    <g className="t-dimg">
      <line className="t-draw t-dim" x1="494" y1="300" x2="576" y2="300" strokeDasharray="6 6" />
      <path className="t-draw t-dim" d="M576 300l-13-6v12z" />
    </g>
  </svg>
);

/* ---------- G. PRECISION BUILT (exploded) ---------- */
export const ArtFrame = () => (
  <svg viewBox="0 0 1000 560" className="t-svg" aria-hidden>
    {/* aluminium frame */}
    <path className="t-draw t-geo" d="M150 210 L470 244 L470 452 L150 486 Z" />
    <path className="t-draw t-sub" d="M176 236 L444 264 L444 432 L176 460 Z" />
    {/* PCB layer */}
    <path className="t-draw t-geo" d="M330 148 L650 182 L650 390 L330 424 Z" />
    <g className="m-hide">
      <line className="t-draw t-hot" x1="368" y1="200" x2="612" y2="226" />
      <line className="t-draw t-hot" x1="368" y1="240" x2="500" y2="254" />
      <line className="t-draw t-sub" x1="368" y1="280" x2="612" y2="306" />
      <rect className="t-draw t-hot" x="470" y="250" width="46" height="30" rx="2" />
    </g>
    {/* module face */}
    <path className="t-draw t-geo t-face" d="M510 86 L830 120 L830 328 L510 362 Z" />
    <g className="m-hide">{px(3, 3, 556, 148, 86, 56, 9)}</g>
    {/* alignment axes tying the stack together */}
    <g className="t-dimg m-hide">
      {[[196, 268], [420, 292]].map(([x, y], i) => (
        <line key={i} className="t-draw t-dim" x1={x} y1={y - 130} x2={x + 360} y2={y + 190} strokeDasharray="5 7" />
      ))}
    </g>
  </svg>
);

/* ---------- H. IP65 ---------- */
export const ArtIp = () => (
  <svg viewBox="0 0 1000 560" className="t-svg" aria-hidden>
    <path className="t-draw t-geo t-face" d="M330 180 L700 216 L700 440 L330 476 Z" />
    <path className="t-draw t-geo" d="M700 216 L736 200 L736 424 L700 440" />
    <path className="t-draw t-geo" d="M330 180 L366 164 L736 200" />
    <g className="m-hide">{px(4, 3, 376, 232, 84, 60, 8)}</g>
    {/* sealed gasket line */}
    <path className="t-draw t-hot" d="M330 180 L700 216 L700 440 L330 476 Z" strokeDasharray="3 6" />
    {/* controlled vector rain */}
    {Array.from({ length: 14 }, (_, i) => (
      <line key={i} className={`t-draw t-rain ${i % 2 ? "m-hide" : ""}`}
        x1={220 + i * 46} y1={60 + (i % 3) * 26} x2={190 + i * 46} y2={140 + (i % 3) * 26} />
    ))}
    {/* run-off deflecting at the face */}
    {[0, 1, 2].map((i) => (
      <path key={i} className="t-draw t-hot" d={`M${420 + i * 96} ${200 + i * 10} q -18 34 -46 44`} />
    ))}
  </svg>
);

/* ---------- I. 160 DEGREES ---------- */
export const ArtAngle = () => (
  <svg viewBox="0 0 1000 560" className="t-svg" aria-hidden>
    <g transform="translate(500,430)">
      <path className="t-draw t-back" d="M-330 0a330 330 0 0 1 660 0" />
      <path className="t-draw t-sub m-hide" d="M-250 0a250 250 0 0 1 500 0" />
      {/* the optical field */}
      <path className="t-draw t-hot" d="M-310 -113 A330 330 0 0 1 310 -113" />
      {[-80, -53, -27, 0, 27, 53, 80].map((d) => {
        const a = ((d - 90) * Math.PI) / 180;
        return <line key={d} className={`t-draw ${d === 0 ? "t-hot" : "t-sub"} ${Math.abs(d) === 27 ? "m-hide" : ""}`}
          x1="0" y1="0" x2={300 * Math.cos(a)} y2={300 * Math.sin(a)} />;
      })}
      {/* observers on the arc */}
      {[-80, -40, 0, 40, 80].map((d) => {
        const a = ((d - 90) * Math.PI) / 180;
        const x = 330 * Math.cos(a), y = 330 * Math.sin(a);
        return (
          <g key={d} className={Math.abs(d) === 40 ? "m-hide" : ""}>
            <circle className="t-draw t-geo" cx={x} cy={y - 16} r="7" />
            <path className="t-draw t-geo" d={`M${x - 9} ${y + 6} q9 -14 18 0`} />
          </g>
        );
      })}
      <path className="t-draw t-geo" d="M-46 0 L46 0 L46 -30 L-46 -30 Z" />
    </g>
  </svg>
);

/* ---------- J. NOVASTAR PROCESSING ---------- */
export const ArtChip = () => (
  <svg viewBox="0 0 1000 560" className="t-svg" aria-hidden>
    {/* inbound signal */}
    {[0, 1, 2].map((i) => (
      <path key={i} className="t-draw t-trace" d={`M90 ${212 + i * 68} L300 ${212 + i * 68} L360 ${280}`} />
    ))}
    {/* the processor */}
    <rect className="t-draw t-geo" x="380" y="212" width="200" height="150" rx="3" />
    <rect className="t-draw t-sub" x="404" y="236" width="152" height="102" rx="2" />
    <rect className="t-draw t-hot" x="446" y="270" width="68" height="34" rx="2" />
    {/* pin banks */}
    {Array.from({ length: 7 }, (_, i) => (
      <g key={i} className={i % 2 ? "m-hide" : ""}>
        <line className="t-draw t-sub" x1="380" y1={228 + i * 20} x2="356" y2={228 + i * 20} />
        <line className="t-draw t-sub" x1="580" y1={228 + i * 20} x2="604" y2={228 + i * 20} />
      </g>
    ))}
    {/* PCB traces fanning to the wall */}
    {[0, 1, 2, 3].map((i) => (
      <path key={i} className={`t-draw t-trace ${i % 2 ? "m-hide" : ""}`}
        d={`M604 ${240 + i * 30} L680 ${240 + i * 30} L720 ${200 + i * 12} L790 ${200 + i * 12}`} />
    ))}
    <path className="t-draw t-geo t-face" d="M790 176 L930 190 L930 380 L790 394 Z" />
    <g className="m-hide">{px(2, 3, 826, 218, 56, 54, 6)}</g>
  </svg>
);

/* ---------- K. CLOUD CONNECTED ---------- */
export const ArtCloud = () => (
  <svg viewBox="0 0 1000 560" className="t-svg" aria-hidden>
    {/* the cloud drawn as a network node: hexagon host + orbit + up/down link
        arrows, not a weather cloud */}
    <g transform="translate(500,132)">
      <path className="t-draw t-geo" d="M0 -58 L50 -29 L50 29 L0 58 L-50 29 L-50 -29 Z" />
      <path className="t-draw t-sub" d="M0 -34 L29 -17 L29 17 L0 34 L-29 17 L-29 -17 Z" />
      <circle className="t-draw t-hot" cx="0" cy="0" r="7" />
      {[[-29, -17], [29, -17], [29, 17], [-29, 17], [0, -34], [0, 34]].map(([x, y], i) => (
        <circle key={i} className="t-draw t-hot" cx={x} cy={y} r="3.4" />
      ))}
      {/* up / down data arrows on the link */}
      <path className="t-draw t-hot" d="M-10 70 L-10 96 M-16 78 l6 -8 l6 8" />
      <path className="t-draw t-hot" d="M10 96 L10 70 M4 88 l6 8 l6 -8" />
    </g>
    {/* uplink from handset */}
    <path className="t-draw t-trace" d="M500 228 L471 268" strokeDasharray="5 7" />
    {/* handset — abstract control surface */}
    <rect className="t-draw t-geo" x="428" y="268" width="86" height="150" rx="12" />
    <line className="t-draw t-sub" x1="428" y1="288" x2="514" y2="288" />
    <line className="t-draw t-sub" x1="428" y1="398" x2="514" y2="398" />
    <line className="t-draw t-sub" x1="448" y1="308" x2="494" y2="308" />
    <line className="t-draw t-hot" x1="448" y1="326" x2="478" y2="326" />
    <line className="t-draw t-sub" x1="448" y1="344" x2="494" y2="344" />
    <circle className="t-draw t-hot" cx="471" cy="378" r="7" />
    {/* distributed estate — real little displays on stands */}
    {[[150, 300], [742, 250], [788, 396]].map(([x, y], i) => {
      const q: Quad = [x, y, x + 116, y + 12, x + 116, y + 84, x, y + 72];
      return (
        <g key={i}>
          <path className="t-draw t-trace" d={`M486 348 L${x + 58} ${y + 42}`} strokeDasharray="4 8" />
          <path className="t-draw t-geo t-face" d={`M${q[0]} ${q[1]} L${q[2]} ${q[3]} L${q[4]} ${q[5]} L${q[6]} ${q[7]} Z`} />
          <g>{field(q, 5, 3, "t-draw t-px", 1.4)}</g>
          <path className="t-draw t-sub" d={`M${x + 52} ${y + 78} L${x + 52} ${y + 96} L${x + 30} ${y + 104} L${x + 74} ${y + 104} L${x + 52} ${y + 96}`} />
        </g>
      );
    })}
  </svg>
);

/* ---------- L. LOWER POWER ---------- */
export const ArtPower = () => (
  <svg viewBox="0 0 1000 560" className="t-svg" aria-hidden>
    {/* input energy, tapering */}
    {[0, 1, 2, 3, 4].map((i) => (
      <path key={i} className={`t-draw ${i === 2 ? "t-hot" : "t-sub"} ${i % 2 ? "m-hide" : ""}`}
        d={`M120 ${190 + i * 44} C300 ${190 + i * 44}, 340 ${280}, 470 ${280}`} />
    ))}
    {/* conversion stage */}
    <rect className="t-draw t-geo" x="470" y="232" width="96" height="96" rx="3" />
    <line className="t-draw t-hot" x1="502" y1="256" x2="518" y2="280" />
    <line className="t-draw t-hot" x1="518" y1="280" x2="502" y2="304" />
    {/* output: fewer lines, more luminance */}
    {[0, 1, 2].map((i) => (
      <path key={i} className="t-draw t-hot"
        d={`M566 280 C680 280, 700 ${210 + i * 70}, 830 ${210 + i * 70}`} />
    ))}
    <path className="t-draw t-geo t-face" d="M830 178 L940 190 L940 372 L830 384 Z" />
    <g className="t-dimg m-hide">
      <line className="t-draw t-dim" x1="120" y1="420" x2="470" y2="420" />
      <line className="t-draw t-dim" x1="566" y1="420" x2="940" y2="420" />
    </g>
  </svg>
);

/* ---------- M. SEAMLESS ---------- */
export const ArtSeam = () => (
  <svg viewBox="0 0 1000 560" className="t-svg" aria-hidden>
    {/* four cabinets, joints dissolving left to right */}
    {[0, 1, 2, 3].map((i) => (
      <path key={i} className={`t-draw ${i < 2 ? "t-geo" : "t-sub"}`}
        d={`M${120 + i * 196} ${180 + i * 6} L${312 + i * 196} ${192 + i * 6} L${312 + i * 196} ${396 - i * 6} L${120 + i * 196} ${408 - i * 6} Z`}
        opacity={1 - i * 0.22} />
    ))}
    {/* the pixel field runs straight through */}
    {Array.from({ length: 30 }, (_, c) =>
      Array.from({ length: 7 }, (_, r) => (
        <circle key={`${c}${r}`}
          className={`t-draw ${c > 16 ? "t-hot" : "t-px"} ${r > 4 ? "m-hide" : ""}`}
          cx={146 + c * 24.6} cy={214 + r * 26 + c * 0.5} r="2.3" />
      ))
    )}
    <g className="t-dimg m-hide">
      <circle className="t-draw t-dim" cx="316" cy="294" r="42" />
      <line className="t-draw t-dim" x1="346" y1="324" x2="400" y2="378" />
    </g>
  </svg>
);

/* ---------- HERO ----------
   A believable wall: frame, module seams on a real grid, a foreshortened
   pixel matrix, corner mounting bosses, rear bracing, cable entry and a
   dimensioned overall width.                                              */
export const ArtHero = () => {
  const face: Quad = [150, 118, 742, 176, 742, 468, 150, 526];
  return (
    <svg viewBox="0 0 1000 600" className="t-svg" aria-hidden>
      {/* outer frame + returned edge */}
      <path className="t-draw t-geo t-face" d="M150 118 L742 176 L742 468 L150 526 Z" />
      <path className="t-draw t-geo" d="M742 176 L800 146 L800 438 L742 468" />
      <path className="t-draw t-geo" d="M150 118 L208 88 L800 146" />
      {/* inner bezel */}
      <path className="t-draw t-sub" d="M166 136 L726 191 L726 453 L166 508 Z" />
      {/* module seams — 4 x 3 cabinets */}
      <g>{seams(face, 4, 3)}</g>
      {/* the pixel matrix, properly foreshortened */}
      <g>{field(face, 32, 16, "t-draw t-px", 1.5)}</g>
      {/* corner mounting bosses */}
      {[[150, 118], [742, 176], [742, 468], [150, 526]].map(([x, y], i) => (
        <g key={i}>
          <circle className="t-draw t-hot" cx={x} cy={y} r="6" />
          <circle className="t-draw t-sub" cx={x} cy={y} r="12" />
        </g>
      ))}
      {/* rear bracing, visible on the returned edge */}
      <g className="m-hide">
        {[0, 1, 2].map((i) => (
          <line key={i} className="t-draw t-sub" x1="746" y1={210 + i * 88} x2="796" y2={183 + i * 88} />
        ))}
      </g>
      {/* stand + base plate + cable entry */}
      <path className="t-draw t-geo" d="M446 500 L446 566" />
      <path className="t-draw t-geo" d="M368 574 L524 574 L536 566 L380 566 Z" />
      <path className="t-draw t-trace" d="M446 540 C 400 552, 360 548, 330 560" />
      {/* overall width dimension */}
      <g className="t-dimg">
        <line className="t-draw t-dim" x1="150" y1="546" x2="150" y2="588" />
        <line className="t-draw t-dim" x1="742" y1="488" x2="742" y2="588" />
        <line className="t-draw t-dim" x1="150" y1="580" x2="742" y2="580" />
        <path className="t-draw t-dim" d="M150 580 l14 -5 v10 z" />
        <path className="t-draw t-dim" d="M742 580 l-14 -5 v10 z" />
      </g>
      <rect className="t-scan" x="152" y="120" width="588" height="3" />
    </svg>
  );
};
