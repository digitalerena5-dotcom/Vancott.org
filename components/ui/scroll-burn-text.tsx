"use client";

// SCROLL BURN TEXT — blocks rise out of the dark, pass the lens, and burn off,
// uncovering the next block standing behind them.
//
// Adapted from the supplied component. Three changes were forced by this
// codebase rather than chosen:
//   • shadcn tokens (bg-background / text-foreground / text-muted-foreground)
//     are not defined in this Tailwind config, so they are replaced with the
//     brand palette.
//   • the per-glyph opacity comparison moved from a Tailwind arbitrary value to
//     a real CSS class (.sbt__g), so it cannot silently fail to compile. RAMP
//     below must stay in step with the 0.09 in that rule.
//   • Celias ships Thin 200 / Light 300 / Regular 400 only — there is no bold
//     cut — so weight is carried per part instead: the step name sets in 400
//     and its description in 200, which is the "varying weights" the brief asks
//     for and the most contrast the family can actually give.
//
// The burn itself is untouched: threshold per glyph measured from where it
// landed after wrapping, one custom property per frame, and the engine resolves
// the few hundred glyph opacities that answer to it.

import * as React from "react";
import { cn } from "@/lib/utils";

export type BurnSection = { lead: string; body: string };

export interface ScrollBurnTextProps {
  /** Blocks, read in order. Each rises, is read, then burns off. */
  sections: BurnSection[];
  /** Shown on the opening frame; fades on the first flick of scroll. */
  hint?: React.ReactNode;
  /** Scroll distance each block gets. Taller is slower. */
  runway?: string;
  /** Scrollable ancestor to track instead of the page. */
  container?: React.RefObject<HTMLElement | null>;
  className?: string;
}

/** Film grain as tiled SVG turbulence. The gamma on alpha is what keeps it
 *  specks rather than a grey wash — raw turbulence averages half opaque. */
const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3CfeComponentTransfer%3E%3CfeFuncA type='gamma' exponent='4'/%3E%3C/feComponentTransfer%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23g)'/%3E%3C/svg%3E\")";

/** Progress through a block's own slot at which it starts to burn. */
const BURN_AT = 0.62;
/** How much of the slot the burn takes to eat the block whole. */
const BURN_SPAN = 0.38;
/** Slots of approach before the first block reaches the front. */
const LEAD = 0.7;
/** Alpha of a block still standing behind the one up front.
 *  Was 0.3, which left the NEXT block legible straight through the one being
 *  read — two sets of words on the same centre line. 0.12 keeps the depth cue
 *  (you can still tell something is standing back there) without competing
 *  with the copy in front of it. */
const DIM = 0.12;
/** How far into its fade the first block already is on the opening frame, so
 *  the runway does not open on an empty screen. */
const OPEN = 0.22;
/** Distance a block is born at, in units of the distance it is read at. */
const FAR = 4;
/** Distance it has closed to by the time it is gone. */
const NEAR = 0.25;
/** Burn a single glyph fades over. Kept in step with the 0.09 in .sbt__g. */
const RAMP = 0.09;

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

function useReducedMotion() {
  const [reduce, setReduce] = React.useState(false);
  React.useEffect(() => {
    const q = window.matchMedia("(prefers-reduced-motion: reduce)");
    const read = () => setReduce(q.matches);
    read();
    q.addEventListener("change", read);
    return () => q.removeEventListener("change", read);
  }, []);
  return reduce;
}

/** Split to glyphs, each carrying the class the burn threshold is written to.
 *  `cls` makes the part a BLOCK, so the step name sits on its own line above the
 *  description instead of running into it as one paragraph. */
function glyphs(text: string, weight: number, key: string, cls: string) {
  return (
    <span key={key} className={cls} style={{ fontWeight: weight }}>
      {Array.from(text).map((ch, i) =>
        ch === " " ? " " : (
          <span className="sbt__g" key={i}>{ch}</span>
        )
      )}
    </span>
  );
}

export function ScrollBurnText({
  sections,
  hint = "scroll",
  runway = "150vh",
  container,
  className,
}: ScrollBurnTextProps) {
  const prefersReducedMotion = useReducedMotion();
  const runwayRef = React.useRef<HTMLDivElement>(null);
  const counterRef = React.useRef<HTMLDivElement>(null);
  const hintRef = React.useRef<HTMLDivElement>(null);
  const blockRefs = React.useRef<(HTMLParagraphElement | null)[]>([]);

  const count = sections.length;
  // read inside the handler so editing copy does not rebuild the listener
  const total = React.useRef(count);
  total.current = count;

  React.useEffect(() => {
    if (prefersReducedMotion) return;
    const el = runwayRef.current;
    if (!el) return;
    const containerEl = container?.current ?? null;
    const win = el.ownerDocument.defaultView ?? window;
    const scroller: HTMLElement | Window = containerEl ?? win;

    // Where a glyph sits is a wrap-time fact, so burn order is measured once.
    // Index order would eat the copy in reading order — a wipe, not a burn.
    // The pinned stage is 100svh, a height that does NOT change when a phone's
    // browser bar slides away. Progress is measured against it, not against
    // window.innerHeight, which does change: that made the whole sequence
    // lurch by a bar's height in the middle of a scroll.
    const stage = el.querySelector<HTMLElement>(".sbt__stage");
    let stageH = 0;
    let lastW = -1;
    const measure = () => {
      stageH = stage ? stage.offsetHeight : 0;
      blockRefs.current.forEach((block) => {
        if (!block) return;
        const w = block.offsetWidth || 1;
        const h = block.offsetHeight || 1;
        block.querySelectorAll<HTMLElement>(".sbt__g").forEach((node) => {
          const x = (node.offsetLeft + node.offsetWidth / 2) / w;
          const y = (node.offsetTop + node.offsetHeight / 2) / h;
          // two crossed waves, not a noise field: they land blobs at the scale
          // of a few glyphs, which is the bite a real burn takes
          const blob =
            0.5 +
            0.28 * Math.sin(x * 11.3 + y * 6.1 + 1.7) +
            0.22 * Math.sin(x * 5.7 - y * 13.9 + 4.2);
          // middle goes first, corners hold out — paper taking a flame
          const middle = Math.hypot(x - 0.5, (y - 0.5) * 1.15) / 0.62;
          node.style.setProperty("--t", `${clamp01(0.05 + 0.55 * middle + 0.45 * blob)}`);
        });
      });
    };

    // only the block actually burning needs rewriting each frame
    const burnt: number[] = [];
    let active = -1;
    let raf = 0;

    const update = () => {
      raf = 0;
      const rect = el.getBoundingClientRect();
      const viewport = containerEl ? containerEl.clientHeight : (stageH || win.innerHeight);
      const top = containerEl
        ? rect.top - containerEl.getBoundingClientRect().top
        : rect.top;
      const p = clamp01(-top / (rect.height - viewport || 1));

      const n = total.current;
      // one slot per block; the runway stops with the last block at the moment
      // its burn would start, so it ends on that copy whole, not on ash
      const t = -LEAD + p * (n - 1 + LEAD + BURN_AT);
      let front = 0;

      blockRefs.current.forEach((block, i) => {
        const wrap = block?.parentElement;
        if (!block || !wrap) return;
        const q = t - i;
        if (q > 1) front = Math.min(i + 1, n - 1);

        const alpha =
          clamp01((q + LEAD + OPEN) / 0.45) * (DIM + (1 - DIM) * clamp01(q / 0.45));

        if (alpha <= 0 || q > 1) {
          wrap.style.visibility = "hidden";
          return;
        }
        wrap.style.visibility = "visible";
        wrap.style.opacity = `${alpha}`;
        // a lens, not an easing: distance falls at a steady rate and size is
        // one over distance, so a block creeps while far and rushes once close
        const depth = Math.max(FAR - ((FAR - NEAR) * (q + LEAD)) / (1 + LEAD), NEAR);
        wrap.style.transform = `scale(${1 / depth})`;

        // run past 1 by a glyph's own fade width, or the glyph holding the
        // highest threshold is still half lit when the burn is over
        const burn = clamp01((q - BURN_AT) / BURN_SPAN) * (1 + RAMP);
        if (burnt[i] !== burn) {
          burnt[i] = burn;
          block.style.setProperty("--b", `${burn}`);
          // the split follows this block's own burn, so type comes apart
          // optically at the moment it comes apart physically
          block.style.setProperty("--ab", `${0.3 + burn * 2.2}`);
        }
      });

      if (hintRef.current) hintRef.current.style.opacity = `${clamp01(1 - p / 0.08)}`;
      if (active !== front) {
        active = front;
        if (counterRef.current) {
          counterRef.current.textContent =
            `${String(front + 1).padStart(2, "0")} / ${String(n).padStart(2, "0")}`;
        }
      }
    };

    const onScroll = () => { if (!raf) raf = win.requestAnimationFrame(update); };
    // A phone fires "resize" every time its browser bar moves. Only a change
    // of WIDTH can re-wrap the text, so only that re-measures.
    const onResize = () => {
      const w = containerEl ? containerEl.clientWidth : win.innerWidth;
      if (w === lastW) return;
      lastW = w;
      measure();
      onScroll();
    };

    lastW = containerEl ? containerEl.clientWidth : win.innerWidth;
    measure();
    update();
    scroller.addEventListener("scroll", onScroll, { passive: true });
    win.addEventListener("resize", onResize);
    // thresholds are pinned to where a glyph landed, so a re-wrap needs a fresh
    // measure even when nothing scrolled
    const ro = containerEl ? new ResizeObserver(onResize) : null;
    if (containerEl && ro) ro.observe(containerEl);

    return () => {
      scroller.removeEventListener("scroll", onScroll);
      win.removeEventListener("resize", onResize);
      ro?.disconnect();
      if (raf) win.cancelAnimationFrame(raf);
    };
  }, [prefersReducedMotion, container]);

  if (prefersReducedMotion) {
    return (
      <div className={cn("sbt sbt--static", className)}>
        {sections.map((s, i) => (
          <p className="sbt__block" key={i}>
            <span className="sbt__lead" style={{ fontWeight: 400 }}>{s.lead}</span>
            <span className="sbt__body" style={{ fontWeight: 200 }}>{s.body}</span>
          </p>
        ))}
      </div>
    );
  }

  return (
    <div className={cn("sbt", className)}>
      <div ref={runwayRef} style={{ height: `calc(${runway} * ${count})` }}>
        <div className="sbt__stage">
          <div ref={counterRef} className="sbt__counter" aria-hidden />

          {hint ? (
            <div ref={hintRef} className="sbt__hint" aria-hidden>
              <span>{hint}</span>
            </div>
          ) : null}

          {sections.map((s, i) => (
            <div
              key={i}
              // hidden until the first frame places it, so blocks never flash
              // stacked on one another
              style={{ visibility: "hidden" }}
              className="sbt__wrap"
              aria-hidden
            >
              <p
                ref={(node) => { blockRefs.current[i] = node; }}
                className="sbt__block"
                style={{ "--b": 0, "--ab": 0.3 } as React.CSSProperties}
              >
                {glyphs(s.lead, 400, "lead", "sbt__lead")}
                {glyphs(s.body, 200, "body", "sbt__body")}
              </p>
            </div>
          ))}

          {/* the visual layer is split to the glyph, which assistive tech reads
              as loose letters, so the copy is carried once more intact */}
          <p className="sr-only">
            {sections.map((s) => `${s.lead}. ${s.body}`).join(" ")}
          </p>

          <div className="sbt__grain" aria-hidden style={{ backgroundImage: GRAIN, backgroundSize: "180px" }} />
        </div>
      </div>
    </div>
  );
}

export default ScrollBurnText;
