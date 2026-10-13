"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { whenIdle } from "@/lib/idle";

gsap.registerPlugin(ScrollTrigger);

// The mobile URL bar collapsing/expanding resizes the viewport mid-scroll.
// Without this, ScrollTrigger re-measures every scrubbed animation at that
// moment and they visibly snap. Module scope so it applies on every page,
// including the touch path where the Lenis effect below returns early.
ScrollTrigger.config({ ignoreMobileResize: true });

// HOW PHONES AND TABLETS SCROLL. One word decides it.
//
//   "native"    the device's own scrolling. Runs on the GPU at the screen's
//               full refresh rate (90 / 120 Hz where the phone has it), with
//               the system's own momentum. THIS IS THE SETTING (client
//               direction: it must not be capped).
//   "scripted"  Lenis moves the page from script, 30% slower, with the glide
//               written below. It was built, tested and REJECTED: a page moved
//               by script is drawn at the browser's script rate, and phone
//               browsers hold that to 60 a second (iPhones by design, Android
//               often), so on a 120 Hz screen it looks capped whatever else is
//               done. A slower speed cannot be had without that cap; the
//               system's scroll cannot be scaled. Kept only so the trade can
//               be shown again if asked.
//
// The reason "native" was abandoned once before was jitter in the pinned
// sections when the browser bar slides away. That is fixed at its cause now,
// not by taking the scroll over:
//   - no section is sized in `dvh` any more (Hero, FeatureSheet, the pitch
//     section were, so each one changed height as the bar moved and shoved
//     everything below it mid-scroll); they use `svh`, which never changes
//   - the fixed background layers are `100lvh`, so they never resize either
//   - the zooming image (ScreenReveal) is driven by a CSS scroll timeline on
//     touch, which the GPU runs in step with the scroll itself; it used to be
//     updated from script a frame behind
//   - ScrollTrigger ignores the bar's resize (config above)
const TOUCH_SCROLL = "native" as "native" | "scripted";

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  // Page changes are client-side now (no reload), so Lenis outlives the page.
  // Without this it keeps the PREVIOUS page's scroll target and glides the new
  // page back down to it. On every route change: jump to the top, and let
  // ScrollTrigger re-measure against the new page.
  const pathname = usePathname();
  const firstPath = useRef(true);
  useEffect(() => {
    if (firstPath.current) { firstPath.current = false; return; }   // not on first load
    const l = (window as Window & { __lenis?: Lenis }).__lenis;
    if (l && !window.location.hash) l.scrollTo(0, { immediate: true, force: true });
    const t = window.setTimeout(() => ScrollTrigger.refresh(), 250);
    return () => window.clearTimeout(t);
  }, [pathname]);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const touch = window.matchMedia("(pointer: coarse)").matches;
    // Touch scrolls natively: nothing below runs. See TOUCH_SCROLL above.
    // PREVIEW SWITCH: adding ?scroll=slow to the address runs the scripted,
    // 30% slower mode for that visit only, so the two can be compared on the
    // same phone. Remembered for the tab's session; ?scroll=native clears it.
    let mode = TOUCH_SCROLL;
    try {
      const q = new URLSearchParams(window.location.search).get("scroll");
      if (q === "slow") sessionStorage.setItem("vc-scroll", "scripted");
      if (q === "native") sessionStorage.removeItem("vc-scroll");
      if (sessionStorage.getItem("vc-scroll") === "scripted") mode = "scripted";
    } catch { /* storage blocked: keep the default */ }
    if (touch && mode === "native") return;
    // Desktop smooth scrolling still steps aside for "reduce motion". The
    // phone's slow mode does not: it was asked for explicitly, so it runs.
    if (reduced && !touch) return;

    // ---- the "scripted" touch mode (not in use, see TOUCH_SCROLL) ----
    // THE PHYSICS. Everything is in pixels per millisecond, never per frame,
    // so a 120 Hz phone and a 60 Hz phone travel the same distance.
    //   under the finger   the page follows at once, at SPEED of the finger's
    //                      travel. No easing while touching: full control.
    //   on release         it glides on from the speed the finger left at.
    //                      Distance grows faster than speed (power 1.74, the
    //                      same curve Android uses), so a harder flick goes
    //                      disproportionately further: the faster, the quicker.
    //                      The glide is an exponential decay whose starting
    //                      speed equals the release speed, so there is no jump
    //                      or surge at the moment the finger lifts.
    //   touch again        the page stops dead under the finger (Lenis resets
    //                      on touchstart).
    // SPEED is the one dial: 0.7 = 30% under a phone's native scroll, applied
    // to the tracking and to the glide alike.
    const SPEED = 0.7;
    const GLIDE = 194;        // px travelled after a 1 px/ms release, native Android
    const POWER = 1.74;
    const MAX_V = 7;          // px/ms: a ceiling for a wild flick
    let samples: { t: number; d: number }[] = [];
    let startAt = 0;
    const lenisRef: { current: Lenis | null } = { current: null };
    const onVirtual = ({ event, deltaY }: { event: Event; deltaY: number }): boolean => {
      const lenis = lenisRef.current;
      if (!lenis || !event.type.startsWith("touch")) return true;
      if (event.type === "touchstart") {
        // the touch itself is the first sample (zero travel), so a speed can
        // still be read when the phone delivers the whole flick as one move
        samples = [{ t: event.timeStamp, d: 0 }];
        startAt = lenis.animatedScroll;
        return true;                       // Lenis stops any glide in progress
      }
      if (event.type === "touchmove") {
        samples.push({ t: event.timeStamp, d: deltaY });   // deltaY is already x SPEED
        if (samples.length > 12) samples.shift();
        return true;                       // Lenis moves the page under the finger
      }
      // touchend: our own glide, in place of Lenis' per-frame one
      lenis.isTouching = false;
      const moved = Math.abs(lenis.targetScroll - startAt) > 2;   // a tap, a sideways swipe or a blocked area scrolls nothing
      let recent = samples.filter((s) => event.timeStamp - s.t <= 100);
      // a busy frame can bunch a quick flick into one or two events: if the
      // whole gesture was short, it WAS a flick, so measure all of it
      if (recent.length < 2 && samples.length >= 2 && event.timeStamp - samples[0].t <= 260) recent = samples;
      samples = [];
      if (!moved || recent.length < 2 || lenis.isStopped) return false;
      // measured up to the moment of lifting, so a finger that paused before
      // letting go reads as slow, and the page stays where it was put
      const span = Math.max(16, event.timeStamp - recent[0].t);
      const travelled = recent.slice(1).reduce((a, s) => a + s.d, 0);
      const v = Math.max(-MAX_V, Math.min(MAX_V, travelled / span));   // page px/ms
      if (Math.abs(v) < 0.08) return false;                            // finger was resting: no glide
      // distance from the finger's own speed (v / SPEED), then scaled by SPEED
      const dist = Math.sign(v) * SPEED * GLIDE * Math.abs(v / SPEED) ** POWER;
      // exponential decay that starts at exactly the release speed:
      // time constant = dist / v (ms), and Lenis' lerp is 1 / (60 * seconds)
      const tau = Math.max(120, Math.abs(dist / v));
      lenis.scrollTo(lenis.targetScroll + dist, { programmatic: false, lerp: 1000 / (60 * tau) });
      return false;
    };

    // DESKTOP (mouse wheel / trackpad): Lenis, tuned to follow the hand.
    // wheelMultiplier is 1, so the page travels as far as the wheel asks: turn
    // it faster and it moves faster. (It was 0.5, a deliberate half speed.)
    // lerp 0.12 is the glide: high enough to respond at once, low enough to
    // land softly.
    // SPEED: on desktop, smooth scrolling starts once the page has loaded and
    // the main thread is idle (lib/idle.ts). On touch it starts at once
    // instead: until it does, the phone scrolls natively, and a native scroll
    // is what lets the browser bar move.
    let teardown: (() => void) | undefined;
    const start = () => {
    const lenis = new Lenis(
      touch
        ? { syncTouch: true, touchMultiplier: SPEED, smoothWheel: true, lerp: 0.12, virtualScroll: onVirtual }
        : { lerp: 0.12, wheelMultiplier: 1, smoothWheel: true, syncTouch: false }
    );
    lenisRef.current = lenis;
    (window as Window & { __lenis?: Lenis }).__lenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    // Desktop: no lag smoothing, so scrubbed sections stay locked to the wheel.
    // Touch: if a frame ever stalls (a big image decoding, the video starting)
    // the clock is held back to one frame's worth, so the glide carries on
    // from where it was instead of leaping ahead by the time that was lost.
    if (touch) gsap.ticker.lagSmoothing(250, 33);
    else gsap.ticker.lagSmoothing(0);

    // intercept same-page anchors so Lenis drives them smoothly
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest('a[href^="#"]');
      if (!a) return;
      const el = document.querySelector(a.getAttribute("href")!);
      if (!el) return;
      e.preventDefault();
      lenis.scrollTo(el as HTMLElement, { offset: 0 });
    };
    document.addEventListener("click", onClick);

    teardown = () => {
      gsap.ticker.remove(raf);
      document.removeEventListener("click", onClick);
      delete (window as Window & { __lenis?: Lenis }).__lenis;
      lenisRef.current = null;
      lenis.destroy();
    };
    };
    let cancel = () => {};
    if (touch) start();                 // at once: see SPEED note above
    else cancel = whenIdle(start, 2000);

    return () => { cancel(); teardown?.(); };
  }, []);

  return <>{children}</>;
}
