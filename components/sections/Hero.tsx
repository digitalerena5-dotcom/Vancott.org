"use client";

// Hero v3, monumental centered statement over the vivid ambient. No imagery,
// no canvas: the breathing royal-blue background is the visual. Glass CTAs.
import { ArrowDown } from "lucide-react";
import Scramble from "@/components/Scramble";
import TextCycle from "@/components/TextCycle";
import { InteractiveHoverButton } from "@/components/ui/interactive-hover-button";
import type Lenis from "lenis";
import { openWhatsApp } from "@/lib/contact";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-6 text-center"
    >
      {/* whiter + a soft dark halo so it stays legible over the bright part of
          the shader (it was barely visible in --blue-400). */}
      <p
        className="hud mb-10 md:mb-8"
        style={{ color: "rgba(255,255,255,0.94)", textShadow: "0 1px 16px rgba(3,3,10,0.55)" }}
      >
        <Scramble text="OUTDOOR ADVERTISING SINCE 2001. NOW EVERY WALL IS A SIGNAL" />
      </p>

      {/* clamp min lowered 3rem -> 2.5rem so the longest line ("LED SCREENS,")
          still fits a 320px device. 8.5vw only drops below 3rem under ~350px,
          so rendering at 375px and up is byte-identical to before. */}
      <h1 className="h-display mx-auto" style={{ fontSize: "clamp(2.5rem,8.5vw,8.5rem)", lineHeight: 0.98, maxWidth: "13ch", textWrap: "balance" }}>
        {/* The {" "} between lines are for the text, not the layout: .hero-line
            is display:block, so they add no visual space, but without them the
            H1 reads "LED screens,engineeredfor Pakistan". */}
        <span className="hero-line">
          <span style={{ animationDelay: "0.05s" }}>LED screens,</span>
        </span>{" "}
        <span className="hero-line">
          <span className="shimmer-text" style={{ animationDelay: "0.18s" }}>
            engineered
          </span>
        </span>{" "}
        <span className="hero-line">
          <span style={{ animationDelay: "0.31s" }}>for Pakistan</span>
        </span>
      </h1>

      <p className="mt-9 flex flex-wrap items-baseline justify-center gap-x-2 gap-y-1 text-sm font-light text-white/70 md:text-base">
        {/* CLAIM GUARDRAIL: VANCOTT does not manufacture screens. We are an
            authorised Hikvision dealer and System Integrator; we specify,
            supply, install and support. Never write "we build" or "in-house"
            about the panels themselves. */}
        <span>We supply and install</span>
        <TextCycle
          words={["Outdoor SMD", "Indoor SMD", "Flexible LED", "COB Fine-Pitch", "Video Walls"]}
          className="font-normal"
        />
        <span>across Pakistan.</span>
      </p>

      <div className="mt-11 flex flex-wrap items-center justify-center gap-4">
        <InteractiveHoverButton
          text="See the work"
          className="w-52"
          onClick={() => {
            const l = (window as Window & { __lenis?: Lenis }).__lenis;
            const el = document.querySelector("#work");
            if (l && el) l.scrollTo(el as HTMLElement);
            else el?.scrollIntoView({ behavior: "smooth" });
          }}
        />
        <InteractiveHoverButton
          text="Get a Quote"
          className="w-52"
          onClick={openWhatsApp}
        />
      </div>

      <div className="absolute bottom-8 left-0 right-0 flex items-end justify-between px-6 md:px-12">
        <p className="hud hud--dim hidden md:block">EST. 2001. LAHORE</p>
        <div className="flex flex-col items-center gap-3">
          <ArrowDown size={14} className="animate-bounce text-blue-400" />
        </div>
        <p className="hud hud--dim hidden md:block">SMD · COB · OOH</p>
      </div>
    </section>
  );
}
