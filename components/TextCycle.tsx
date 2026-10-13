"use client";

// Native word-cycler (covers the animated-text-cycle / text-loop requests,
// Celias + brand, no framer dep). Rotates a list of words with a blur-rise
// swap. Measures each word so surrounding text doesn't jump.
import { useEffect, useRef, useState } from "react";

export default function TextCycle({
  words,
  interval = 2100,
  className = "",
}: {
  words: string[];
  interval?: number;
  className?: string;
}) {
  const [i, setI] = useState(0);
  const [w, setW] = useState<number | "auto">("auto");
  const measureRef = useRef<HTMLSpanElement>(null);
  const rootRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Only cycles while it is on screen. It used to run for the whole visit,
    // and each swap re-lays-out the line (the width follows the word), so the
    // hero was costing layout work while the reader was five screens below it.
    let t: number | undefined;
    const io = new IntersectionObserver(([e]) => {
      window.clearInterval(t);
      t = e.isIntersecting
        ? window.setInterval(() => setI((p) => (p + 1) % words.length), interval)
        : undefined;
    });
    if (rootRef.current) io.observe(rootRef.current);
    return () => { io.disconnect(); window.clearInterval(t); };
  }, [words.length, interval]);

  useEffect(() => {
    if (measureRef.current) setW(measureRef.current.offsetWidth);
  }, [i]);

  return (
    <span
      ref={rootRef}
      className={`relative inline-flex overflow-hidden align-baseline ${className}`}
      style={{ width: w, transition: "width 0.5s var(--ease-expo)" }}
    >
      {/* hidden measurer */}
      <span ref={measureRef} className="invisible whitespace-nowrap" aria-hidden>
        {words[i]}
      </span>
      {/* A11Y: was `text-brand` (#1E4DFF), which measured 3.49:1 on the dark
          hero at 14px, below the 4.5:1 WCAG AA minimum for body text.
          blue-400 (#A9C6F7) is the same accent used for hud labels site-wide
          and measures ~11.7:1. Animation and timing are unchanged. */}
      <span key={i} className="tc-word absolute left-0 whitespace-nowrap text-blue-400">
        {words[i]}
      </span>
    </span>
  );
}
