"use client";

// KINETIC HEADING — display type that rises out of a clipped edge, word by word.
//
// The words sit inside overflow-hidden masks and translate up from 100%, which
// is what actually reads as cinematic — a plain fade does not.
//
// SEO-SAFE: words render as real text immediately; the hidden state is applied
// by JS only, so a crawler or no-JS render sees the full heading. Motion is
// transform + opacity only, and collapses under reduced motion.

import { useEffect, useRef, type CSSProperties, type ElementType } from "react";

export default function KineticHeading({
  text,
  accent,
  as: Tag = "h1",
  className = "",
  delay = 0,
  stagger = 70,
}: {
  text: string;
  accent?: string;
  as?: ElementType;
  className?: string;
  delay?: number;
  stagger?: number;
}) {
  const ref = useRef<HTMLElement>(null);
  // the H1 is the page's first heading: it enters with a CSS-only animation
  const isLoad = Tag === "h1";

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // SPEED: the page's H1 animates in pure CSS from the first paint (see
    // .kh--load in globals.css), so it never waits for JavaScript. This effect
    // used to hide every heading at hydration and then reveal it, which on a
    // slow phone meant the headline appeared only after all scripts had run.
    if (isLoad) return;

    const inners = Array.from(el.querySelectorAll<HTMLElement>(".kw__i"));
    const hide = () =>
      inners.forEach((w, i) => {
        w.style.transform = "translateY(102%) rotate(2deg)";
        w.style.opacity = "0";
        w.style.transition =
          `transform 1.05s var(--ease-expo) ${delay + i * stagger}ms, opacity .6s ease-out ${delay + i * stagger}ms`;
      });
    const show = () =>
      inners.forEach((w) => { w.style.transform = "none"; w.style.opacity = "1"; });

    // Same rule as Reveal: a heading already on screen at load is left alone;
    // one below the fold is hidden (unseen) and rises when it scrolls in.
    let armed = false;
    let t: number | undefined;
    const io = new IntersectionObserver(
      (es) => {
        for (const e of es) {
          if (!armed) {
            armed = true;
            if (e.isIntersecting) { io.disconnect(); return; }
            hide();
            t = window.setTimeout(show, 6000);   // never leave a heading hidden
            continue;
          }
          if (e.isIntersecting) { show(); io.disconnect(); window.clearTimeout(t); }
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -6% 0px" }
    );
    io.observe(el);
    return () => { io.disconnect(); window.clearTimeout(t); };
  }, [delay, stagger, isLoad]);

  // Each word is its own inline-block mask, so nothing separates them in the
  // text unless a real space is emitted. Without it the heading's text content
  // is "LEDscreensinstalledinLahore": one unreadable token to search engines and
  // screen readers. .kw-sp renders that space at zero width (see globals.css),
  // so the visual spacing is unchanged.
  const sp = (k: string) => (
    <span className="kw-sp" key={k}>{" "}</span>
  );
  // `from` continues the word count into the accent, so the CSS stagger
  // (--d, used by .kh--load) runs across the whole heading in reading order.
  const words = (s: string, hl: boolean, from = 0) =>
    s.split(" ").filter(Boolean).flatMap((w, i, all) => {
      const p = hl ? "a" : "t";
      const word = (
        <span className="kw" key={`${p}${i}`}>
          <span
            className="kw__i"
            style={isLoad ? ({ "--d": `${delay + (from + i) * stagger}ms` } as CSSProperties) : undefined}
          >
            {w}
          </span>
        </span>
      );
      return i < all.length - 1 ? [word, sp(`${p}s${i}`)] : [word];
    });
  const textCount = text.split(" ").filter(Boolean).length;

  return (
    <Tag ref={ref} className={`kh ${isLoad ? "kh--load" : ""} ${className}`}>
      {words(text, false)}
      {accent && sp("gap")}
      {accent && <span className="kh-accent">{words(accent, true, textCount)}</span>}
    </Tag>
  );
}
