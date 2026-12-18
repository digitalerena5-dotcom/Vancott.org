"use client";

// The live parts of the Impact tiles. Each one is a pure function of the
// shared clock (eco.ts): given the time, it draws exactly what that moment of
// its tile's cycle looks like. A cycle is a short move OUT and back IN, then a
// long rest on the real figure, so anyone scrolling past at any moment reads
// the full tile.
//
// The server-rendered markup is the resting state (4×, +30%, 0 …), so search
// engines and a reader without JS see the real figures.
import { useEffect, useRef, type ReactNode, type RefObject } from "react";
import { Eye } from "lucide-react";
import {
  BEAT, onTick, cycleOf, pointer, ping, seg, clamp01,
  easeIn, easeOut, easeOutQuart, easeInOut, easeOutBack, setStyle, setText,
} from "./eco";

type Make<E> = (el: E) => (t: number) => void;
function useEco<E extends Element>(ref: RefObject<E | null>, make: Make<E>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    return onTick(make(el));
    // the part is built once per mount; props are fixed for its life
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}

// every tile's move starts the same way: out over OUT, dark for a moment,
// then the build-up begins at IN
const OUT = 0.32;
const IN = 0.45;

/** A figure that slides out, then counts back up from zero as it rises in.
 *  `land` gives it a small spring as it arrives. */
export function Counter({
  end, prefix = "", suffix = "", dur = 1.1, delay = 0, land = false,
}: {
  end: number; prefix?: string; suffix?: string; dur?: number; delay?: number; land?: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  useEco(ref, (el) => {
    const u = cycleOf(el);
    const start = IN + delay;
    return (t) => {
      const x = u(t);
      let v = end, ty = 0, op = 1, s = 1;
      if (x < OUT) { const k = easeIn(x / OUT); ty = -38 * k; op = 1 - k; }
      else if (x < start) { op = 0; ty = 38; v = 0; }
      else if (x < start + dur) {
        const k = (x - start) / dur;
        v = Math.round(end * easeOutQuart(k));
        ty = 38 * (1 - easeOut(clamp01(k * 2)));
        op = clamp01(k * 3);
      } else if (land && x < start + dur + 0.9) {
        const y = x - start - dur;
        s = 1 + 0.12 * Math.exp(-5 * y) * Math.sin(14 * y);
      }
      setText(el, `${prefix}${v}${suffix}`);
      setStyle(el, "transform", `translateY(${ty.toFixed(1)}%) scale(${s.toFixed(3)})`);
      setStyle(el, "opacity", op.toFixed(3));
    };
  });
  return <span ref={ref} className="imp-num">{`${prefix}${end}${suffix}`}</span>;
}

/** Brand recall: both bars pull back, then race. The short one gets off the
 *  line first; the long one passes it and keeps going. */
export function RaceBars() {
  const ref = useRef<HTMLSpanElement>(null);
  useEco(ref, (el) => {
    const u = cycleOf(el);
    const [win, lose] = Array.from(el.children) as HTMLElement[];
    return (t) => {
      const x = u(t);
      let w = 1, l = 1;
      if (x < OUT) { w = l = 1 - easeIn(x / OUT); }
      else if (x < IN) { w = l = 0; }
      else { l = easeOut(seg(x, IN, 0.8)); w = easeInOut(seg(x, IN, 1.7)); }
      setStyle(win, "transform", `scaleX(${w.toFixed(4)})`);
      setStyle(lose, "transform", `scaleX(${l.toFixed(4)})`);
    };
  });
  return (
    <span ref={ref} className="imp-race">
      <span className="imp-t__bar imp-t__bar--win" style={{ width: "100%" }} />
      <span className="imp-t__bar" style={{ width: "52%" }} />
    </span>
  );
}

// the static bar's climb: quick, then it keeps stalling
const STALL: [number, number][] = [[0, 0], [0.22, 0.62], [0.4, 0.7], [0.58, 0.88], [0.78, 0.93], [1, 1]];
const stall = (k: number) => {
  for (let i = 1; i < STALL.length; i++) {
    const [x1, y1] = STALL[i];
    if (k <= x1) {
      const [x0, y0] = STALL[i - 1];
      return y0 + ((k - x0) / (x1 - x0)) * (y1 - y0);
    }
  }
  return 1;
};

/** Attention share: STATIC crawls up and stalls, SMD LIVE shoots past it. */
export function PlotBar({ kind, height, color }: { kind: "stall" | "shoot"; height: string; color: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEco(ref, (el) => {
    const u = cycleOf(el);
    return (t) => {
      const x = u(t);
      let s = 1;
      if (x < OUT) s = 1 - easeIn(x / OUT);
      else if (kind === "stall") s = x < IN ? 0 : stall(seg(x, IN, 1.6));
      else s = x < IN + 0.35 ? 0 : easeOutBack(seg(x, IN + 0.35, 1.1));
      setStyle(el, "transform", `scaleY(${s.toFixed(4)})`);
    };
  });
  return <div ref={ref} className="imp-bar" style={{ height, background: color }} />;
}

/** The Attention eye: blinks now and then, looks at the cursor when it moves,
 *  and looks around on its own when it doesn't (always, on a phone). */
export function LiveEye() {
  const ref = useRef<HTMLSpanElement>(null);
  useEco(ref, (el) => {
    const svg = el.querySelector("svg") as SVGSVGElement;
    const pupil = svg.querySelector("circle") as SVGCircleElement;
    let dx = 0, dy = 0;
    return (t) => {
      let tx: number, ty: number;
      if (t - pointer.at < 1.6) {
        const r = svg.getBoundingClientRect();
        const ax = pointer.x - (r.left + r.width / 2), ay = pointer.y - (r.top + r.height / 2);
        const d = Math.hypot(ax, ay) || 1, m = Math.min(2.4, d / 60);
        tx = (ax / d) * m; ty = (ay / d) * m;
      } else {
        tx = 2.2 * Math.sin(t * 0.9); ty = 1.2 * Math.sin(t * 1.7 + 1);
      }
      dx += (tx - dx) * 0.14; dy += (ty - dy) * 0.14;
      setStyle(pupil, "transform", `translate(${dx.toFixed(2)}px, ${dy.toFixed(2)}px)`);
      // a blink every 11 beats
      const b = (t + 5 * BEAT) % (11 * BEAT);
      const sy = b < 0.2 ? 1 - 0.9 * Math.sin((Math.PI * b) / 0.2) : 1;
      setStyle(svg, "transform", `scaleY(${sy.toFixed(3)})`);
    };
  });
  return <span ref={ref} className="imp-eye"><Eye size={22} /></span>;
}

/** A ring of light every `every` beats. Tiles answer each other with these. */
export function Ping({ every = 4, shift = 0 }: { every?: number; shift?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEco(ref, (el) => (t) => {
    const [s, o] = ping(t, every, shift);
    setStyle(el, "transform", `scale(${s.toFixed(3)})`);
    setStyle(el, "opacity", o.toFixed(3));
  });
  return <span ref={ref} className="imp-ping" aria-hidden />;
}

/** Nudges its child forward every `every` beats. */
export function Nudge({ every = 8, shift = 0, children }: { every?: number; shift?: number; children: ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEco(ref, (el) => (t) => {
    const x = (t + shift * BEAT) % (every * BEAT);
    const d = x < 0.6 ? 6 * Math.sin((Math.PI * x) / 0.6) : 0;
    setStyle(el, "transform", `translateX(${d.toFixed(2)}px)`);
  });
  return <span ref={ref} className="imp-nudge">{children}</span>;
}

/** ON AIR lamp blinking on the beat, and Pakistan time. */
export function LiveClock() {
  const ref = useRef<HTMLSpanElement>(null);
  useEco(ref, (el) => {
    const lamp = el.querySelector(".imp-air__lamp") as HTMLElement;
    const out = el.querySelector(".imp-air__t") as HTMLElement;
    const f = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Karachi", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false,
    });
    let sec = -1;
    return (t) => {
      setStyle(lamp, "opacity", t % (2 * BEAT) < BEAT ? "1" : "0.22");
      const now = Math.floor(Date.now() / 1000);
      if (now !== sec) { sec = now; setText(out, f.format(new Date())); }
    };
  });
  return (
    <span ref={ref} className="imp-air">
      <span className="imp-air__lamp" aria-hidden />
      ON AIR
      <span className="imp-air__t">--:--:--</span>
      PKT
    </span>
  );
}

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

/** Split-flap board. At rest it reads `to`, with "Weeks →" beside it. Each
 *  cycle the old word clears, the board flips back to `from`, holds, and
 *  flips forward to `to` again, cell by cell. */
export function FlapWord({ from, to }: { from: string; to: string }) {
  const n = Math.max(from.length, to.length);
  const A = from.toUpperCase().padEnd(n, " ");
  const B = to.toUpperCase().padEnd(n, " ");
  const ref = useRef<HTMLSpanElement>(null);
  useEco(ref, (el) => {
    const u = cycleOf(el);
    const cells = Array.from(el.children) as HTMLElement[];
    const side = Array.from(el.parentElement?.querySelectorAll<HTMLElement>(".imp-t__was, .imp-t__arrow") ?? []);
    const glyph = (x: number, i: number) => GLYPHS[(Math.floor(x * 16) + i * 7) % 26];
    return (t) => {
      const x = u(t);
      const o = x < 0.3 ? 1 - x / 0.3 : x < 2.8 ? 0 : clamp01((x - 2.8) / 0.4);
      side.forEach((s) => {
        setStyle(s, "opacity", o.toFixed(3));
        setStyle(s, "transform", `translateX(${(-10 * (1 - o)).toFixed(1)}px)`);
      });
      cells.forEach((c, i) => {
        const a1 = 0.15 + i * 0.06, b1 = a1 + 0.35 + i * 0.05;
        const a2 = 1.5 + i * 0.07, b2 = a2 + 0.45 + i * 0.06;
        const ch = x < a1 ? B[i] : x < b1 ? glyph(x, i) : x < a2 ? A[i] : x < b2 ? glyph(x, i) : B[i];
        if (c.textContent !== ch) {
          c.textContent = ch;
          c.animate?.([{ transform: "scaleY(0.12)" }, { transform: "scaleY(1)" }],
            { duration: 110, easing: "cubic-bezier(.23,1,.32,1)" });
        }
      });
    };
  });
  return (
    <span ref={ref} className="flap" role="img" aria-label={to}>
      {Array.from(B).map((ch, i) => <span key={i} className="flap__c" aria-hidden>{ch}</span>)}
    </span>
  );
}

// a 0 on top, then 9..0 three times: the reel starts and ends on a 0, so the
// jump from the end of one spin to the start of the next is invisible
const STRIP = [0, ...Array.from({ length: 30 }, (_, i) => 9 - (i % 10))];
const reelY = (idx: number) => `translateY(${((-idx / STRIP.length) * 100).toFixed(3)}%)`;

/** One slot-machine reel that spins and stops on 0. */
export function Reel() {
  const ref = useRef<HTMLSpanElement>(null);
  useEco(ref, (el) => {
    const u = cycleOf(el);
    const s = el.firstElementChild as HTMLElement;
    return (t) => {
      const x = u(t);
      const idx = x < 2.4 ? (STRIP.length - 1) * easeInOut(x / 2.4) : STRIP.length - 1;
      setStyle(s, "transform", reelY(idx));
    };
  });
  return (
    <span ref={ref} className="reel" role="img" aria-label="0">
      <span className="reel__s" style={{ transform: reelY(STRIP.length - 1) }} aria-hidden>
        {STRIP.map((d, i) => <span key={i}>{d}</span>)}
      </span>
    </span>
  );
}

const PTS = "0,80 30,74 55,76 80,60 105,52 130,34 160,26 200,8";

/** Enquiries: the line runs out through its tip, then draws itself again
 *  with a lamp riding the tip. At rest the tip answers the Attention dial. */
export function Spark() {
  const ref = useRef<SVGSVGElement>(null);
  useEco(ref, (el) => {
    const u = cycleOf(el);
    const line = el.querySelector("polyline") as SVGPolylineElement;
    const tip = el.querySelector(".spark-tip") as SVGGElement;
    const ring = el.querySelector(".spark-ring") as SVGCircleElement;
    const L = line.getTotalLength();
    line.style.strokeDasharray = `${L}`;
    let lastOff = "";
    return (t) => {
      const x = u(t);
      let off = 0, at = L, tipO = 1, rest = false;
      if (x < 0.5) { const k = easeIn(x / 0.5); off = -L * k; tipO = 1 - k; }
      else if (x < 0.6) { off = L; tipO = 0; at = 0; }
      else if (x < 2.3) { const e = easeOut((x - 0.6) / 1.7); off = L * (1 - e); at = L * e; }
      else rest = true;
      const o = off.toFixed(2);
      if (o !== lastOff) { lastOff = o; line.style.strokeDashoffset = o; }
      const pt = line.getPointAtLength(at);
      setStyle(tip, "transform", `translate(${pt.x.toFixed(2)}px, ${pt.y.toFixed(2)}px)`);
      setStyle(tip, "opacity", tipO.toFixed(3));
      const [s, ro] = rest ? ping(t, 4, 2) : [1, 0];
      setStyle(ring, "transform", `scale(${s.toFixed(3)})`);
      setStyle(ring, "opacity", ro.toFixed(3));
    };
  });
  return (
    <svg ref={ref} viewBox="-8 -8 216 100" className="imp-t__spark" fill="none" aria-hidden>
      <polyline points={PTS} stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <g className="spark-tip" style={{ transform: "translate(200px, 8px)" }}>
        <circle className="spark-ring" r="7" />
        <circle r="4.5" fill="#FFFFFF" />
      </g>
    </svg>
  );
}
