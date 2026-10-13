"use client";

// Looping animations only run while they are on screen.
//
// WHY. The site has a dozen always-on loops (the client ribbons, the shimmer
// on two headings, the hero's scroll cue, the buying-guide card, the standee,
// the drifting gradients). A browser keeps every one of them ticking for the
// whole visit, wherever the reader is: traced on a phone profile, each scroll
// frame was recalculating style for ten of them while none was visible, and
// the shimmer (a background-position loop, which cannot run on the GPU) was
// repainting too. On touch the page is scrolled from script, so that work
// comes straight out of the frame budget: it is the difference between
// holding 120 Hz and dropping to 60.
//
// HOW. After the page has settled, every infinite CSS animation is looked up
// once (document.getAnimations) and its element watched. Off screen, the loop
// is paused; a quarter-screen before it comes back, it resumes from where it
// stopped. Nothing is restyled and no selector list has to be kept up to date:
// a new loop added anywhere is picked up automatically.
//
// It only ever resumes what it paused itself, so a loop that is paused on
// purpose in CSS (the orbit on hover) stays paused.
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { whenIdle } from "@/lib/idle";

export default function AnimGate() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof document.getAnimations !== "function" || !("IntersectionObserver" in window)) return;

    const byEl = new Map<Element, Set<Animation>>();
    const pausedByUs = new WeakSet<Animation>();
    const onScreen = new WeakMap<Element, boolean>();

    const apply = (el: Element) => {
      const visible = onScreen.get(el) !== false;
      byEl.get(el)?.forEach((a) => {
        try {
          if (!visible && a.playState === "running") { a.pause(); pausedByUs.add(a); }
          else if (visible && pausedByUs.has(a)) { a.play(); pausedByUs.delete(a); }
        } catch { /* animation already gone */ }
      });
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) { onScreen.set(e.target, e.isIntersecting); apply(e.target); }
      },
      { rootMargin: "25% 0px" }
    );

    const scan = () => {
      for (const a of document.getAnimations()) {
        const effect = a.effect as KeyframeEffect | null;
        const el = effect?.target;
        if (!el || effect.getComputedTiming().iterations !== Infinity) continue;
        let set = byEl.get(el);
        if (!set) { set = new Set(); byEl.set(el, set); io.observe(el); }
        if (!set.has(a)) { set.add(a); apply(el); }
      }
    };

    // once when the page is idle, and again later for anything that mounted
    // or restarted after that (the home page intro ends at about six seconds)
    const cancel = whenIdle(scan, 1500);
    const later = [window.setTimeout(scan, 4000), window.setTimeout(scan, 9000)];

    return () => {
      cancel();
      later.forEach((t) => window.clearTimeout(t));
      io.disconnect();
      // hand every loop back running, so nothing is left frozen
      byEl.forEach((set) => set.forEach((a) => {
        try { if (pausedByUs.has(a)) a.play(); } catch { /* gone */ }
      }));
    };
  }, [pathname]);

  return null;
}
