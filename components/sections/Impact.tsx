// SERVER COMPONENT. The motion lives in small client islands:
//   ImpactFX   runs the shared clock every tile is drawn from, and the hover light
//   widgets    counters, race bars, plot bars, eye, ON AIR clock, split-flap,
//              reel, self-drawing line, pings
// Motion runs for everyone, "reduce motion" included (client decision).
//
// THE ECOSYSTEM. Each tile has a TEMPO: `p` = its cycle length and `f` = when
// it first moves, both in beats of 0.6s (components/impact/eco.ts). A cycle is
// a short move out and back in, then a long rest on the real figure. The
// cycle lengths are all different (11 to 19 beats), so the tiles drift in and
// out of step and the wall never repeats the same picture, but every move
// lands on the shared beat. The Attention dial and the Enquiries tip ping on
// alternate beats; the ON AIR lamp blinks on the beat.
//
// THE IMPACT — a proper bento mosaic: SOLID panels, sharp corners, zero gaps.
// The tiles butt directly against one another and form a single rectangle, so
// the composition is read as one block rather than eight floating cards.
//
// NO TRANSPARENCY anywhere. Earlier passes used translucent dark cards over the
// page shader with a 10% gradient wash on top; the client's call is flat brand
// colour instead — white tiles carrying black or blue type, brand-blue and ink
// tiles carrying white. MovingGradient is therefore NOT used here (its whole
// job is a translucent wash) though the component remains for other sections.
//
// TILING: 3 columns. Attention runs two rows on the left, Print spans two on
// row three and the CTA spans all three at the foot, so the grid closes with no
// holes — which matters when there are no gaps to hide them.
//
// Celias tops out at 400 (no bold cut), so hierarchy is size and colour.
//
// CONTENT NOTE: figures are INDUSTRY-TYPICAL digital-signage outcomes, marked
// as such on-page. [CONFIRM WITH CLIENT] before publishing exact claims.
import type { ReactNode } from "react";
import {
  ArrowRight, Repeat2, RadioTower, BarChart3, LineChart, Timer, Printer,
} from "lucide-react";
import Kinetic from "@/components/Kinetic";
import ImpactFX from "@/components/impact/ImpactFX";
import {
  Counter, RaceBars, PlotBar, LiveEye, Ping, Nudge, LiveClock, FlapWord, Reel, Spark,
} from "@/components/impact/widgets";
import { cn } from "@/lib/utils";
import { WA_PRIMARY } from "@/lib/contact";

type Tone = "white" | "blue" | "ink";

function BentoCard({
  title, icon, description, children, tone = "white", className, p, f,
}: {
  children?: ReactNode;
  title: ReactNode;
  icon: ReactNode;
  description: ReactNode;
  tone?: Tone;
  className?: string;
  /** tempo, in beats: cycle length and first move */
  p: number;
  f: number;
}) {
  return (
    <section className={cn("imp-t", `imp-t--${tone}`, className)} data-p={p} data-f={f}>
      <header>
        <div className="imp-t__head">
          {icon}
          <p className="imp-t__title">{title}</p>
        </div>
      </header>
      <div className="imp-t__desc">{description}</div>
      {children}
    </section>
  );
}

export default function Impact() {
  return (
    <section id="impact" data-fx className="relative flex min-h-screen flex-col justify-center px-6 py-[12vh] md:px-12 lg:px-20">
      <Kinetic text="What changes when it switches on" className="h-display h-xl mb-4" />
      {/* was 12px at 40% white: the one line that says these figures are
          illustrative should be the easiest thing here to read, not the hardest */}
      <p className="mb-12 max-w-[58ch] text-sm font-light leading-relaxed text-white/70">
        Industry-typical outcomes for digital signage versus static media.
        Actual results depend on site, content and dwell time.
      </p>

      <ImpactFX>
        {/* hero, two rows down the left */}
        <BentoCard
          tone="blue"
          title="Attention"
          icon={<LiveEye />}
          description="More attention than static signage. Motion is what the eye can't ignore."
          className="imp-t--tall"
          p={13} f={3}
        >
          <div className="imp-t__foot imp-t__foot--hero">
            <span className="imp-t__lead">Up to</span>
            <span className="imp-t__fig"><Counter end={4} suffix="×" dur={1.3} land /></span>
            <span className="imp-t__dial" aria-hidden><Ping every={4} /><ArrowRight size={16} /></span>
          </div>
        </BentoCard>

        <BentoCard
          tone="white"
          title="Brand recall"
          icon={<Repeat2 size={22} />}
          description="Typical lift after going digital."
          p={15} f={5}
        >
          <div className="imp-t__foot">
            <span className="imp-t__fig"><Counter end={30} prefix="+" suffix="%" dur={1.7} /></span>
            <RaceBars />
          </div>
        </BentoCard>

        <BentoCard
          tone="ink"
          title="Always broadcasting"
          icon={<RadioTower size={22} />}
          description="One screen, unlimited campaigns. Day rates by hour, not by month."
          p={17} f={9}
        >
          <div className="imp-t__foot">
            <span className="imp-t__fig"><Counter end={24} suffix="/7" dur={1.2} /></span>
            <LiveClock />
          </div>
        </BentoCard>

        <BentoCard
          tone="white"
          title="Attention share"
          icon={<BarChart3 size={22} />}
          description={<span className="imp-t__note">Share of passer-by glances · illustrative</span>}
          p={14} f={7}
        >
          {/* full-height column with a flex-1 plot area, so the bar's percentage
              height resolves against a definite box */}
          <div className="imp-t__foot imp-t__plot">
            <div className="imp-t__col">
              <span className="imp-t__pct"><Counter end={24} suffix="%" dur={1.6} /></span>
              <div className="imp-t__track"><PlotBar kind="stall" height="24%" color="#0B0B0F" /></div>
              <span className="imp-t__cap">STATIC</span>
            </div>
            <div className="imp-t__col">
              <span className="imp-t__pct imp-t__pct--on"><Counter end={88} suffix="%" dur={1.1} delay={0.35} /></span>
              <div className="imp-t__track"><PlotBar kind="shoot" height="88%" color="#1E4DFF" /></div>
              <span className="imp-t__cap imp-t__cap--on">SMD LIVE</span>
            </div>
          </div>
        </BentoCard>

        <BentoCard
          tone="blue"
          title="Enquiries trend"
          icon={<LineChart size={22} />}
          description={<span className="imp-t__note">After go-live · illustrative</span>}
          p={11} f={4}
        >
          <div className="imp-t__foot">
            <Spark />
          </div>
        </BentoCard>

        <BentoCard
          tone="white"
          title="Campaign turnaround"
          icon={<Timer size={22} />}
          description="No printing, no mounting. Content swaps from a dashboard."
          p={16} f={11}
        >
          <div className="imp-t__foot imp-t__swap">
            <span className="imp-t__was">Weeks</span>
            <ArrowRight size={18} className="imp-t__arrow" />
            <FlapWord from="Weeks" to="Minutes" />
          </div>
        </BentoCard>

        <BentoCard
          tone="white"
          title="Print &amp; reprint cost"
          icon={<Printer size={22} />}
          description="After install, pixels never need reprinting."
          className="imp-t--wide"
          p={19} f={13}
        >
          <div className="imp-t__foot">
            <span className="imp-t__fig imp-t__fig--blue">₨ <Reel /></span>
          </div>
        </BentoCard>

        {/* CTA closes the block across all three columns */}
        <div className="imp-t imp-t--ink imp-t--full" data-p={8} data-f={6}>
          <p className="imp-t__title imp-t__title--cta">READY TO MEASURE YOURS?</p>
          <div className="imp-t__ctarow">
            <p className="imp-t__ctah">
              Put a screen on your wall
              <br />
              and watch the numbers move.
            </p>
            <a
              href={WA_PRIMARY}
              target="_blank"
              rel="noopener noreferrer"
              className="imp-t__btn"
              data-hover
            >
              GET A QUOTE
              <Nudge every={8} shift={2}><ArrowRight size={15} /></Nudge>
            </a>
          </div>
        </div>
      </ImpactFX>
    </section>
  );
}
