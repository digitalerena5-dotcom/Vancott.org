"use client";

// Own page: the LED-hall render inside a framed screen that expands past the
// viewport edges as you scroll, the page becomes the screen. No text on top.
import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ScreenReveal() {
  const sectionRef = useRef<HTMLElement>(null);
  const screenRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("all", () => {
      const section = sectionRef.current!;
      const screen = screenRef.current!;
      const isTouch = window.matchMedia("(pointer: coarse)").matches;

      // TOUCH, where the browser supports it: the zoom is a CSS scroll
      // timeline (.sr in globals.css), not this script. Phones scroll on the
      // GPU; anything script sets in response arrives a frame or more later,
      // and on a pinned, zooming image that lag is visible as a wobble. A
      // scroll timeline is run by the GPU together with the scroll, so the
      // two cannot drift, at whatever rate the screen refreshes.
      //
      // IT IS NOT TRUSTED BLINDLY. "The browser says it supports scroll
      // timelines" is not the same as "this zoom is working": browsers
      // differ in the details. So the result is CHECKED, twice:
      //   at load     the image must be at the scale its scroll position calls for
      //   mid-zoom    the first time the reader is inside the pinned stretch,
      //               the scale is compared with the scroll again
      // If either check fails, the CSS version is switched off (.sr--js) and
      // the scripted zoom below takes over on the spot. The zoom can lag a
      // frame that way, but it can never be missing.
      const cssZoomSupported =
        isTouch && typeof CSS !== "undefined" && CSS.supports("animation-timeline: view()");
      const idealScale = () => {
        const pinned = section.firstElementChild as HTMLElement;
        const span = Math.max(1, section.offsetHeight - pinned.offsetHeight);
        const t = Math.max(0, Math.min(1, -section.getBoundingClientRect().top / span));
        return { t, scale: 0.66 + (1.04 - 0.66) * t };
      };
      const cssZoomIsRight = (tolerance: number) => {
        const m = new DOMMatrixReadOnly(getComputedStyle(screen).transform);
        return Math.abs(m.a - idealScale().scale) <= tolerance;
      };
      let scripted = false;
      let stopWatching = () => {};
      // declared HERE, before the branch below can call scriptedZoom():
      // declared after it, a phone without the CSS zoom hit it before it
      // existed and the whole page crashed
      let stopDirect = () => {};
      if (cssZoomSupported && cssZoomIsRight(0.03)) {
        const watch = () => {
          const { t } = idealScale();
          if (t < 0.15 || t > 0.85) return;          // only meaningful mid-zoom
          stopWatching();
          if (!cssZoomIsRight(0.08)) { section.classList.add("sr--js"); scriptedZoom(); }
        };
        window.addEventListener("scroll", watch, { passive: true });
        stopWatching = () => window.removeEventListener("scroll", watch);
      } else {
        if (cssZoomSupported) section.classList.add("sr--js");
        scriptedZoom();
      }

      // TOUCH FALLBACK: set straight from the scroll position on every frame.
      // No ScrollTrigger and no cached measurements, so there is nothing to
      // go stale on a phone.
      function directZoom() {
        const glow = glowRef.current;
        screen.style.borderRadius = "22px";
        let raf = 0;
        const draw = () => {
          raf = 0;
          const { t, scale } = idealScale();
          screen.style.transform = `scale(${scale.toFixed(4)})`;
          if (glow) glow.style.opacity = String(0.3 + 0.55 * t);
        };
        const onScroll = () => { if (!raf) raf = requestAnimationFrame(draw); };
        draw();
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll);
        stopDirect = () => {
          window.removeEventListener("scroll", onScroll);
          window.removeEventListener("resize", onScroll);
          if (raf) cancelAnimationFrame(raf);
        };
      }

      function scriptedZoom() {
      if (scripted) return;
      scripted = true;
      if (isTouch) { directZoom(); return; }
      // END THE ANIMATION EXACTLY WHERE THE STICKY RELEASES.
      // A sticky child stops sticking after you scroll (sectionHeight -
      // stickyHeight). The old end, "bottom bottom", assumed that equals
      // (sectionHeight - viewportHeight) — only true if the sticky is exactly
      // one viewport tall. On mobile it never is (the URL bar makes dvh/lvh/svh
      // all differ from the live viewport), so the sticky let go a little
      // BEFORE the zoom finished: in that gap the image scrolled up and the
      // next section showed underneath as a "chin", then snapped = jitter.
      // Measuring both elements ties the two events together exactly, in any
      // URL-bar state. invalidateOnRefresh re-measures on real layout changes.
      const sticky = section.firstElementChild as HTMLElement;
      const st = {
        trigger: sectionRef.current,
        start: "top top",
        end: () =>
          `+=${Math.max(1, sectionRef.current!.offsetHeight - sticky.offsetHeight)}`,
        // scrub:true, NOT a number. A numeric scrub smooths the tween by that
        // many seconds, so the scale keeps catching up AFTER the sticky has
        // released — the image is still under-scaled while it is already
        // scrolling away, which is the chin, and the catch-up is the snap.
        // Matching the end to the release point (above) only works if the tween
        // has no lag of its own. On desktop Lenis already smooths the scroll, so
        // nothing is lost; on mobile there is no Lenis and this now tracks the
        // real scroll position exactly.
        scrub: true,
        invalidateOnRefresh: true,
      };
      // TOUCH: scale only. Animating the corner radius repaints the whole
      // full-screen image on every scroll frame; the scale alone is moved by
      // the GPU. The corners stay rounded and simply leave the screen as the
      // image grows past it (at 1.04 they are outside the viewport).
      const touch = isTouch;
      if (touch) gsap.set(screenRef.current, { borderRadius: 22 });
      gsap.fromTo(
        screenRef.current,
        touch ? { scale: 0.66 } : { scale: 0.66, borderRadius: 22 },
        touch
          ? { scale: 1.04, ease: "none", scrollTrigger: st }
          : { scale: 1.04, borderRadius: 0, ease: "none", scrollTrigger: st }
      );
      gsap.fromTo(glowRef.current, { opacity: 0.3 }, { opacity: 0.85, ease: "none", scrollTrigger: st });
      }

      return () => { stopWatching(); stopDirect(); section.classList.remove("sr--js"); };
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={sectionRef} className="sr relative h-[180vh]">
      {/* 102lvh, deliberately TALLER than the viewport.
          `lvh` is the screen height with the mobile URL bar hidden, i.e. the
          largest the viewport ever gets, and unlike `dvh` it is a FIXED value
          so it never resizes mid-scroll (that resizing was the jitter). The
          extra 2% guarantees the box is never shorter than the visible screen
          in ANY URL-bar state, so the next section can never appear as a chin
          when the sticky releases. The overflow is clipped and the image is
          object-cover, so the extra height is invisible.
          h-[...], not min-h-[...]: the h-full image below needs a definite
          parent height or it collapses to 0. */}
      <div className="sticky top-0 h-[102lvh] overflow-hidden">
        <div
          ref={glowRef}
          className="sr__glow pointer-events-none absolute left-1/2 top-1/2 h-[72vh] w-[82vw] -translate-x-1/2 -translate-y-1/2"
          style={{ background: "radial-gradient(closest-side, rgba(30,77,255,0.5), transparent 75%)" }}
        />
        <div ref={screenRef} className="sr__screen relative h-full w-full overflow-hidden will-change-transform">
          {/* portrait auditorium render on phones, landscape above 768px */}
          <picture>
            <source media="(max-width: 767px)" type="image/avif" srcSet="/bg/led-hall-portrait.avif" />
            <source media="(max-width: 767px)" type="image/webp" srcSet="/bg/led-hall-portrait.webp" />
            <source media="(max-width: 767px)" srcSet="/bg/led-hall-portrait.jpg" />
            <source type="image/avif" srcSet="/bg/led-hall.avif" />
            <source type="image/webp" srcSet="/bg/led-hall.webp" />
            <img
              src="/bg/led-hall.jpg"
              alt="A VANCOTT LED wall lighting a full auditorium"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </picture>
          <div className="absolute inset-0 bg-void/25" />
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-void to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-void to-transparent" />
      </div>
    </section>
  );
}
