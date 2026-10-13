"use client";

// Clip-path social links (client-supplied component, adapted to VANCOTT):
// react-icons dep dropped (lucide only), shadcn tokens → brand palette,
// hover fill = brand gradient.
//
// PERF: the directional clip reveal was the only reason framer-motion was on
// the homepage. clip-path is a compositor-friendly property, so a plain CSS
// transition reproduces it exactly, we just set the polygon on the element and
// let the browser tween it. Drops ~40kB of JS from the initial bundle.
import { useRef } from "react";
import { Mail, MessageCircle, Linkedin, Instagram, Facebook, type LucideIcon } from "lucide-react";
import { WA_PRIMARY } from "@/lib/contact";

const NO_CLIP = "polygon(0 0, 100% 0, 100% 100%, 0% 100%)";
const BOTTOM_RIGHT_CLIP = "polygon(0 0, 100% 0, 0 0, 0% 100%)";
const TOP_RIGHT_CLIP = "polygon(0 0, 0 100%, 100% 100%, 0% 100%)";
const BOTTOM_LEFT_CLIP = "polygon(100% 100%, 100% 0, 100% 100%, 0 100%)";
const TOP_LEFT_CLIP = "polygon(0 0, 100% 0, 100% 100%, 100% 0)";

// which polygon the fill enters FROM / exits TO, per nearest edge
const ENTRANCE: Record<string, string> = {
  left: BOTTOM_RIGHT_CLIP,
  bottom: BOTTOM_RIGHT_CLIP,
  top: BOTTOM_RIGHT_CLIP,
  right: TOP_LEFT_CLIP,
};
const EXIT: Record<string, string> = {
  left: TOP_RIGHT_CLIP,
  bottom: TOP_RIGHT_CLIP,
  top: TOP_RIGHT_CLIP,
  right: BOTTOM_LEFT_CLIP,
};

function LinkBox({ Icon, href, label }: { Icon: LucideIcon; href: string; label: string }) {
  const fill = useRef<HTMLDivElement>(null);
  // "#" = profile not supplied yet: render but don't navigate to a broken tab
  const pending = href === "#";

  const nearestSide = (e: React.MouseEvent) => {
    const box = e.currentTarget.getBoundingClientRect();
    return [
      { p: Math.abs(box.left - e.clientX), side: "left" },
      { p: Math.abs(box.right - e.clientX), side: "right" },
      { p: Math.abs(box.top - e.clientY), side: "top" },
      { p: Math.abs(box.bottom - e.clientY), side: "bottom" },
    ].sort((a, b) => a.p - b.p)[0].side;
  };

  // set the start polygon with transitions off, then flip to the end polygon on
  // the next frame so the browser has a from/to pair to tween between
  const run = (from: string, to: string, easing: string) => {
    const el = fill.current;
    if (!el) return;
    el.style.transition = "none";
    el.style.clipPath = from;
    requestAnimationFrame(() => {
      el.style.transition = `clip-path 200ms ${easing}`;
      el.style.clipPath = to;
    });
  };

  return (
    <a
      href={pending ? undefined : href}
      target={pending ? undefined : "_blank"}
      rel={pending ? undefined : "noopener noreferrer"}
      aria-label={pending ? `${label} (coming soon)` : label}
      aria-disabled={pending || undefined}
      data-hover={pending ? undefined : ""}
      onClick={pending ? (e) => e.preventDefault() : undefined}
      onMouseEnter={(e) => run(ENTRANCE[nearestSide(e)], NO_CLIP, "ease-out")}
      onMouseLeave={(e) => run(NO_CLIP, EXIT[nearestSide(e)], "ease-in")}
      // keyboard parity: the fill should also reveal on focus, not just hover
      onFocus={() => run(BOTTOM_RIGHT_CLIP, NO_CLIP, "ease-out")}
      onBlur={() => run(NO_CLIP, TOP_RIGHT_CLIP, "ease-in")}
      className={`relative grid h-24 w-full place-content-center bg-[#030408] text-white outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#60A5C2] sm:h-32 md:h-40 ${
        pending ? "cursor-default opacity-40" : ""
      }`}
    >
      <Icon size={30} strokeWidth={1.25} aria-hidden />
      {/* high-contrast fill on interaction (white on our dark theme) */}
      <div
        ref={fill}
        aria-hidden
        style={{ clipPath: BOTTOM_RIGHT_CLIP, background: "#eef4ff", color: "#02040f" }}
        className="absolute inset-0 grid place-content-center motion-reduce:transition-none"
      >
        <Icon size={30} strokeWidth={1.25} />
      </div>
    </a>
  );
}

// [CONFIRM WITH CLIENT] LinkedIn / Facebook URLs, placeholders until the
// client supplies the real profiles.
export function ClipPathLinks() {
  return (
    // full-bleed: horizontal rules only, no side borders, sits edge to edge
    <div className="w-full divide-y divide-white/10 border-y border-white/10">
      <div className="grid grid-cols-2 divide-x divide-white/10">
        <LinkBox Icon={Mail} href="mailto:Vancott2@gmail.com" label="Email VANCOTT" />
        <LinkBox Icon={MessageCircle} href={WA_PRIMARY} label="WhatsApp VANCOTT" />
      </div>
      <div className="grid grid-cols-3 divide-x divide-white/10">
        <LinkBox Icon={Linkedin} href="https://pk.linkedin.com/in/waseem-manzoor-21aa7453" label="VANCOTT on LinkedIn" />
        <LinkBox Icon={Instagram} href="https://www.instagram.com/vancottvisuals/" label="VANCOTT on Instagram" />
        <LinkBox Icon={Facebook} href="https://www.facebook.com/profile.php?id=61578126334345" label="VANCOTT on Facebook" />
      </div>
    </div>
  );
}
