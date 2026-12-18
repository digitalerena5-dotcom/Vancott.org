"use client";

import { useEffect, useRef } from "react";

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
    // REVEAL, one rule on every device (client direction, Oct 2026): each word
    // lights according to where IT is on the screen. It begins to fade in as
    // it crosses into the bottom 30% of the screen (70% down) and is fully lit
    // by 62% down. The reader's eye is on the line arriving, not on the bottom
    // edge. Previously the whole section shared one progress value spread over
    // its full height, so the last lines only resolved near the bottom chin.
    // Read fresh every frame, no cached measurements: nothing can go stale on
    // a phone when the address bar resizes the screen.
    const section = sectionRef.current!;
    const words = Array.from(section.querySelectorAll<HTMLElement>(".mword"));
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    const START = 0.70, END = 0.62;
    let raf = 0;
    const draw = () => {
      raf = 0;
      const vh = window.innerHeight;
      const sr = section.getBoundingClientRect();
      // only work while the section is anywhere near the screen
      const live = sr.top < vh && sr.bottom > 0;
      section.classList.toggle("mani--live", live);
      if (!live) return;
      // FADE ONLY, no rise (client direction): the words used to start 18px
      // low and lift into place, so unlit lines sat lower than lit ones and
      // the spacing looked uneven mid-scroll. Now every word stays exactly on
      // its line; only its brightness changes.
      for (const w of words) {
        const top = w.getBoundingClientRect().top;
        const x = Math.max(0, Math.min(1, (vh * START - top) / (vh * (START - END))));
        const e = 1 - (1 - x) * (1 - x);
        w.style.opacity = String(0.06 + 0.94 * e);
      }
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(draw); };
    draw();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    // Lenis (desktop smooth scroll) moves the page through window.scrollTo,
    // so the native scroll event above still fires on every frame.
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    // No data-fx and no isolation: this section must not be a stacking context,
    // so its two beds (z-index -2) drop below the site-wide dot matrix (-1)
    // and the type stays above both. See LAYER ORDER in globals.css.
    <section
      ref={sectionRef}
      /* PHONES: sized to its text with 8vh above and below (was a forced
         full screen plus 18vh each end: ~140px of dead space top and bottom).
         DESKTOP keeps a full-screen statement with 12vh padding. */
      className="relative flex flex-col justify-center overflow-hidden px-6 py-[8vh] md:min-h-screen md:px-12 md:py-[12vh] lg:px-20"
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
