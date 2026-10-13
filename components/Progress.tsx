"use client";

// SCROLL PROGRESS RAIL — the thin indicator on the right edge.
//
// PERF: the previous version ran its handler on every scroll event and read
// `scrollHeight` / `innerHeight` inside it. Those are layout-forcing reads, and
// with Lenis firing several scroll events per frame the page was doing a forced
// synchronous layout many times a frame. That was visible as stutter on the
// rail and everything animating with it.
//
// Now: the page height is measured once (and on resize / content change via
// ResizeObserver), and the paint is throttled to one rAF per frame. The scroll
// handler itself does no layout reads at all.
import { useEffect, useRef } from "react";

export default function Progress() {
  const fillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fill = fillRef.current;
    if (!fill) return;
    // The rail is not shown on phones (display:none in globals.css), but its
    // handler was still running on every scroll frame there, and reading
    // scrollY forces a layout whenever something on the page has just changed.
    // Nothing to draw, so nothing to listen for.
    if (getComputedStyle(fill.parentElement as HTMLElement).display === "none") return;

    let max = 0;
    let ticking = false;

    // the only place that touches layout
    const measure = () => {
      max = document.documentElement.scrollHeight - window.innerHeight;
    };

    const paint = () => {
      ticking = false;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      fill.style.transform = `scaleY(${p})`;
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(paint);
    };

    const onResize = () => {
      measure();
      paint();
    };

    measure();
    paint();

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    // page height changes as images load and sections reveal, so re-measure
    // instead of trusting the first read.
    const ro = new ResizeObserver(onResize);
    ro.observe(document.documentElement);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      ro.disconnect();
    };
  }, []);

  return (
    <div className="progress-rail" aria-hidden>
      <div ref={fillRef} className="progress-fill" />
    </div>
  );
}
