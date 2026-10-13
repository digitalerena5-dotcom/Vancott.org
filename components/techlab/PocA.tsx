"use client";

// DIRECTION A — PRECISION BLUEPRINT
// The refresh rate presented as a drawing sheet: construction geometry first,
// then the measured trace, then dimensions, then annotation. Typography is set
// as drawing annotation and physically connected to what it describes (§22).
// Glow is essentially absent; authority comes from line quality and measure.

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

// one cycle every 60 units; two peaks dimensioned => 1/7680 s
const wave = (w: number, mid: number, amp: number, period: number) => {
  let d = `M0 ${mid}`;
  for (let x = 0; x <= w; x += 2) d += ` L${x} ${(mid - amp * Math.sin((x / period) * Math.PI * 2)).toFixed(2)}`;
  return d;
};

export default function PocA() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      const paths = gsap.utils.toArray<SVGGeometryElement>(".a-draw");
      paths.forEach((p) => p.setAttribute("pathLength", "1"));
      if (reduce) return;

      gsap.set(paths, { strokeDasharray: 1, strokeDashoffset: 1 });
      gsap.set(".a-fade", { opacity: 0, y: 10 });

      const tl = gsap.timeline({
        scrollTrigger: { trigger: el, start: "top 72%", once: true },
        defaults: { ease: "power2.out" },
      });
      tl.to(".a-grid", { strokeDashoffset: 0, duration: 0.9, stagger: 0.012 })
        .to(".a-body", { strokeDashoffset: 0, duration: 1.1, stagger: 0.05 }, "-=0.5")
        .to(".a-trace", { strokeDashoffset: 0, duration: 1.6, ease: "none" }, "-=0.5")
        .to(".a-dim", { strokeDashoffset: 0, duration: 0.7, stagger: 0.06 }, "-=0.7")
        .to(".a-fade", { opacity: 1, y: 0, duration: 0.7, stagger: 0.09 }, "-=0.5");
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <div className="tl-sec" ref={root}>
      <p className="tl-tag">Direction A, Precision Blueprint</p>

      {/* ---------- DESKTOP COMPOSITION ---------- */}
      <div className="tl-stage tl-only-desk">
        <svg viewBox="0 0 1000 560" className="tl-svg" aria-hidden>
          {/* construction grid — dimmest tier */}
          <g className="a-geo">
            {Array.from({ length: 11 }, (_, i) => (
              <line key={`gv${i}`} className="a-draw a-grid" x1={60 + i * 88} y1="60" x2={60 + i * 88} y2="500" />
            ))}
            {Array.from({ length: 6 }, (_, i) => (
              <line key={`gh${i}`} className="a-draw a-grid" x1="60" y1={60 + i * 88} x2="940" y2={60 + i * 88} />
            ))}
          </g>

          {/* LED module, orthographic elevation */}
          <g className="a-line">
            <rect className="a-draw a-body" x="86" y="150" width="250" height="290" />
            <rect className="a-draw a-body" x="102" y="166" width="218" height="258" />
            {[1, 2].map((i) => (
              <line key={`mv${i}`} className="a-draw a-body" x1={102 + i * 72.6} y1="166" x2={102 + i * 72.6} y2="424" />
            ))}
            {[1, 2].map((i) => (
              <line key={`mh${i}`} className="a-draw a-body" x1="102" y1={166 + i * 86} x2="320" y2={166 + i * 86} />
            ))}
            {[0, 1, 2].map((c) =>
              [0, 1, 2].map((r) => (
                <circle key={`p${c}${r}`} className="a-draw a-body a-hot" cx={138 + c * 72.6} cy={202 + r * 86} r="3" />
              ))
            )}
            {/* mounting points */}
            {[[86, 150], [336, 150], [86, 440], [336, 440]].map(([x, y]) => (
              <circle key={`m${x}${y}`} className="a-draw a-body" cx={x} cy={y} r="5" />
            ))}
          </g>

          {/* extension + dimension for module width */}
          <g className="a-dimline">
            <line className="a-draw a-dim" x1="86" y1="470" x2="86" y2="500" />
            <line className="a-draw a-dim" x1="336" y1="470" x2="336" y2="500" />
            <line className="a-draw a-dim" x1="86" y1="488" x2="336" y2="488" />
            <path className="a-draw a-dim" d="M86 488l9-3.5v7z" />
            <path className="a-draw a-dim" d="M336 488l-9-3.5v7z" />
          </g>

          {/* oscilloscope frame */}
          <g className="a-line">
            <path className="a-draw a-body" d="M430 150 L430 430 L940 430" />
            {Array.from({ length: 9 }, (_, i) => (
              <line key={`t${i}`} className="a-draw a-body" x1={430 + i * 60} y1="430" x2={430 + i * 60} y2={i % 2 ? 422 : 416} />
            ))}
            <line className="a-draw a-body a-mid" x1="430" y1="290" x2="940" y2="290" strokeDasharray="4 5" />
          </g>

          {/* the measured trace — the focal element, electric blue */}
          <g transform="translate(430,0)">
            <path className="a-draw a-trace" d={wave(510, 290, 92, 120)} />
          </g>

          {/* dimension across exactly one cycle */}
          <g className="a-dimline">
            <line className="a-draw a-dim" x1="460" y1="150" x2="460" y2="198" />
            <line className="a-draw a-dim" x1="580" y1="150" x2="580" y2="198" />
            <line className="a-draw a-dim" x1="460" y1="176" x2="580" y2="176" />
            <path className="a-draw a-dim" d="M460 176l9-3.5v7z" />
            <path className="a-draw a-dim" d="M580 176l-9-3.5v7z" />
          </g>

          {/* leader from trace to the annotation block */}
          <g className="a-dimline">
            <path className="a-draw a-dim" d="M700 358 L700 470 L840 470" />
            <circle className="a-draw a-dim" cx="700" cy="358" r="3.5" />
          </g>
        </svg>

        {/* typography as annotation, aligned to the drawing */}
        <div className="tl-type tl-type--a">
          <p className="tl-note a-fade" style={{ left: "8.6%", top: "89.5%" }}>320 mm module</p>
          <p className="tl-note tl-note--hot a-fade" style={{ left: "46%", top: "26.5%" }}>1 / 7,680 s</p>
          <div className="tl-block a-fade" style={{ left: "84%", top: "78%" }}>
            <p className="tl-fig">
              7,680<span className="tl-unit">Hz</span>
            </p>
            <p className="tl-lab">Ultra-smooth<br />refresh rate</p>
          </div>
        </div>
      </div>

      {/* ---------- MOBILE COMPOSITION (art-directed, not squeezed) ---------- */}
      <div className="tl-stage tl-only-mob">
        <div className="tl-mob-type">
          <p className="tl-mob-fig a-fade">
            7,680<span className="tl-unit">Hz</span>
          </p>
          <p className="tl-lab a-fade">Ultra-smooth refresh rate</p>
        </div>
        <svg viewBox="0 0 380 300" className="tl-svg" aria-hidden>
          <g className="a-geo">
            {Array.from({ length: 5 }, (_, i) => (
              <line key={`mg${i}`} className="a-draw a-grid" x1="20" y1={40 + i * 55} x2="360" y2={40 + i * 55} />
            ))}
          </g>
          <g className="a-line">
            <path className="a-draw a-body" d="M40 60 L40 250 L360 250" />
            {Array.from({ length: 7 }, (_, i) => (
              <line key={`mt${i}`} className="a-draw a-body" x1={40 + i * 53} y1="250" x2={40 + i * 53} y2={i % 2 ? 243 : 238} />
            ))}
            <line className="a-draw a-body a-mid" x1="40" y1="160" x2="360" y2="160" strokeDasharray="4 5" />
          </g>
          <g transform="translate(40,0)">
            <path className="a-draw a-trace" d={wave(320, 160, 62, 80)} />
          </g>
          <g className="a-dimline">
            <line className="a-draw a-dim" x1="60" y1="66" x2="60" y2="100" />
            <line className="a-draw a-dim" x1="140" y1="66" x2="140" y2="100" />
            <line className="a-draw a-dim" x1="60" y1="84" x2="140" y2="84" />
            <path className="a-draw a-dim" d="M60 84l8-3v6z" />
            <path className="a-draw a-dim" d="M140 84l-8-3v6z" />
          </g>
        </svg>
        <p className="tl-note tl-note--hot a-fade tl-mob-note">1 / 7,680 s</p>
      </div>
    </div>
  );
}
