"use client";

// Expandable install gallery + lightbox.
//
// PERF: previously the second (and last) framer-motion consumer on the page.
// Every animation here is a flex/opacity/transform tween, all of which CSS
// transitions do natively, so the library bought nothing at ~40kB. The
// lightbox exit is driven by a short `closing` state so the fade-out still
// plays before unmount, which is the one thing AnimatePresence was providing.
import React, { useCallback, useEffect, useRef, useState } from "react";

interface ExpandableGalleryProps {
  images: string[];
  className?: string;
  /**
   * How wide the hovered panel grows, as flex-grow relative to a collapsed
   * neighbour. The install photos are landscape (~2:1), so a small expansion
   * still shows only a sliver, this needs to be high enough that the hovered
   * panel reaches its full frame. 9 ≈ the hovered image filling most of the row.
   */
  maxExpansion?: number;
}

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

const ExpandableGallery: React.FC<ExpandableGalleryProps> = ({
  images,
  className = "",
  maxExpansion = 9,
}) => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [closing, setClosing] = useState(false);
  const [entered, setEntered] = useState(false);
  const closeTimer = useRef<number | null>(null);

  const open = (i: number) => {
    setSelectedIndex(i);
    setClosing(false);
    setEntered(false);
    // next frame → transition from the initial (faded/scaled) state
    requestAnimationFrame(() => requestAnimationFrame(() => setEntered(true)));
  };

  const closeImage = useCallback(() => {
    setClosing(true);
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => {
      setSelectedIndex(null);
      setClosing(false);
    }, 220);
  }, []);

  const goToNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedIndex !== null) setSelectedIndex((selectedIndex + 1) % images.length);
  };
  const goToPrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedIndex !== null)
      setSelectedIndex((selectedIndex - 1 + images.length) % images.length);
  };

  // keyboard support for the lightbox: Escape closes, arrows navigate
  useEffect(() => {
    if (selectedIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeImage();
      else if (e.key === "ArrowRight")
        setSelectedIndex((i) => (i === null ? i : (i + 1) % images.length));
      else if (e.key === "ArrowLeft")
        setSelectedIndex((i) => (i === null ? i : (i - 1 + images.length) % images.length));
    };
    window.addEventListener("keydown", onKey);
    // stop the page scrolling behind the overlay
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    // the smooth-scroll engine moves the page itself, so it has to be told too
    const lenis = (window as Window & { __lenis?: { stop(): void; start(): void } }).__lenis;
    lenis?.stop();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
      lenis?.start();
    };
  }, [selectedIndex, images.length, closeImage]);

  useEffect(
    () => () => {
      if (closeTimer.current) window.clearTimeout(closeTimer.current);
    },
    []
  );

  const shown = entered && !closing;

  return (
    <div className={className}>
      {/* DESKTOP, the expandable strip. Hovering a panel opens it to
          `maxExpansion` while its neighbours collapse, so the hovered install
          reaches (near) full frame instead of staying a sliver.
          Hidden on touch/small screens: a hover-driven strip has no affordance
          there and each panel would be ~40px wide. */}
      <div className="hidden h-[clamp(18rem,54vh,32rem)] w-full gap-2 md:flex">
        {images.map((image, index) => (
          <button
            key={index}
            type="button"
            aria-label={`View VANCOTT install ${index + 1} full size`}
            className="relative cursor-pointer overflow-hidden rounded-md outline-none focus-visible:ring-2 focus-visible:ring-[#60A5C2] motion-reduce:transition-none"
            style={{
              flex: hoveredIndex === null ? 1 : hoveredIndex === index ? maxExpansion : 0.5,
              transition: `flex 550ms ${EASE}`,
            }}
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
            onFocus={() => setHoveredIndex(index)}
            onBlur={() => setHoveredIndex(null)}
            onClick={() => open(index)}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={image}
              alt={`VANCOTT LED install ${index + 1}`}
              loading="lazy"
              className="h-full w-full object-cover"
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-black motion-reduce:transition-none"
              style={{
                opacity: hoveredIndex === index ? 0 : 0.35,
                transition: "opacity 300ms ease",
              }}
            />
          </button>
        ))}
      </div>

      {/* MOBILE, same photos, tappable, at a readable landscape aspect. */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:hidden">
        {images.map((image, index) => (
          <button
            key={index}
            type="button"
            aria-label={`View VANCOTT install ${index + 1} full size`}
            className="relative aspect-[16/10] cursor-pointer overflow-hidden rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-[#60A5C2]"
            onClick={() => open(index)}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={image}
              alt={`VANCOTT LED install ${index + 1}`}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </button>
        ))}
      </div>

      {selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`VANCOTT install ${selectedIndex + 1} of ${images.length}`}
          /* z-[150]: above the top bar (82) and the left contact tab (84),
             which sat on top of the Previous arrow */
          className="fixed inset-0 z-[150] flex items-center justify-center bg-black/95 p-4 motion-reduce:transition-none"
          style={{ opacity: shown ? 1 : 0, transition: "opacity 220ms ease" }}
          onClick={closeImage}
        >
          <button
            className="absolute right-4 top-4 z-10 text-white/80 outline-none transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-[#60A5C2]"
            onClick={closeImage}
            aria-label="Close"
          >
            <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {images.length > 1 && (
            <button
              className="absolute left-4 z-10 text-white/80 outline-none transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-[#60A5C2]"
              onClick={goToPrev}
              data-haptic="select"
              aria-label="Previous image"
            >
              <svg className="h-10 w-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
          )}

          <div
            className="relative flex max-h-[82vh] max-w-[92vw] items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              key={selectedIndex}
              src={images[selectedIndex]}
              alt={`VANCOTT LED install ${selectedIndex + 1}`}
              /* limit directly on the image so tall shots can never spill past
                 the viewport / bottom counter, object-contain keeps aspect */
              className="h-auto max-h-[82vh] w-auto max-w-[92vw] rounded-md object-contain motion-reduce:transition-none"
              style={{
                opacity: shown ? 1 : 0,
                transform: shown ? "scale(1)" : "scale(0.8)",
                transition: `opacity 300ms ease, transform 300ms ${EASE}`,
              }}
            />
          </div>

          {images.length > 1 && (
            <button
              className="absolute right-4 z-10 text-white/80 outline-none transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-[#60A5C2]"
              onClick={goToNext}
              data-haptic="select"
              aria-label="Next image"
            >
              <svg className="h-10 w-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          )}

          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-md bg-white/10 px-4 py-2 text-sm text-white">
            {selectedIndex + 1} / {images.length}
          </div>
        </div>
      )}
    </div>
  );
};

export default ExpandableGallery;
export { ExpandableGallery };
