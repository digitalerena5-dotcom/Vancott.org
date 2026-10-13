// RENTAL BAND — homepage entry point into the rental network.
//
// WHY IT EXISTS: rental is the intent that actually converts (first inbound
// calls came from secondary cities) but it had no homepage presence and the
// fourteen city pages were reachable only from each other. This puts them one
// click from the homepage, which is both a UX and an internal-linking fix.
//
// CONTENT GUARDRAIL (CLAUDE.md): no counts, no invented projects, no prices.
import Link from "next/link";
import Reveal from "@/components/Reveal";
import LedField from "@/components/ui/led-field";
import KineticHeading from "@/components/ui/kinetic-heading";
import PhonePair from "@/components/PhonePair";
// rentals run in four markets only; see lib/rental.ts
import { rentalCities } from "@/lib/rental";
const cities = rentalCities.map((r) => r.city);

export default function RentalBand() {
  return (
    <section id="rental" className="rb">
      <LedField variant="hero" count={22} seed={41} />

      <div className="rb__inner">
        <Reveal>
          <p className="cb-kicker">Screens on rent</p>
        </Reveal>

        <KineticHeading
          as="h2"
          className="rb__h cb-h2"
          text="One night."
          accent="No second take."
        />

        <Reveal delay={200}>
          <p className="rb__lede">
            Concerts, weddings, conferences and sport. The screen arrives with a
            structure, an engineer and spare modules on the same truck, then
            leaves when the event does.
          </p>
        </Reveal>

        <Reveal delay={280}>
          <ul className="rb__cities">
            {cities.map((c) => (
              <li key={c.slug}>
                <Link href={`/led-screen-rental/${c.slug}/`}>{c.name}</Link>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={340}>
          <div className="cb-cta__row rb__cta">
            <Link className="cb-btn cb-btn--solid" href="/led-screen-rental/">
              See rental
            </Link>
            <PhonePair />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
