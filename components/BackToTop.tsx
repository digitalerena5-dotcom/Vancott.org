"use client";

// Back to top, the interactive hover button (text slides out, arrow variant
// slides in, brand dot floods the pill). Appears after the first page.
import { useEffect, useState } from "react";
import { InteractiveHoverButton } from "@/components/ui/interactive-hover-button";
import type Lenis from "lenis";

export default function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    // show ONLY while scrolling UP (and past the first screen), not on the way
    // down. 2px deadzone so tiny jitters don't toggle it.
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setShow(y < lastY - 2 && y > window.innerHeight * 0.9);
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toTop = () => {
    const lenis = (window as Window & { __lenis?: Lenis }).__lenis;
    if (lenis) lenis.scrollTo(0, { duration: 1.4 });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className={`to-top ${show ? "to-top--show" : ""}`}>
      <InteractiveHoverButton
        text="Back to the top"
        direction="up"
        onClick={toTop}
        className="w-60 origin-bottom-right scale-[0.65] !font-thin !tracking-[0.18em]"
        style={{ fontWeight: 200 }}
      />
    </div>
  );
}
