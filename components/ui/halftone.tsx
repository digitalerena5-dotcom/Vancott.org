"use client";

// HALFTONE — renders an image as an LED pixel matrix.
//
// WHY THIS IS THE RIGHT MOTIF: an LED wall IS a physical halftone renderer.
// Sampling a photograph's luminance and drawing it back as a grid of sized
// dots is literally what the product does, so it is the most on-brand image
// treatment available to this site.
//
// It also resolves a content constraint: photographs of client sites need
// written permission and the brand rules bar fake product photography.
// Halftone abstracts a photo into pixels — it reads as a branded graphic
// rather than a literal photograph.
//
// PERF: renders ONCE to a canvas after the image decodes, then never again
// except on resize (debounced). No rAF loop. Decorative, so aria-hidden with
// the meaning carried by a real caption in the markup.

import { useEffect, useRef } from "react";

export type HalftoneProps = {
  src: string;
  /** spacing between dot centres, in CSS px */
  cell?: number;
  /** 0..1 — dot radius as a fraction of the cell at full brightness */
  maxScale?: number;
  /** "dot" = filled circles, "ring" = outlined circles (editorial look) */
  shape?: "dot" | "ring";
  /** invert luminance mapping (bright areas become small dots) */
  invert?: boolean;
  /** <1 lifts midtones. Applied after auto-levels. */
  gamma?: number;
  /** floor so dark regions still show a faint dot rather than nothing */
  floor?: number;
  color?: string;
  background?: string;
  className?: string;
  /** aspect ratio box, e.g. 16/9 */
  ratio?: number;
};

export default function Halftone({
  src,
  cell = 9,
  maxScale = 0.46,
  shape = "dot",
  invert = false,
  gamma = 0.72,
  floor = 0.1,
  color = "#5f86ff",
  background = "transparent",
  className = "",
  ratio = 16 / 9,
}: HalftoneProps) {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = wrap.current, cv = canvas.current;
    if (!el || !cv) return;
    let cancelled = false;

    const img = new Image();
    img.crossOrigin = "anonymous";

    const draw = () => {
      if (cancelled || !img.complete || !img.naturalWidth) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = el.clientWidth;
      const h = Math.round(w / ratio);
      if (!w) return;

      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
      cv.style.width = `${w}px`;
      cv.style.height = `${h}px`;

      const ctx = cv.getContext("2d");
      if (!ctx) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      if (background !== "transparent") {
        ctx.fillStyle = background;
        ctx.fillRect(0, 0, w, h);
      }

      // sample the source at grid resolution using an offscreen canvas
      const cols = Math.ceil(w / cell);
      const rows = Math.ceil(h / cell);
      const off = document.createElement("canvas");
      off.width = cols; off.height = rows;
      const octx = off.getContext("2d", { willReadFrequently: true });
      if (!octx) return;

      // cover-fit the source into the grid
      const sAspect = img.naturalWidth / img.naturalHeight;
      const dAspect = cols / rows;
      let sw = img.naturalWidth, sh = img.naturalHeight, sx = 0, sy = 0;
      if (sAspect > dAspect) { sw = sh * dAspect; sx = (img.naturalWidth - sw) / 2; }
      else { sh = sw / dAspect; sy = (img.naturalHeight - sh) / 2; }
      octx.drawImage(img, sx, sy, sw, sh, 0, 0, cols, rows);

      let data: Uint8ClampedArray;
      try { data = octx.getImageData(0, 0, cols, rows).data; }
      catch { return; }   // tainted canvas — fail silently, alt text still present

      // AUTO-LEVELS. Source photographs are often mostly dark, which maps every
      // dot to near-zero radius and renders an invisible grid. Measure this
      // image's real luma range and stretch it, so the treatment works on any
      // source without hand-tuning per photo.
      let lo = 1, hi = 0;
      const luma = new Float32Array(cols * rows);
      for (let i = 0, p = 0; p < cols * rows; p++, i += 4) {
        const a = data[i + 3] / 255;
        const l = a < 0.04 ? 0 : (0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2]) / 255;
        luma[p] = l;
        if (a >= 0.04) { if (l < lo) lo = l; if (l > hi) hi = l; }
      }
      const span = Math.max(0.04, hi - lo);

      ctx.fillStyle = color;
      ctx.strokeStyle = color;
      ctx.lineWidth = 1;

      const rMax = cell * maxScale;
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const i = (y * cols + x) * 4;
          const a = data[i + 3] / 255;
          if (a < 0.04) continue;
          let l = (luma[y * cols + x] - lo) / span;     // auto-levelled 0..1
          l = Math.pow(Math.max(0, Math.min(1, l)), gamma);
          if (invert) l = 1 - l;
          l = floor + (1 - floor) * l;                  // never fully vanish
          const r = rMax * l * a;
          if (r < 0.35) continue;
          const cx = x * cell + cell / 2;
          const cy = y * cell + cell / 2;
          ctx.beginPath();
          ctx.arc(cx, cy, r, 0, Math.PI * 2);
          if (shape === "ring") { ctx.lineWidth = Math.max(0.6, r * 0.42); ctx.stroke(); }
          else ctx.fill();
        }
      }
    };

    img.onload = draw;
    img.src = src;
    if (img.complete) draw();

    let t: number | undefined;
    const onResize = () => { window.clearTimeout(t); t = window.setTimeout(draw, 180); };
    window.addEventListener("resize", onResize);
    return () => { cancelled = true; window.removeEventListener("resize", onResize); window.clearTimeout(t); };
  }, [src, cell, maxScale, shape, invert, gamma, floor, color, background, ratio]);

  return (
    <div ref={wrap} className={`ht ${className}`}>
      <canvas ref={canvas} className="ht__cv" aria-hidden />
    </div>
  );
}
