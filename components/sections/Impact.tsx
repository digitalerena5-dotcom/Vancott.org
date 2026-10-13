// SERVER COMPONENT — zero client JS (Kinetic / CountUp stay client components).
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
  ArrowRight, Eye, Repeat2, RadioTower, BarChart3, LineChart, Timer, Printer,
} from "lucide-react";
import Kinetic from "@/components/Kinetic";
import CountUp from "@/components/CountUp";
import { cn } from "@/lib/utils";
import { WA_PRIMARY } from "@/lib/contact";

type Tone = "white" | "blue" | "ink";

function BentoCard({
  title, icon, description, children, tone = "white", className,
}: {
  children?: ReactNode;
  title: ReactNode;
  icon: ReactNode;
  description: ReactNode;
  tone?: Tone;
  className?: string;
}) {
  return (
    <section className={cn("imp-t", `imp-t--${tone}`, className)}>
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

      <div className="imp-grid">
        {/* hero, two rows down the left */}
        <BentoCard
          tone="blue"
          title="Attention"
          icon={<Eye size={22} />}
          description="More attention than static signage. Motion is what the eye can't ignore."
          className="imp-t--tall"
        >
          <div className="imp-t__foot imp-t__foot--hero">
            <span className="imp-t__lead">Up to</span>
            <span className="imp-t__fig"><CountUp end={4} suffix="×" /></span>
            <span className="imp-t__dial" aria-hidden><ArrowRight size={16} /></span>
          </div>
        </BentoCard>

        <BentoCard
          tone="white"
          title="Brand recall"
          icon={<Repeat2 size={22} />}
          description="Typical lift after going digital."
        >
          <div className="imp-t__foot">
            <span className="imp-t__fig"><CountUp end={30} prefix="+" suffix="%" /></span>
            <span className="imp-t__bar" style={{ width: "100%" }} />
            <span className="imp-t__bar" style={{ width: "52%" }} />
          </div>
        </BentoCard>

        <BentoCard
          tone="ink"
          title="Always broadcasting"
          icon={<RadioTower size={22} />}
          description="One screen, unlimited campaigns. Day rates by hour, not by month."
        >
          <div className="imp-t__foot">
            <span className="imp-t__fig">24/7</span>
          </div>
        </BentoCard>

        <BentoCard
          tone="white"
          title="Attention share"
          icon={<BarChart3 size={22} />}
          description={<span className="imp-t__note">Share of passer-by glances · illustrative</span>}
        >
          {/* full-height column with a flex-1 plot area, so the bar's percentage
              height resolves against a definite box */}
          <div className="imp-t__foot imp-t__plot">
            <div className="imp-t__col">
              <span className="imp-t__pct">24%</span>
              <div className="imp-t__track"><div className="imp-bar" style={{ height: "24%", background: "#0B0B0F" }} /></div>
              <span className="imp-t__cap">STATIC</span>
            </div>
            <div className="imp-t__col">
              <span className="imp-t__pct imp-t__pct--on">88%</span>
              <div className="imp-t__track"><div className="imp-bar" style={{ height: "88%", background: "#1E4DFF" }} /></div>
              <span className="imp-t__cap imp-t__cap--on">SMD LIVE</span>
            </div>
          </div>
        </BentoCard>

        <BentoCard
          tone="blue"
          title="Enquiries trend"
          icon={<LineChart size={22} />}
          description={<span className="imp-t__note">After go-live · illustrative</span>}
        >
          <div className="imp-t__foot">
            <svg viewBox="0 0 200 90" className="imp-t__spark" fill="none" aria-hidden>
              <polyline points="0,80 30,74 55,76 80,60 105,52 130,34 160,26 200,8"
                stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </BentoCard>

        <BentoCard
          tone="white"
          title="Campaign turnaround"
          icon={<Timer size={22} />}
          description="No printing, no mounting. Content swaps from a dashboard."
        >
          <div className="imp-t__foot imp-t__swap">
            <span className="imp-t__was">Weeks</span>
            <ArrowRight size={18} className="imp-t__arrow" />
            <span className="imp-t__now">Minutes</span>
          </div>
        </BentoCard>

        <BentoCard
          tone="white"
          title="Print &amp; reprint cost"
          icon={<Printer size={22} />}
          description="After install, pixels never need reprinting."
          className="imp-t--wide"
        >
          <div className="imp-t__foot">
            <span className="imp-t__fig imp-t__fig--blue"><CountUp end={0} prefix="₨ " /></span>
          </div>
        </BentoCard>

        {/* CTA closes the block across all three columns */}
        <div className="imp-t imp-t--ink imp-t--full">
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
              <ArrowRight size={15} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
