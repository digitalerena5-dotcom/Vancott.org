"use client";

// Cursor: a compositor-driven glowing head + a canvas comet trail.
//
// WHY TWO LAYERS. The head used to be drawn on the canvas inside rAF. rAF runs
// on the main thread, and this page keeps the main thread busy (GSAP scrub,
// Lenis, several canvases), so the drawn head lagged the real pointer, and
// since the OS cursor is hidden, that lag was the only thing on screen. The fix
// is to stop drawing the head in rAF entirely: it's now a <div> moved by a CSS
// transform set DIRECTLY in the pointermove handler, so the compositor tracks
// the pointer with near-zero latency regardless of main-thread load. The canvas
// now only draws the trail, where lag is correct (a comet tail should trail).
import { useEffect, useRef, useState } from "react";
import { whenIdle } from "@/lib/idle";

export default function Cursor() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const headRef = useRef<HTMLDivElement>(null);
  // Gate RENDERING, not just the rAF loop. Previously the effect returned early
  // on touch but the markup still mounted, leaving a fixed, full-viewport
  // <canvas> with mix-blend-mode:screen over the whole page. Because the effect
  // bailed before sizing it, the canvas kept its default 300x150 backing buffer
  // stretched across the viewport by inset:0 — a full-screen blend layer that
  // never painted. That is a real compositing hazard (it can leave a stale,
  // offset copy of the page beneath it) and it is pure cost on a phone, where
  // there is no cursor to draw.
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // DESKTOP (a mouse or trackpad is the main pointer): always on.
    // SPEED: the cursor is decoration. It starts after the page has loaded and
    // the main thread is idle; the system cursor is used until then.
    if (window.matchMedia("(pointer: fine)").matches) {
      return whenIdle(() => setEnabled(true), 2500);
    }

    // TABLET / PHONE: finger-first, so nothing is mounted by default (there is
    // no pointer to draw, and a full-screen canvas is pure cost). But if the
    // visitor uses a STYLUS (Apple Pencil, S Pen, Surface Pen), the cursor
    // switches on at the first stylus event. Detected from the event itself,
    // because media queries do not reliably report an attached pen.
    const onPen = (e: PointerEvent) => {
      if (e.pointerType !== "pen") return;
      off();
      setEnabled(true);
    };
    const off = () => {
      window.removeEventListener("pointerdown", onPen);
      window.removeEventListener("pointermove", onPen);
    };
    window.addEventListener("pointerdown", onPen, { passive: true });
    window.addEventListener("pointermove", onPen, { passive: true });
    return off;
  }, []);

  // Canvas setup lives in a SECOND effect keyed on `enabled`, because the
  // elements do not exist until that flag flips, so the refs would be null.
  useEffect(() => {
    if (!enabled) return;

    const canvas = canvasRef.current!;
    const head = headRef.current!;
    const ctx = canvas.getContext("2d")!;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = window.innerWidth + "px";
      canvas.style.height = window.innerHeight + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    document.documentElement.classList.add("has-custom-cursor");

    let mx = -100;
    let my = -100;
    const N = 22;
    const TRAIL_PX = 90;
    const xs = new Array(N).fill(-100);
    const ys = new Array(N).fill(-100);
    const hist: Array<{ x: number; y: number }> = [];
    const MAX_HIST = 160;
    let raf = 0;
    let speed = 0;
    let light = 0;
    let lightTarget = 0;
    let lastMoveX = -1;
    let lastMoveY = -1;
    let moved = false;
    const HEAD = 26; // px, the head div is HEAD wide; offset by half to centre

    // SIZE (client direction): on desktop the cursor is HALF its original
    // size, head and trail alike. With a stylus on a tablet or phone it keeps
    // the full size, where a smaller mark would be lost under the pen tip.
    const desktop = window.matchMedia("(pointer: fine)").matches;
    const S = desktop ? 0.5 : 1;

    // a stylus lifting out of range has no position: park the head off screen
    const park = (e: PointerEvent) => {
      if (e.pointerType !== "pen") return;
      mx = -100; my = -100; hist.length = 0;
      head.style.transform = "translate3d(-100px, -100px, 0)";
    };

    const move = (e: PointerEvent) => {
      // fingers never drive the cursor; only a mouse or a stylus does
      if (e.pointerType === "touch") return;
      const dx = e.clientX - mx;
      const dy = e.clientY - my;
      speed += (Math.min(Math.hypot(dx, dy), 60) - speed) * 0.25;
      mx = e.clientX;
      my = e.clientY;
      moved = true;

      // HEAD, moved on the COMPOSITOR, synchronously with the input event.
      // This is the line that kills the perceived lag: the head is wherever the
      // pointer is, on every pointer sample, without waiting for rAF.
      head.style.transform = `translate3d(${mx - HEAD / 2}px, ${my - HEAD / 2}px, 0) scale(${S})`;

      const h0 = hist[0];
      const jump = h0 ? Math.hypot(mx - h0.x, my - h0.y) : 0;
      if (jump > 140) {
        hist.length = 0;
        hist.unshift({ x: mx, y: my });
      } else if (h0 && jump < 0.6) {
        h0.x = mx;
        h0.y = my;
      } else {
        hist.unshift({ x: mx, y: my });
        if (hist.length > MAX_HIST) hist.pop();
      }
    };

    const resample = (lengthPx: number) => {
      xs[0] = mx;
      ys[0] = my;
      const step = Math.max(0.5, lengthPx) / (N - 1);
      let target = step;
      let acc = 0;
      let idx = 1;
      let px = mx;
      let py = my;
      for (let h = 0; h < hist.length && idx < N; h++) {
        const cx = hist[h].x;
        const cy = hist[h].y;
        const seg = Math.hypot(cx - px, cy - py);
        if (seg > 0) {
          while (idx < N && target <= acc + seg) {
            const t = (target - acc) / seg;
            xs[idx] = px + (cx - px) * t;
            ys[idx] = py + (cy - py) * t;
            idx++;
            target += step;
          }
          acc += seg;
        }
        px = cx;
        py = cy;
      }
      for (; idx < N; idx++) {
        xs[idx] = px;
        ys[idx] = py;
      }
    };

    // Luminance sampling is layout-touching (elementFromPoint + getComputedStyle)
    // so it stays off the render loop: low-frequency, and only when the pointer
    // has actually moved to a plausibly different surface.
    const sampleLuminance = () => {
      const d = Math.hypot(mx - lastMoveX, my - lastMoveY);
      if (d < 24) return;
      lastMoveX = mx;
      lastMoveY = my;
      let node = document.elementFromPoint(mx, my) as HTMLElement | null;
      for (let depth = 0; node && depth < 4; depth++, node = node.parentElement) {
        const bg = getComputedStyle(node).backgroundColor;
        const m = bg.match(/rgba?\(([^)]+)\)/);
        if (m) {
          const p = m[1].split(",").map((s) => parseFloat(s));
          if ((p[3] ?? 1) > 0.5) {
            lightTarget = (0.2126 * p[0] + 0.7152 * p[1] + 0.0722 * p[2]) / 255 > 0.55 ? 1 : 0;
            return;
          }
        }
      }
      lightTarget = 0;
    };
    const lightTimer = window.setInterval(sampleLuminance, 125);

    const prev = { x0: 0, y0: 0, x1: 0, y1: 0 };
    let idleFrames = 0;
    let lastLight = -1;

    const loop = () => {
      // The head no longer depends on rAF, so when the pointer is parked and the
      // trail has decayed there is genuinely nothing to redraw.
      const parked = !moved && speed < 0.02;
      moved = false;
      if (parked) {
        if (++idleFrames > 30) {
          raf = requestAnimationFrame(loop);
          return;
        }
      } else {
        idleFrames = 0;
      }

      light += (lightTarget - light) * 0.12;
      // The head used to have a white radial-gradient PAINTED onto it here, so
      // the pointer could stay visible over light sections. Against the glass
      // block that gradient was the white blob sitting inside the stone — it
      // covered the refraction it was supposed to sit behind.
      // The light adaptation is kept, but as a single custom property the CSS
      // reads: on a bright backdrop the body darkens and the bevel cools, so
      // the stone stays legible without anything opaque being drawn in it.
      if (Math.abs(light - lastLight) > 0.02) {
        lastLight = light;
        head.style.setProperty("--cur-light", light.toFixed(3));
      }

      speed *= 0.93;
      const v = Math.min(speed / 26, 1);
      const trail = v * v * (3 - 2 * v);

      resample(TRAIL_PX * S * (0.18 + 0.82 * trail));

      // dirty-rect clear: only the union of last frame's and this frame's ribbon
      let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
      for (let i = 0; i < N; i++) {
        if (xs[i] < minX) minX = xs[i];
        if (xs[i] > maxX) maxX = xs[i];
        if (ys[i] < minY) minY = ys[i];
        if (ys[i] > maxY) maxY = ys[i];
      }
      const PAD = 14;
      const cx0 = Math.min(minX, prev.x0) - PAD;
      const cy0 = Math.min(minY, prev.y0) - PAD;
      const cx1 = Math.max(maxX, prev.x1) + PAD;
      const cy1 = Math.max(maxY, prev.y1) + PAD;
      ctx.clearRect(cx0, cy0, cx1 - cx0, cy1 - cy0);
      prev.x0 = minX; prev.y0 = minY; prev.x1 = maxX; prev.y1 = maxY;

      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      for (let i = 1; i < N; i++) {
        const t = i / N;
        const a = 0.34 * (1 - t) * trail;
        if (a < 0.004) continue;
        const t0 = `rgba(${Math.round(120 - 81 * light)}, ${Math.round(185 - 80 * light)}, ${Math.round(255 - 76 * light)}, ${a * (1 + 0.55 * light)})`;
        const t1 = `rgba(39, 105, 179, ${0.34 * (1 - (i + 1) / N) * trail * (1 + 0.55 * light)})`;
        const grad = ctx.createLinearGradient(xs[i - 1], ys[i - 1], xs[i], ys[i]);
        grad.addColorStop(0, t0);
        grad.addColorStop(1, t1);
        ctx.strokeStyle = grad;
        ctx.lineWidth = (5 * (1 - t) + 0.6) * S;
        ctx.beginPath();
        ctx.moveTo(xs[i - 1], ys[i - 1]);
        const mxp = (xs[i - 1] + xs[i]) / 2;
        const myp = (ys[i - 1] + ys[i]) / 2;
        ctx.quadraticCurveTo(xs[i - 1], ys[i - 1], mxp, myp);
        ctx.lineTo(xs[i], ys[i]);
        ctx.stroke();
      }

      raf = requestAnimationFrame(loop);
    };

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerup", park, { passive: true });
    window.addEventListener("pointercancel", park, { passive: true });
    document.addEventListener("pointerleave", park, { passive: true });
    window.addEventListener("resize", resize);
    raf = requestAnimationFrame(loop);
    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", park);
      window.removeEventListener("pointercancel", park);
      document.removeEventListener("pointerleave", park);
      window.removeEventListener("resize", resize);
      window.clearInterval(lightTimer);
      cancelAnimationFrame(raf);
    };
  }, [enabled]);

  // nothing mounts on touch devices or under reduced motion
  if (!enabled) return null;

  return (
    <>
      {/* trail, canvas, rAF, lag is correct here */}
      <canvas
        ref={canvasRef}
        aria-hidden
        style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 90, mixBlendMode: "screen" }}
      />
      {/* THE REFRACTION.
          This refracts the ACTUAL page behind the cursor. WebGL cannot: the DOM
          is not a texture, so a Three.js gem would float over the site rather
          than bend it.

          The map is generated with feTurbulence, NOT feImage. A first attempt
          built a proper lens map (crossed R/G ramps) as a data-URI and fed it
          to feImage — Chrome silently fails to load that, so feDisplacementMap
          got no map and produced ZERO displacement while the CSS still reported
          the filter as applied. Verified by filtering a text block: it came out
          pixel-clean. feTurbulence needs no external resource and cannot fail
          that way.

          Low baseFrequency + few octaves gives a broad, slow warp — thick
          hand-poured glass rather than noise. That imperfection reads more like
          a real cast gem than a mathematically perfect lens would. */}
      <svg width="0" height="0" aria-hidden style={{ position: "fixed" }}>
        <defs>
          {/* CHROMATIC REFRACTION.
              One displacement moves every channel together, which is a warp,
              not a refraction. Real glass disperses: each wavelength bends by a
              different amount. So the backdrop is displaced THREE times through
              the same warp field at three strengths, each reduced to a single
              channel, then screened back together. Red bends most, blue least,
              which throws colour fringes wherever the page behind has contrast.
              That dispersion is what makes it read as a thick sapphire rather
              than a smudge. */}
          <filter id="vc-gem" x="-35%" y="-35%" width="170%" height="170%" colorInterpolationFilters="sRGB">
            <feTurbulence type="fractalNoise" baseFrequency="0.021 0.025" numOctaves="2" seed="7" result="n" />
            <feGaussianBlur in="n" stdDeviation="1.4" result="m" />

            <feDisplacementMap in="SourceGraphic" in2="m" scale="38" xChannelSelector="R" yChannelSelector="G" result="dr" />
            <feColorMatrix in="dr" type="matrix" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" result="cr" />

            <feDisplacementMap in="SourceGraphic" in2="m" scale="26" xChannelSelector="R" yChannelSelector="G" result="dg" />
            <feColorMatrix in="dg" type="matrix" values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0" result="cg" />

            <feDisplacementMap in="SourceGraphic" in2="m" scale="15" xChannelSelector="R" yChannelSelector="G" result="db" />
            <feColorMatrix in="db" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0" result="cb" />

            <feBlend in="cr" in2="cg" mode="screen" result="rg" />
            <feBlend in="rg" in2="cb" mode="screen" />
          </filter>
        </defs>
      </svg>

      {/* head, compositor transform, tracks the pointer with no rAF dependency.
          Layers, back to front: chromatic refraction of the page, a faint blue
          body, then the bevelled edge. NO specular glint — a white highlight on
          a 26px block reads as a blob, not as glass. */}
      <div ref={headRef} className="cursor-t" aria-hidden>
        <span className="cursor-t__refract" />
        <span className="cursor-t__body" />
        <span className="cursor-t__rim" />
      </div>
    </>
  );
}
