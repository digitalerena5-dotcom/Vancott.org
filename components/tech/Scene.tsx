"use client";

// One reusable scene. Every specification uses it, so the visual language is
// identical across the page and the direction can be re-skinned in CSS without
// touching thirteen components.
//
// Reveal order (brief §21): construction geometry -> body -> traces -> signal
// -> dimensions -> typography. The animation explains the engineering.
//
// Default state is DRAWN. The hidden state is applied by GSAP only, so a
// crawler or no-JS render never ships blank art.

import { useEffect, useRef, type ReactNode } from "react";

export type SceneProps = {
  chapter?: string;
  value: string;
  unit?: string;
  qual?: string;
  label: string;
  note?: string;
  art: ReactNode;
  /** flip the composition so the column never settles into a rhythm */
  mirror?: boolean;
};

export default function Scene({ chapter, value, unit, qual, label, note, art, mirror }: SceneProps) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const cleanup: (() => void)[] = [];

    // The draw is CSS, not a JS tween. rAF-driven libraries stall whenever the
    // page isn't compositing (hidden tab, background render), which would leave
    // the art hidden; a CSS transition still resolves. pathLength="1" normalises
    // every shape so the draw is a plain dashoffset 1 -> 0 with no measuring.
    const TIER: [string, number][] = [
      [".t-back", 0], [".t-geo", 260], [".t-sub", 420],
      [".t-trace", 620], [".t-w1", 620], [".t-rain", 620], [".t-arc", 620], [".t-needle", 700],
      [".t-hot", 820], [".t-px", 860], [".t-dim", 1050],
    ];
    for (const [sel, base] of TIER) {
      el.querySelectorAll<SVGElement>(sel).forEach((p, i) => {
        p.setAttribute("pathLength", "1");
        p.style.transitionDelay = `${base + i * 14}ms`;
      });
    }
    el.querySelectorAll<HTMLElement>(".t-type").forEach((t, i) => {
      t.style.transitionDelay = `${1150 + i * 90}ms`;
    });

    el.classList.add("is-armed");
    let played = false;
    const play = () => { if (!played) { played = true; el.classList.add("is-in"); } };

    if (el.getBoundingClientRect().top < window.innerHeight * 0.9) {
      requestAnimationFrame(() => requestAnimationFrame(play));
    } else {
      const io = new IntersectionObserver(
        (es) => { for (const e of es) if (e.isIntersecting) { play(); io.disconnect(); } },
        { threshold: 0.18, rootMargin: "0px 0px -6% 0px" }
      );
      io.observe(el);
      cleanup.push(() => io.disconnect());
      const t = window.setTimeout(play, 5000);   // never ship blank art
      cleanup.push(() => window.clearTimeout(t));
    }
    return () => { cleanup.forEach((f) => f()); };
  }, []);

  return (
    <section className={`t-scene${mirror ? " t-scene--m" : ""}`} ref={root}>
      <div className="t-art">{art}</div>

      <div className="t-copy">
        {chapter && <p className="t-chapter t-type">{chapter}</p>}
        {qual && <p className="t-qual t-type">{qual}</p>}
        <p className="t-fig t-type">
          <span className="t-num">{value}</span>
          {unit && <span className="t-unit">{unit}</span>}
        </p>
        {/* connector: typography physically tied to the object it describes */}
        <span className="t-connect t-type" aria-hidden />
        <h2 className="t-label t-type">{label}</h2>
        {note && <p className="t-note t-type">{note}</p>}
      </div>
    </section>
  );
}
