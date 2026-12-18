"use client";

// Scroll-reveal that is SAFE for a static-export SEO page.
//
// THE RULE (from the impeccable skill): a reveal must ENHANCE an already-visible
// default, never gate content on a class-triggered transition. If the initial
// state is opacity:0 in CSS and the crawler / headless render never fires the
// observer, the content ships blank. So here the element renders fully visible
// from SSR, and the hidden-then-revealed state is applied by JS only — no JS,
// no animation, but the content is always there.
//
// transform + opacity only, unobserves after firing, collapses to instant under
// prefers-reduced-motion.
import { useEffect, useRef, type ElementType, type ReactNode } from "react";

export default function Reveal({
  children,
  delay = 0,
  y = 26,
  as: Tag = "div",
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  as?: ElementType;
  className?: string;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // SPEED: content that is already on screen when the page loads is NEVER
    // hidden. It used to be: this effect set opacity 0 on every Reveal at
    // hydration and faded it back in, so the main paragraph of a page (its
    // largest element) only became visible once all the JavaScript had run,
    // 9 seconds on a slow phone. The first observer callback now decides:
    //   on screen at load  -> leave it alone, it is already painted
    //   below the fold     -> hide it (unseen), reveal when it scrolls in
    let armed = false;
    const hide = () => {
      el.style.opacity = "0";
      el.style.transform = `translateY(${y}px)`;
      el.style.transition = `opacity 0.7s var(--ease-expo) ${delay}ms, transform 0.7s var(--ease-expo) ${delay}ms`;
      // No will-change here: it was set on every hidden block from page load
      // until that block was scrolled to, i.e. dozens of idle GPU layers held
      // for the whole visit. The transition promotes the block by itself for
      // the 0.7s it actually moves.
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!armed) {
            armed = true;
            if (e.isIntersecting) { io.unobserve(el); return; }   // above the fold
            hide();
            continue;
          }
          if (e.isIntersecting) {
            el.style.opacity = "1";
            el.style.transform = "none";
            io.unobserve(el);
          }
        }
      },
      { threshold: 0, rootMargin: "0px 0px -28% 0px" }   // fires as it reaches the bottom 28% of the screen, not the bottom edge
    );
    io.observe(el);
    return () => io.disconnect();
  }, [delay, y]);

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
