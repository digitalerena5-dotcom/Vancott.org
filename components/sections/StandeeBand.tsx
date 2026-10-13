// DIGITAL STANDEE — the homepage's single mention, straight after the rental
// band, leading to the standee's own page (client direction).
//
// Same pattern as RentalBand: a short statement, the facts, one button.
// Facts and copy come from lib/standee.ts; nothing here invents a spec.
import Link from "next/link";
import Reveal from "@/components/Reveal";
import Standee from "@/components/Standee";
import { STANDEE } from "@/lib/standee";

export default function StandeeBand() {
  return (
    <section id="standee" className="sd">
      <div className="sd__inner">
        <div>
          <Reveal>
            <h2 className="h-display sd__h">
              Digital standee{" "}
              <span className="shimmer-text">on rent</span>
            </h2>
          </Reveal>
          <Reveal delay={160}>
            <p className="sd__lede">
              A freestanding indoor LED screen, GOB P1.8, that plays your
              content where a printed banner would have stood. On rent in
              Lahore, by the day.
            </p>
            <p className="sd__rate">
              <span className="sd__rate-fig">{STANDEE.rateLabel}</span>
              <span className="sd__rate-unit">per day</span>
            </p>
            <ul className="sd__facts">
              {STANDEE.facts.map((f) => <li key={f}>{f}</li>)}
            </ul>
            <div className="cb-cta__row sd__cta">
              <Link className="cb-btn cb-btn--solid" href={`/${STANDEE.slug}/`}>
                See the standee
              </Link>
            </div>
          </Reveal>
        </div>
        <div className="sd__art">
          <Standee />
        </div>
      </div>
    </section>
  );
}
