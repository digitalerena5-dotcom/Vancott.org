"use client";

// Word-by-word kinetic heading: each word rises out of its own clip line
// when the element enters the viewport. Server-rendered spans, no DOM
// mutation, hydration-safe.
import { createElement, useEffect, useRef } from "react";

type Props = {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p";
};

export default function Kinetic({ text, className = "", as = "h2" }: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current!;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add("kin-in");
          io.disconnect();
        }
      },
      // same trigger line as every other reveal: the bottom 28% of the screen
      { threshold: 0, rootMargin: "0px 0px -28% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const words = text.split(" ");
  return createElement(
    as,
    { ref, className: `kin ${className}`, "aria-label": text },
    words.map((w, i) => (
      <span key={i} className="kin-w" aria-hidden>
        <span className="kin-wi" style={{ transitionDelay: `${i * 70}ms` }}>
          {w}
        </span>
        {i < words.length - 1 ? " " : ""}
      </span>
    ))
  );
}
