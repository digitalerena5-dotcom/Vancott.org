"use client";

// PARALLAX HEADER — adapted from the Osmo parallax pattern.
//
// DELIBERATE DEVIATIONS from the source component:
//  1. No `new Lenis()`. SmoothScroll.tsx already runs one globally and wires
//     lenis.on("scroll", ScrollTrigger.update). A second instance would put two
//     rAF loops on the same scroll position.
//  2. No `ScrollTrigger.getAll().kill()` on unmount — that would destroy every
//     other trigger on the site. Everything is scoped to a gsap.context and
//     torn down with ctx.revert().
//  3. Layers are our own SVG (dot matrix, wall outline, module fragment)
//     rather than CDN photographs, so it stays on-brand and self-hosted.

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const LAYERS = [
  { layer: "1", yPercent: 70 },
  { layer: "2", yPercent: 55 },
  { layer: "3", yPercent: 40 },
  { layer: "4", yPercent: 10 },
];

export function ParallaxHeader({
  kicker = "Technical specification",
  title = "Engineered",
  titleAccent = "to be seen",
  intro,
}: {
  kicker?: string;
  title?: string;
  titleAccent?: string;
  intro?: string;
}) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const trigger = el.querySelector("[data-parallax-layers]");
      if (!trigger) return;

      const tl = gsap.timeline({
        scrollTrigger: { trigger, start: "0% 0%", end: "100% 0%", scrub: 0.4 },
      });

      LAYERS.forEach((l, i) => {
        tl.to(
          trigger.querySelectorAll(`[data-parallax-layer="${l.layer}"]`),
          { yPercent: l.yPercent, ease: "none" },
          i === 0 ? undefined : "<"
        );
      });
    }, el);

    return () => ctx.revert();   // scoped teardown — other triggers untouched
  }, []);

  return (
    <div className="px" ref={root}>
      <section className="px__header">
        <div className="px__visuals">
          <div data-parallax-layers className="px__layers">
            {/* 1 — furthest: dot matrix field */}
            <div data-parallax-layer="1" className="px__layer px__layer--1" aria-hidden>
              <svg viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice">
                {Array.from({ length: 44 }, (_, c) =>
                  Array.from({ length: 16 }, (_, r) => (
                    <circle key={`${c}${r}`} cx={14 + c * 27} cy={12 + r * 27} r="1.7" fill="currentColor" />
                  ))
                )}
              </svg>
            </div>

            {/* 2 — the wall, in outline */}
            <div data-parallax-layer="2" className="px__layer px__layer--2" aria-hidden>
              <svg viewBox="0 0 1200 420" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round">
                <path d="M210 90 L830 140 L830 372 L210 322 Z" />
                <path d="M830 140 L892 108 L892 340 L830 372" />
                <path d="M210 90 L272 58 L892 108" />
                {[1, 2, 3].map((i) => (
                  <line key={i} x1={210 + i * 155} y1={90 + i * 12.5} x2={210 + i * 155} y2={322 + i * 12.5} opacity=".55" />
                ))}
                <line x1="210" y1="206" x2="830" y2="256" opacity=".55" />
              </svg>
            </div>

            {/* 3 — the title itself parallaxes */}
            <div data-parallax-layer="3" className="px__layer px__layer--3">
              <p className="px__kick">{kicker}</p>
              <h2 className="px__title">
                {title}
                <br />
                <span className="px__title-hl">{titleAccent}</span>
              </h2>
            </div>

            {/* 4 — closest: a module fragment crossing the frame */}
            <div data-parallax-layer="4" className="px__layer px__layer--4" aria-hidden>
              <svg viewBox="0 0 1200 420" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
                <path d="M60 250 L330 274 L330 410 L60 386 Z" />
                {Array.from({ length: 9 }, (_, c) =>
                  Array.from({ length: 4 }, (_, r) => (
                    <circle key={`${c}${r}`} cx={86 + c * 29} cy={276 + r * 28 + c * 2.3} r="2.4" fill="currentColor" stroke="none" />
                  ))
                )}
                <path d="M900 300 L1160 322 L1160 418 L900 396 Z" opacity=".5" />
              </svg>
            </div>
          </div>
          <div className="px__fade" />
        </div>
      </section>

      {intro && <p className="px__intro">{intro}</p>}
    </div>
  );
}

export default ParallaxHeader;
