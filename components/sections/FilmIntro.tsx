"use client";

// THE PIXEL FILM, scroll-driven. Plays straight after the pixel intro: the
// film fades up from black, then every scroll step moves it forward (and back
// when you scroll up), Apple-style. The rest of the homepage is already in the
// page underneath, so when the film ends the site simply scrolls into view,
// nothing left to load.
//
// HOW IT STAYS SMOOTH
//   - frames are images drawn on a canvas, not a <video>: a video cannot seek
//     to an exact frame instantly, an image can
//   - frames load in passes (every 16th, then 8th, 4th, 2nd, all), so the
//     whole film is scrubbable within a second or two and fills in as you go;
//     the nearest loaded frame is always drawn, never a blank
//   - drawing happens once per screen refresh and only when the frame changes
//
// SCROLL SPEED: the runway is a fixed number of pixels per frame, so the film
// moves at the same rate on every screen height. RUNWAY_PX / 593 source frames ≈ 9px
// per frame: one wheel notch (~100px) advances about a third of a second.
import { useEffect, useRef } from "react";

// The 593 real frames of the film, high quality (WebP 92 with a light
// block-edge clean-up, public/film/dq). The AI in-between frames and the
// heavier quality-72 set were dropped in Dec 2026: they looked soft and blocky.
// Smoothness between frames comes from the blend in draw().
const FRAMES = 593;
const RUNWAY_PX = 5400;
// the last stretch of the runway holds the final frame while the site rises
const PLAY_SHARE = 0.93;
// one frame set: the film only plays on desktop and laptop screens
const src = (_set: "d" | "m", i: number) => `/film/dq/${String(i + 1).padStart(4, "0")}.webp`;

// The film's four scenes (the Blender cut's markers, halved for 30 fps).
// Captions describe what is on screen; no figures are claimed.
const CHAPTERS = [
  { at: 0, title: "The word", line: "Every VANCOTT wall starts as one pixel module." },
  { at: 180, title: "The engine", line: "Lens, LEDs, driver board and housing, built in layers." },
  { at: 351, title: "The eye", line: "Inside a single pixel." },
  { at: 489, title: "First light", line: "Thousands of pixels. One wall." },
];

// where the film is switched off: phones, and touch screens held upright.
// Must match the media query on .film in globals.css.
const FILM_OFF = "(max-width: 900px), (pointer: coarse) and (orientation: portrait)";
// 1x1 transparent GIF: what a phone "downloads" for the hidden poster
const NO_IMG = "data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==";

export default function FilmIntro() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);
  const skipRef = useRef<HTMLButtonElement>(null);
  const uiRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLSpanElement>(null);
  const chapRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    // DESKTOP / LAPTOP ONLY (client direction, Dec 2026). On phones and
    // portrait tablets the section is hidden by CSS (.film, globals.css) and
    // nothing here runs: no frames are downloaded, no canvas is drawn.
    if (window.matchMedia(FILM_OFF).matches) return;
    const section = sectionRef.current!;
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d", { alpha: false })!;
    const set: "d" | "m" = window.matchMedia("(max-width: 900px)").matches ? "m" : "d";

    // MEMORY. Every frame is held COMPRESSED (a WebP blob). Only the frames
    // around the playhead are unpacked into ready-to-draw bitmaps, and released
    // again once the playhead moves away. Holding every frame unpacked was
    // gigabytes, which is what crashed the page.
    const blobs: (Blob | null)[] = new Array(FRAMES).fill(null);
    const bmps = new Map<number, ImageBitmap>();
    const pending = new Set<number>();
    // DIRECTIONAL WINDOW: more frames are kept ready in the direction of travel
    // than behind it, and the ones nearest the playhead are unpacked first.
    // A fixed window unpacked in index order was why scrolling BACK stuttered:
    // the frames just behind the playhead were often the last ones ready.
    const AHEAD = 36, BEHIND = 12, MAX_DECODES = 6;
    let dir = 1;
    // `pos` glides toward `target` instead of jumping to it, so a wheel notch
    // or a trackpad flick plays as motion, not as a skip.
    let current = -1, target = 0, pos = 0, raf = 0, alive = true, last = 0;

    // ---- loading, in passes ----
    const order: number[] = [];
    const seen = new Set<number>();
    for (const step of [16, 8, 4, 2, 1])
      for (let i = 0; i < FRAMES; i += step) if (!seen.has(i)) { seen.add(i); order.push(i); }
    if (!seen.has(FRAMES - 1)) order.push(FRAMES - 1);
    let next = 0;
    const loadOne = () => {
      if (!alive || next >= order.length) return;
      const i = order[next++];
      fetch(src(set, i))
        .then((r) => (r.ok ? r.blob() : null))
        .then((b) => { if (alive && b) { blobs[i] = b; warm(Math.round(pos)); } })
        .catch(() => {})
        .finally(loadOne);
    };
    for (let k = 0; k < 6; k++) loadOne();   // six requests in flight

    // ---- drawing ----
    const nearest = (i: number) => {
      for (let d = 0; d < FRAMES; d++) {
        if (bmps.has(i - d * dir)) return i - d * dir;   // prefer the frame just behind, in the direction of travel
        if (bmps.has(i + d * dir)) return i + d * dir;
      }
      return -1;
    };
    const size = () => {
      const cw = canvas.clientWidth || 1, chh = canvas.clientHeight || 1;
      const k = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.round(cw * k), h = Math.round(chh * k);
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; current = -1; }
    };
    const inWindow = (i: number, c: number) => (dir > 0 ? i >= c - BEHIND && i <= c + AHEAD : i <= c + BEHIND && i >= c - AHEAD);
    const warm = (c: number) => {
      // candidates in order of distance from the playhead, travel side first
      const want: number[] = [];
      for (let d = 0; d <= AHEAD; d++) {
        const a = c + d * dir, b = c - d * dir;
        if (a >= 0 && a < FRAMES) want.push(a);
        if (d <= BEHIND && d > 0 && b >= 0 && b < FRAMES) want.push(b);
      }
      for (const i of want) {
        if (pending.size >= MAX_DECODES) break;
        const blob = blobs[i];
        if (!blob || bmps.has(i) || pending.has(i)) continue;
        pending.add(i);
        createImageBitmap(blob).then((b) => {
          pending.delete(i);
          if (!alive || !inWindow(i, Math.round(pos))) { b.close(); return; }
          bmps.set(i, b);
          if (Math.abs(i - pos) <= 2) schedule(true);
          warm(Math.round(pos));
        }).catch(() => pending.delete(i));
      }
      // release frames that have left the window, but never the one on screen
      bmps.forEach((b, i) => {
        if (!inWindow(i, c) && Math.abs(i - c) > 4 && i !== current) { b.close(); bmps.delete(i); }
      });
    };
    let moving = false;
    const paint = (f: number, alpha = 1) => {
      const bm = bmps.get(f)!;
      ctx.globalAlpha = alpha;
      ctx.imageSmoothingEnabled = true;
      // fast resampling while the film is moving, the best quality once it
      // settles: "high" on every frame of motion was a stutter source
      ctx.imageSmoothingQuality = moving ? "medium" : "high";
      const cw = canvas.width, ch = canvas.height;
      const s = Math.max(cw / bm.width, ch / bm.height);   // cover, centred
      const w = bm.width * s, h = bm.height * s;
      ctx.drawImage(bm, (cw - w) / 2, (ch - h) / 2, w, h);
      ctx.globalAlpha = 1;
    };
    let drawnPos = -1, drawnHigh = false;
    const draw = (now: number) => {
      raf = 0;
      // glide, tied to time not frame count, so it feels the same at 60, 120
      // or 144 Hz: closes ~63% of the gap every 60 ms
      const dt = last ? Math.min(64, now - last) : 16;
      last = now;
      const gap = target - pos;
      if (Math.abs(gap) > 0.001) dir = gap > 0 ? 1 : -1;
      pos = Math.abs(gap) < 0.02 ? target : pos + gap * (1 - Math.exp(-dt / 60));
      moving = pos !== target;
      const want = Math.round(pos);
      // BLEND: between two frames, draw the earlier one and fade the next one
      // over it by how far the playhead is between them, so slow scrolling
      // moves continuously instead of stepping frame to frame
      const f0 = Math.floor(pos), f1 = Math.min(FRAMES - 1, f0 + 1), t = pos - f0;
      const has0 = bmps.has(f0), has1 = bmps.has(f1);
      const needsDraw = Math.abs(pos - drawnPos) > 0.005 || current === -1 || (!moving && !drawnHigh);
      if (needsDraw && (has0 || has1)) {
        if (has0 && has1 && t >= 0.03 && f1 !== f0) { paint(f0); paint(f1, t); current = f0; }
        else if (has0 && (t < 0.5 || !has1)) { paint(f0); current = f0; }
        else { paint(f1); current = f1; }
        drawnPos = pos; drawnHigh = !moving;
      } else if (needsDraw) {
        const f = nearest(want);
        if (f >= 0 && f !== current) { current = f; drawnPos = f; paint(f); }
      }
      chrome(pos);
      warm(want);
      if (moving || !drawnHigh) raf = requestAnimationFrame(draw);
      else last = 0;
    };
    const schedule = (force = false) => {
      if (force) current = -1;
      if (!raf) raf = requestAnimationFrame(draw);
    };

    // ---- chapter UI, driven by the playhead so it never drifts from the film ----
    const rail = railRef.current, chapters = chapRefs.current;
    let chapterOn = -1;
    const chrome = (at: number) => {
      if (rail) rail.style.transform = `scaleY(${(at / (FRAMES - 1)).toFixed(4)})`;
      let c = 0;
      for (let k = 0; k < CHAPTERS.length; k++) if (at >= CHAPTERS[k].at) c = k;
      if (c !== chapterOn) {
        chapterOn = c;
        chapters.forEach((el, k) => el?.classList.toggle("on", k === c));
      }
    };

    // ---- scroll -> frame ----
    const update = () => {
      const r = section.getBoundingClientRect();
      const span = Math.max(1, section.offsetHeight - window.innerHeight);
      const p = Math.min(1, Math.max(0, -r.top / span));
      target = Math.min(FRAMES - 1, (p / PLAY_SHARE) * (FRAMES - 1));
      if (hintRef.current) hintRef.current.style.opacity = String(Math.max(0, 1 - p / 0.03));
      if (skipRef.current) skipRef.current.dataset.off = p > 0.9 ? "1" : "0";
      if (uiRef.current) uiRef.current.dataset.off = p > 0.95 ? "1" : "0";
      schedule();
    };

    size(); update();
    const onResize = () => { size(); update(); schedule(true); };
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      alive = false;
      bmps.forEach((b) => b.close());
      bmps.clear();
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  const skip = () => {
    const section = sectionRef.current!;
    const end = section.offsetTop + section.offsetHeight;
    const lenis = (window as Window & { __lenis?: { scrollTo: (t: number, o?: object) => void } }).__lenis;
    if (lenis) lenis.scrollTo(end, { duration: 1.4 });
    else window.scrollTo({ top: end, behavior: "smooth" });
  };

  return (
    <section
      ref={sectionRef}
      className="film"
      style={{ height: `calc(100svh + ${RUNWAY_PX}px)` }}
      aria-label="VANCOTT pixel film"
    >
      <div className="film__stage">
        {/* first frame as a real image: shows before any script runs */}
        <picture className="film__poster" aria-hidden>
          {/* hidden on phones, so a phone gets a 1px placeholder, not a frame */}
          <source media={FILM_OFF} srcSet={NO_IMG} />
          <img src={src("d", 0)} alt="" fetchPriority="high" decoding="async" />
        </picture>
        <canvas ref={canvasRef} className="film__canvas" aria-hidden />
        {/* chapter UI: scene title + caption bottom left, progress rail right */}
        <div ref={uiRef} className="film__ui" aria-hidden>
          <div className="film__chapters">
            {CHAPTERS.map((c, k) => (
              <div key={c.title} ref={(el) => { chapRefs.current[k] = el; }} className={`film__chap${k === 0 ? " on" : ""}`}>
                <p className="film__chap-t">{c.title}</p>
                <p className="film__chap-l">{c.line}</p>
              </div>
            ))}
          </div>
          <div className="film__rail">
            <span ref={railRef} className="film__rail-fill" />
            {CHAPTERS.map((c) => (
              <i key={c.title} className="film__tick" style={{ top: `${(c.at / (FRAMES - 1)) * 100}%` }} />
            ))}
          </div>
        </div>
        <div ref={hintRef} className="film__hint" aria-hidden>
          <span>Scroll to reveal</span>
          <i />
        </div>
        <button ref={skipRef} type="button" className="film__skip" onClick={skip} data-hover>
          Skip intro
        </button>
      </div>
    </section>
  );
}
