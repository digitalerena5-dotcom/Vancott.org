"use client";

// Text scramble (native build of the 21st.dev text-scramble pattern):
// glyphs cycle through LED-noise characters and settle left-to-right when the
// element first enters view. Server renders the final text. SEO-safe.
import { useEffect, useRef } from "react";

const GLYPHS = "▮▯▓░<>_/\\|=+*#01";

export default function Scramble({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current!;
    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        // 1500ms meant the first line a visitor read was noise for a second
        // and a half. 850 keeps the LED-decode effect and gets out of the way.
        const dur = 850;
        const tick = (t: number) => {
          const p = Math.min(1, (t - t0) / dur);
          const settled = Math.floor(p * text.length);
          el.textContent =
            text.slice(0, settled) +
            text
              .slice(settled)
              .split("")
              .map((c) => (c === " " ? " " : GLYPHS[(Math.random() * GLYPHS.length) | 0]))
              .join("");
          if (p < 1) raf = requestAnimationFrame(tick);
          else el.textContent = text;
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.6 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [text]);

  return (
    <span ref={ref} className={className} aria-label={text}>
      {text}
    </span>
  );
}
