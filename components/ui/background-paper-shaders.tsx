"use client";

// Global background: MeshGradient (@paper-design/shaders-react), tuned to the
// VANCOTT brief.
//   • palette: dark, high-saturation blues with a periwinkle highlight, dark
//     enough that text and layouts never merge into it
//   • speed: slow at all times, briefly faster when the user crosses into the
//     next page-sized section
//
// LOADING (the speed fix). The shader used to mount with the page, so a
// full-screen WebGL surface and its library were part of first load on every
// page. Now:
//   1. a static CSS gradient in the same palette paints immediately
//   2. after the page has loaded AND the main thread is idle, the shader code
//      is fetched (it is a separate chunk, no longer in the first-load bundle)
//      and fades in over the still gradient
//   3. on low-power devices, with data-saver on, or under reduced motion, the
//      shader never loads and the still gradient stays
// The look once loaded is unchanged.
import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { whenIdle, isLowPower } from "@/lib/idle";

const MeshGradient = dynamic(
  () => import("@paper-design/shaders-react").then((m) => m.MeshGradient),
  { ssr: false }
);

const IDLE_SPEED = 0.14; // slow, always moving
const PAGE_SPEED = 0.85; // brief surge on page change
const SURGE_MS = 1800;

// Dark saturated navy to royal, with ONE periwinkle contrast pole. Weighting
// the dark end twice keeps the field predominantly deep, so the bright spot
// reads as a highlight and text never merges into the background.
const COLORS = ["#02040f", "#061340", "#0a1f6b", "#1e4dff", "#5f86ff"];

export function BackgroundPaperShaders() {
  const [shader, setShader] = useState(false);   // shader mounted
  const [shown, setShown] = useState(false);     // shader faded in
  const [speed, setSpeed] = useState(IDLE_SPEED);
  const [mobile, setMobile] = useState(false);
  const surgeTimer = useRef<number | undefined>(undefined);
  const pageIdx = useRef(-1);

  // decide whether, and when, to bring the shader in
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (isLowPower()) return;
    // PHONES AND TABLETS GET THE STILL GRADIENT, NOT THE SHADER.
    // A full-screen WebGL surface redrawn every frame competes with scrolling
    // for the same phone GPU. Most of our visitors are on phones and smooth
    // scrolling there matters more than a slowly drifting background that sits
    // behind the content anyway. Same colours, zero per-frame cost.
    if (window.matchMedia("(pointer: coarse)").matches) return;
    setMobile(
      window.matchMedia("(max-width: 767px)").matches ||
        window.matchMedia("(pointer: coarse)").matches
    );
    return whenIdle(() => setShader(true), 3000);
  }, []);

  // once mounted, let it paint a frame before fading it in
  useEffect(() => {
    if (!shader) return;
    const t = window.setTimeout(() => setShown(true), 400);
    return () => window.clearTimeout(t);
  }, [shader]);

  // page-change surge + freeze in background tabs (only while the shader runs)
  useEffect(() => {
    if (!shader) return;

    let tops: number[] = [];
    const measure = () => {
      const vh = window.innerHeight;
      tops = Array.from(document.querySelectorAll<HTMLElement>("main > *"))
        .filter((el) => el.offsetHeight > vh * 0.5)
        .map((el) => Math.round(el.getBoundingClientRect().top + window.scrollY))
        .sort((a, b) => a - b);
    };

    const onScroll = () => {
      if (!tops.length) return;
      const y = window.scrollY + window.innerHeight * 0.5;
      let idx = 0;
      for (let i = 0; i < tops.length; i++) if (tops[i] <= y) idx = i;
      if (idx === pageIdx.current) return; // same page, no surge
      const first = pageIdx.current === -1;
      pageIdx.current = idx;
      if (first) return;
      setSpeed(PAGE_SPEED);
      window.clearTimeout(surgeTimer.current);
      surgeTimer.current = window.setTimeout(() => setSpeed(IDLE_SPEED), SURGE_MS);
    };

    // a full-viewport shader is the most expensive always-on thing here:
    // freeze it whenever the tab is not visible
    const onVisibility = () => setSpeed(document.hidden ? 0 : IDLE_SPEED);
    document.addEventListener("visibilitychange", onVisibility);

    measure();
    onScroll();
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.clearTimeout(surgeTimer.current);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", onScroll);
    };
  }, [shader]);

  return (
    <div className="ambient ambient--static" aria-hidden>
      {shader && (
        <div className="ambient__shader" style={{ opacity: shown ? 1 : 0 }}>
          <MeshGradient
            className="absolute inset-0 h-full w-full"
            colors={COLORS}
            speed={speed}
            distortion={0.85}
            swirl={0.6}
            grainMixer={0.15}
            grainOverlay={0.04}
            // RESOLUTION BUDGET: the shader renders into a buffer of at most
            // this many pixels and the browser scales it up. Invisible on a
            // soft gradient, and fragment work scales linearly with the count.
            //   desktop 1600x1000, mobile 640x400
            minPixelRatio={1}
            maxPixelCount={mobile ? 640 * 400 : 1600 * 1000}
          />
        </div>
      )}
      {/* keeps the centre readable and the corners deep */}
      <div className="ambient__vignette" />
    </div>
  );
}
