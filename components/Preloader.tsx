"use client";

// Intro v4. CSS-driven sequence:
//   0.0, 0.5s   pure black, nothing
//   0.5, 2.15s  a large deep-blue illuminated square pixel blinks 3×
//   2.15s      pixel gone, 1s of black (deliberate beat)
//   3.15s      VANCOTT® fades in. Celias THIN, kerned, centred
//   4.50s      brand fades out
//   4.98s      veil lifts into the landing page
//
// WHY THIS IS NO LONGER JS-TIMED: v3 mounted each phase from a rAF callback.
// While the page hydrates (GSAP, Lenis and the canvas sections all starting)
// the main thread is saturated, so the rAF tick *and* React's re-render were
// both deferred, the brand lockup showed up 1, 5s late and never the same
// twice. Every element now exists from first paint and the timing lives in
// animation-delay (opacity/transform only ⇒ compositor), so the sequence is
// frame-accurate regardless of main-thread load.
//
// JS is left with two jobs, neither of which affects what you see on time:
//   1. arm `intro-done` (the hero line entrance) at the right moment
//   2. unmount the overlay once it is already invisible and click-through
import { useEffect, useState } from "react";

// THE ORIGINAL TIMING, as on the old-domain site. DO NOT SHORTEN: a speed pass
// cut this to 1.4s and the client rejected it. It plays in full on every
// homepage load, on phone, tablet and desktop alike, with no once-per-session
// skip. These must match the delays on .intro2 and its children in globals.css.
const BRAND_OUT_MS = 4980; // veil starts lifting, hero entrance is armed here
const UNMOUNT_MS = 5800;

export default function Preloader() {
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const done = () => document.documentElement.classList.add("intro-done");

    // The intro ALWAYS plays (client direction). It used to be skipped when
    // the device reported "reduce motion", which some phones report in power
    // saving without the owner having chosen it.

    // Wall-clock deadlines, not chained delays: if the thread stalls, these
    // fire late but never drift relative to each other, and the CSS sequence
    // has already played correctly on the compositor either way.
    const start = performance.now();
    const armAt = window.setTimeout(done, BRAND_OUT_MS);
    const killAt = window.setTimeout(
      () => setGone(true),
      Math.max(0, UNMOUNT_MS - (performance.now() - start))
    );

    // Safety net: if the tab was backgrounded (timers throttled) and the user
    // returns after the intro should have finished, resolve immediately.
    const onVisible = () => {
      if (!document.hidden && performance.now() - start >= UNMOUNT_MS) {
        done();
        setGone(true);
      }
    };
    document.addEventListener("visibilitychange", onVisible);

    return () => {
      window.clearTimeout(armAt);
      window.clearTimeout(killAt);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, []);

  if (gone) return null;

  return (
    <div className="intro2" aria-hidden>
      <div className="intro2__pixel" />
      <p className="intro2__brand">
        VANCOTT<sup>®</sup>
      </p>
    </div>
  );
}
