"use client";

// DIRECTION B — APPLE ENGINEERING REVEAL
// Almost nothing on screen. The numeral IS the composition and occupies real
// estate the way a product hero would. One line element, exquisitely simple.
// The idea is taught by SCRUB: as you scroll the pinned frame, the waveform's
// frequency climbs from a slow ripple to 7,680Hz-dense, and the numeral counts
// with it. Motion explains the spec instead of decorating it.

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

const build = (w: number, mid: number, amp: number, period: number) => {
  let d = `M0 ${mid}`;
  for (let x = 0; x <= w; x += 1.5) d += ` L${x} ${(mid - amp * Math.sin((x / period) * Math.PI * 2)).toFixed(2)}`;
  return d;
};

export default function PocB() {
  const root = useRef<HTMLDivElement>(null);
  const [hz, setHz] = useState(60);
  const dRef = useRef<SVGPathElement>(null);
  const dRefM = useRef<SVGPathElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      if (reduce) {
        setHz(7680);
        dRef.current?.setAttribute("d", build(1000, 170, 46, 26));
        dRefM.current?.setAttribute("d", build(360, 120, 34, 16));
        return;
      }
      const state = { t: 0 };
      gsap.set(".b-fade", { opacity: 0, y: 16 });
      gsap.to(".b-fade", {
        opacity: 1, y: 0, duration: 1, stagger: 0.12, ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 70%", once: true },
      });

      gsap.to(state, {
        t: 1,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top top", end: "+=1200", pin: ".b-pin", scrub: 0.6 },
        onUpdate: () => {
          const e = state.t * state.t;               // accelerate toward the top end
          setHz(Math.round(60 + e * (7680 - 60)));
          const per = 210 - e * 184;                  // 210 -> 26 units per cycle
          dRef.current?.setAttribute("d", build(1000, 170, 46, per));
          dRefM.current?.setAttribute("d", build(360, 120, 34, per * 0.62));
        },
      });
    }, el);
    return () => ctx.revert();
  }, []);

  const shown = hz >= 7680 ? "7,680" : hz.toLocaleString();

  return (
    <div className="tl-sec tl-sec--b" ref={root}>
      <p className="tl-tag">Direction B, Apple Engineering Reveal</p>

      <div className="b-pin tl-pin">
        <div className="tl-b-wrap">
          <p className="tl-b-kicker b-fade">Refresh rate</p>
          <p className="tl-b-fig">
            <span className="tl-b-num">{shown}</span>
            <span className="tl-b-unit">Hz</span>
          </p>

          <div className="tl-b-art" aria-hidden>
            <svg viewBox="0 0 1000 340" className="tl-svg tl-only-desk" preserveAspectRatio="none">
              <line className="b-axis" x1="0" y1="170" x2="1000" y2="170" />
              <path ref={dRef} className="b-wave" d={build(1000, 170, 46, 210)} />
            </svg>
            <svg viewBox="0 0 360 240" className="tl-svg tl-only-mob" preserveAspectRatio="none">
              <line className="b-axis" x1="0" y1="120" x2="360" y2="120" />
              <path ref={dRefM} className="b-wave" d={build(360, 120, 34, 130)} />
            </svg>
          </div>

          <p className="tl-b-sub b-fade">
            Ultra-smooth refresh rate, flicker-free on camera
          </p>
        </div>
      </div>
    </div>
  );
}
