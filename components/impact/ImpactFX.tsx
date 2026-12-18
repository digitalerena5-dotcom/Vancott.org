"use client";

// THE IMPACT BENTO, ALIVE.
//
// This component is the conductor: it runs the shared clock (eco.ts) that
// every moving part in the grid is drawn from, and the hover light.
//
//   - No intro. Every tile shows its real figures from the first frame, so a
//     fast scroller always reads a complete wall. The motion is a living loop
//     on top: each tile briefly goes out and comes back in on its own cycle,
//     then rests for several seconds.
//   - The clock only advances while the grid is on screen and the tab is
//     visible, and a long frame is capped, so it never jumps or bunches up.
//   - HOVER LIGHT (mouse only): the lamps in a tile light up around the
//     cursor. The cursor position is shared with the Attention eye.
import { useEffect, useRef, type ReactNode } from "react";
import { advance, clock, pointer } from "./eco";

export default function ImpactFX({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const grid = ref.current;
    if (!grid) return;

    // dev only: lets a test step the clock by hand (window.__impAdvance(dt))
    if (process.env.NODE_ENV !== "production")
      (window as Window & { __impAdvance?: (dt: number) => void }).__impAdvance = advance;

    // ---- the clock ----
    let raf = 0, last = 0, onScreen = false;
    const frame = (now: number) => {
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
      last = now;
      advance(dt);
      raf = requestAnimationFrame(frame);
    };
    const play = () => {
      if (raf || !onScreen || document.hidden) return;
      last = 0;
      raf = requestAnimationFrame(frame);
    };
    const pause = () => { cancelAnimationFrame(raf); raf = 0; };
    const io = new IntersectionObserver(([e]) => {
      onScreen = e.isIntersecting;
      if (onScreen) play(); else pause();
    }, { rootMargin: "120px 0px" });
    io.observe(grid);
    const onVis = () => (document.hidden ? pause() : play());
    document.addEventListener("visibilitychange", onVis);

    // ---- hover light + the shared cursor (mouse only) ----
    const offs: (() => void)[] = [];
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      grid.querySelectorAll<HTMLElement>(":scope > .imp-t").forEach((tile) => {
        const move = (e: PointerEvent) => {
          const r = tile.getBoundingClientRect();
          tile.style.setProperty("--mx", `${e.clientX - r.left}px`);
          tile.style.setProperty("--my", `${e.clientY - r.top}px`);
        };
        tile.addEventListener("pointermove", move);
        offs.push(() => tile.removeEventListener("pointermove", move));
      });
      const look = (e: PointerEvent) => { pointer.x = e.clientX; pointer.y = e.clientY; pointer.at = clock.t; };
      window.addEventListener("pointermove", look, { passive: true });
      offs.push(() => window.removeEventListener("pointermove", look));
    }

    return () => {
      pause();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      offs.forEach((f) => f());
    };
  }, []);

  return <div ref={ref} className="imp-grid">{children}</div>;
}
