"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// One sentence per line, no full stops (client direction). The break replaces
// the punctuation: each statement starts on its own line rather than running
// on after the previous one. Type size, weight and kerning are unchanged, the
// line box is the only thing that moved.
//
// THE LINE BREAKS ARE FIXED (client-specified, identical on desktop and
// phone). These ten lines are set exactly as written and never re-wrap; the
// type scales with the viewport instead (see .h-giant in globals.css).
//
// PORTRAIT (phones, tablets held upright). Ten lines of up to 23 characters
// only fit a 390px screen at about 22px, which read as a paragraph, not as
// this section. So on a portrait screen the type is set as large as it is on
// the web, and a line that is too long for that takes a SECOND ROW inside
// itself. The ten lines are untouched: each still starts on its own line, in
// the same order, with a gap between lines and none inside one. Where a line
// folds is written here ("|"), not left to the browser, so it is the same on
// every phone. On landscape and desktop the "|" does nothing.
const LINES = [
  "Since 2001 we",
  "have owned",
  "Pakistan's|skylines",
  "Billboards|taught us",
  "scale",
  "LED taught|us light",
  "In-house|software made",
  "it turn-key",
  "Today we turn|buildings",
  "into|broadcasts",
];
// screen-reader label: the five sentences, read as sentences
const TEXT =
  "Since 2001 we have owned Pakistan's skylines. Billboards taught us scale. LED taught us light. In-house software made it turn-key. Today we turn buildings into broadcasts.";

export default function Manifesto() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    // TOUCH: the reveal is driven directly from the scroll position, read
    // fresh on every frame. No ScrollTrigger, no cached measurements, no
    // media-query gate: nothing that can be stale or switched off on a phone.
    // Same motion as the desktop tween below (fade 0.06 -> 1, rise 18px,
    // word after word, eased out), over the same stretch of scroll.
    if (window.matchMedia("(pointer: coarse)").matches) {
      const section = sectionRef.current!;
      const words = Array.from(section.querySelectorAll<HTMLElement>(".mword"));
      const STAGGER = 0.085, DUR = 0.5;
      const total = DUR + STAGGER * (words.length - 1);
      let raf = 0;
      let last = -1;
      const draw = () => {
        raf = 0;
        const r = section.getBoundingClientRect();
        const vh = window.innerHeight;
        // starts when the section's top reaches 72% down the screen,
        // ends when its bottom reaches 55%
        const p = Math.max(0, Math.min(1, (vh * 0.72 - r.top) / Math.max(1, r.height + vh * 0.17)));
        if (p === last) return;
        last = p;
        section.classList.toggle("mani--live", p > 0 && p < 1);
        const time = p * total;
        for (let i = 0; i < words.length; i++) {
          const x = Math.max(0, Math.min(1, (time - i * STAGGER) / DUR));
          const e = 1 - (1 - x) * (1 - x);
          words[i].style.opacity = String(0.06 + 0.94 * e);
          words[i].style.transform = e >= 1 ? "none" : `translate3d(0,${(18 * (1 - e)).toFixed(2)}px,0)`;
        }
      };
      const onScroll = () => { if (!raf) raf = requestAnimationFrame(draw); };
      draw();
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll);
      return () => {
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onScroll);
        if (raf) cancelAnimationFrame(raf);
      };
    }

    const mm = gsap.matchMedia();
    mm.add("all", () => {
      // words rise + resolve rather than just fading, reads as a reveal
      gsap.fromTo(
        sectionRef.current!.querySelectorAll(".mword"),
        // PERF: no filter here. Scrubbing blur() on 26 text nodes forces a
        // re-rasterise every scroll frame and was a major jitter source. The
        // rise + fade reads the same and stays on the compositor.
        { opacity: 0.06, y: 18 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.085, // slower cadence, let the line land
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 72%",
            end: "bottom 55%",
            scrub: true,
            // While the section is being scrolled, each word gets its own GPU
            // layer (.mani--live in globals.css), so the fade and rise are
            // compositor work and the text is not repainted every frame.
            // Dropped again the moment the section leaves.
            onToggle: (self) => sectionRef.current?.classList.toggle("mani--live", self.isActive),
          },
        }
      );
    });
    return () => mm.revert();
  }, []);

  return (
    // No data-fx and no isolation: this section must not be a stacking context,
    // so its two beds (z-index -2) drop below the site-wide dot matrix (-1)
    // and the type stays above both. See LAYER ORDER in globals.css.
    <section
      ref={sectionRef}
      className="relative flex min-h-screen flex-col justify-center overflow-hidden px-6 py-[18vh] md:px-12 lg:px-20"
    >
      {/* deep black/navy bed, kills the light-blue wash */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          zIndex: -2,
          background:
            "radial-gradient(120% 90% at 50% 35%, rgba(6,14,34,0.85) 0%, rgba(2,4,10,0.96) 55%, #000 100%)",
        }}
      />
      {/* enhanced bottom fade, deeper, taller opacity ramp into black */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[45vh]"
        style={{
          zIndex: -2,
          background:
            "linear-gradient(to top, #000 0%, rgba(0,0,0,0.92) 22%, rgba(0,0,0,0.65) 48%, rgba(0,0,0,0.28) 72%, transparent 100%)",
        }}
      />
      <h2 className="h-display h-giant relative z-10" aria-label={TEXT}>
        {LINES.map((line, li) => (
          <span key={li} className="mline" aria-hidden>
            {/* The space sits BETWEEN the word spans, never inside one. .mword
                is inline-block, and a trailing space inside an inline-block
                is collapsed, which is what glued this into "SINCE2001WE". */}
            {line.split("|").flatMap((row, ri, rows) => {
              const words = row.split(" ").flatMap((w, i, all) => {
                const word = <span key={`r${ri}w${i}`} className="mword">{w}</span>;
                return i < all.length - 1 ? [word, " "] : [word];
              });
              // between two rows of one line: a space everywhere, plus a
              // break that only exists on portrait screens (.mbr)
              return ri < rows.length - 1 ? [...words, " ", <br key={`b${ri}`} className="mbr" />] : words;
            })}
          </span>
        ))}
      </h2>
    </section>
  );
}
