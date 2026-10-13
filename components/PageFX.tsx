"use client";

// Apple-style page sequencing: [data-fx] sections form on enter (scrubbed
// against the Lenis glide, transform/opacity only).
//
// REMOVED, "reel snap": a wheel/touch handler used to wait for each gesture to
// settle and then force-glide to the nearest section top ("one swipe, one
// page"). In practice it fought the user's own scrolling and read as the scroll
// stopping at arbitrary points, because the snap targets were every `main > *`
// taller than half a viewport, which is most of them. Scrolling is now plain
// Lenis smooth scroll, which is what it should have been.
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { whenIdle } from "@/lib/idle";

gsap.registerPlugin(ScrollTrigger);

export default function PageFX() {
  useEffect(() => {
    // SPEED: set up after load, when the main thread is idle (lib/idle.ts).
    // Creating a ScrollTrigger per section during load meant a round of
    // layout measurement in the exact window the page was trying to paint.
    // PHONES: no section fade. It changed the opacity of whole full-screen
    // sections on every scroll frame, from JavaScript, which is a great deal
    // of compositing for a subtle effect. On touch the sections are simply
    // there, and scrolling stays on the compositor.
    if (window.matchMedia("(pointer: coarse)").matches) return;

    let mm: gsap.MatchMedia | undefined;
    const cancel = whenIdle(() => {
    mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // PERF + BUGFIX: opacity-only, ENTER-only. The second (exit) tween on
      // the same property made sections dim/vanish while reverse-scrolling, 
      // two scrubbed tweens fighting over autoAlpha. One tween, subtle floor,
      // fully symmetric in both scroll directions.
      document.querySelectorAll<HTMLElement>("[data-fx]").forEach((sec) => {
        gsap.fromTo(
          sec,
          { autoAlpha: 0.45 },
          {
            autoAlpha: 1,
            ease: "power3.out",
            scrollTrigger: { trigger: sec, start: "top 94%", end: "top 48%", scrub: 0.4 },
          }
        );
      });
    });
    }, 2500);
    return () => { cancel(); mm?.revert(); };
  }, []);

  return null;
}
