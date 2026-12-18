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
      /* PHONES (client direction): the hero no longer fills the whole screen.
         Its ~415px block sat in 100svh with ~200px of empty space above and
         below it. It now sizes to its content: the top padding clears the
         64px bar plus breathing room, the bottom clears the scroll cue.
         DESKTOP keeps the full-screen statement. */
      className="relative flex min-h-[78svh] flex-col items-center justify-center overflow-hidden px-6 pb-24 pt-28 text-center md:min-h-[100svh] md:pb-16 md:pt-16"
    >
      {/* whiter + a soft dark halo so it stays legible over the bright part of
          the shader (it was barely visible in --blue-400).
          PHONES: two deliberate lines broken at the full stop. Left to wrap on
          its own it broke mid-phrase and the two lines were visibly uneven. */}
      <p
        className="hud mb-8 md:mb-8"
        style={{ color: "rgba(255,255,255,0.94)", textShadow: "0 1px 16px rgba(3,3,10,0.55)" }}
      >
        <span className="block md:inline">
          <Scramble text="OUTDOOR ADVERTISING SINCE 2001." />
        </span>{" "}
        <span className="mt-2 block md:mt-0 md:inline">
          <Scramble text="NOW EVERY WALL IS A SIGNAL" />
        </span>
      </p>

      {/* clamp min lowered 3rem -> 2.5rem so the longest line ("LED SCREENS,")
          still fits a 320px device. 8.5vw only drops below 3rem under ~350px,
          so rendering at 375px and up is byte-identical to before. */}
      {/* H1 leads with "SMD & LED screens" (client-approved, Nov 2026): SMD is
          the term Pakistani buyers actually search. The first line is longer
          than before, so the size cap and measure were adjusted to keep three
          lines on desktop. */}
      <h1 className="h-display mx-auto" style={{ fontSize: "clamp(2.3rem,7.4vw,7.4rem)", lineHeight: 1.05, maxWidth: "17ch", textWrap: "balance" }}>
        {/* The {" "} between lines are for the text, not the layout: .hero-line
            is display:block, so they add no visual space, but without them the
            H1 reads "LED screens,engineeredfor Pakistan". */}
        <span className="hero-line">
          <span style={{ animationDelay: "0.05s" }}>SMD &amp; LED screens,</span>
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

      {/* PHONES: three fixed lines, the cycling word alone in the middle.
          Inline, each new word changed the line's width, the sentence re-wrapped
          every 2.1s and the whole block jumped. On its own line the word can
          change width without moving anything else. */}
      <p className="mt-8 flex flex-col items-center gap-y-1.5 text-[0.95rem] font-light leading-relaxed text-white/75 md:mt-9 md:flex-row md:flex-wrap md:items-baseline md:justify-center md:gap-x-2 md:text-base md:text-white/70">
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

      <div className="mt-10 flex flex-wrap md:mt-11 items-center justify-center gap-4">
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
