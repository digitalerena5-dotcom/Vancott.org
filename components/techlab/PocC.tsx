"use client";

// DIRECTION C — FUTURE INDUSTRIAL
// Layered depth. The panel sits in perspective, waveform planes stack behind it
// at receding opacities, and an electric-blue signal pulse physically travels
// the trace INTO the panel, where a scan beam sweeps the pixel field. The
// illustration explains the signal path rather than symbolising it.

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

const wave = (w: number, mid: number, amp: number, period: number) => {
  let d = `M0 ${mid}`;
  for (let x = 0; x <= w; x += 2) d += ` L${x} ${(mid - amp * Math.sin((x / period) * Math.PI * 2)).toFixed(2)}`;
  return d;
};

export default function PocC() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      const draw = gsap.utils.toArray<SVGGeometryElement>(".c-draw");
      draw.forEach((p) => p.setAttribute("pathLength", "1"));
      if (reduce) return;

      gsap.set(draw, { strokeDasharray: 1, strokeDashoffset: 1 });
      gsap.set(".c-fade", { opacity: 0, y: 14 });

      const tl = gsap.timeline({
        scrollTrigger: { trigger: el, start: "top 70%", once: true },
        defaults: { ease: "power2.out" },
      });
      tl.to(".c-back", { strokeDashoffset: 0, duration: 1.2, stagger: 0.09 })
        .to(".c-panel", { strokeDashoffset: 0, duration: 1.1, stagger: 0.04 }, "-=0.7")
        .to(".c-trace", { strokeDashoffset: 0, duration: 1.3, ease: "none" }, "-=0.6")
        .to(".c-fade", { opacity: 1, y: 0, duration: 0.8, stagger: 0.1 }, "-=0.6");

      // signal pulse running the trace, continuously
      gsap.fromTo(".c-pulse",
        { attr: { offset: 0 } },
        { attr: { offset: 1 }, duration: 2.6, repeat: -1, ease: "power1.inOut" });
      // scan beam sweeping the pixel field
      gsap.fromTo(".c-scan",
        { attr: { y: 150 }, opacity: 0 },
        { attr: { y: 372 }, opacity: 1, duration: 2.2, repeat: -1, ease: "none",
          yoyo: false, repeatRefresh: false });
    }, el);
    return () => ctx.revert();
  }, []);

  const dots = (cols: number, rows: number, x0: number, y0: number, gx: number, gy: number, skew: number) =>
    Array.from({ length: cols }, (_, c) =>
      Array.from({ length: rows }, (_, r) => (
        <circle key={`${c}-${r}`} className="c-draw c-panel c-px" cx={x0 + c * gx} cy={y0 + r * gy + c * skew} r="2.4" />
      ))
    );

  return (
    <div className="tl-sec" ref={root}>
      <p className="tl-tag">Direction C, Future Industrial</p>

      <div className="tl-stage">
        <svg viewBox="0 0 1000 560" className="tl-svg" aria-hidden>
          <defs>
            <linearGradient id="c-sig" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#2E6BFF" stopOpacity="0" />
              <stop className="c-pulse" offset="0" stopColor="#7FB0FF" stopOpacity="1" />
              <stop offset="1" stopColor="#2E6BFF" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* receding waveform planes — depth */}
          <g transform="translate(60,0)">
            <path className="c-draw c-back c-w3" d={wave(880, 250, 74, 200)} />
            <path className="c-draw c-back c-w2" d={wave(880, 262, 58, 140)} />
            <path className="c-draw c-back c-w1" d={wave(880, 274, 42, 96)} />
          </g>

          {/* signal trace running into the panel */}
          <path className="c-draw c-trace" d="M60 452 L430 452 L470 412 L560 412" />
          <path className="c-sigline" d="M60 452 L430 452 L470 412 L560 412" stroke="url(#c-sig)" />
          <circle className="c-draw c-trace" cx="60" cy="452" r="5" />

          {/* panel in perspective */}
          <g>
            <path className="c-draw c-panel c-face" d="M560 150 L900 186 L900 406 L560 442 Z" />
            <path className="c-draw c-panel" d="M900 186 L936 172 L936 392 L900 406" />
            <path className="c-draw c-panel" d="M560 150 L596 136 L936 172" />
            {[1, 2, 3].map((i) => (
              <line key={`pv${i}`} className="c-draw c-panel c-sub" x1={560 + i * 85} y1={150 + i * 9} x2={560 + i * 85} y2={442 - i * 9} />
            ))}
            {[1, 2].map((i) => (
              <line key={`ph${i}`} className="c-draw c-panel c-sub" x1="560" y1={150 + i * 97} x2="900" y2={186 + i * 73} />
            ))}
            <g className="c-pxs">{dots(4, 3, 600, 200, 85, 78, 9)}</g>
            {/* scan beam */}
            <rect className="c-scan" x="562" y="150" width="336" height="3" />
          </g>
        </svg>

        <div className="tl-type tl-type--c">
          <p className="tl-c-kick c-fade">Signal → processing → surface</p>
          <div className="tl-block c-fade tl-block--c">
            <p className="tl-fig tl-fig--c">
              7,680<span className="tl-unit">Hz</span>
            </p>
            <p className="tl-lab">Ultra-smooth<br />refresh rate</p>
          </div>
        </div>
      </div>
    </div>
  );
}
