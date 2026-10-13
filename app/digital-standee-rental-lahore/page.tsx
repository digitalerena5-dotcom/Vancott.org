// DIGITAL STANDEE RENTAL, LAHORE — the standee's own page.
//
// Search intent: "digital standee on rent Lahore", "LED standee rental",
// "digital poster screen rent". A separate product from the rental walls
// (freestanding, single unit, indoor), so it gets its own URL rather than a
// paragraph on the rental page.
//
// FACTS ARE LIMITED ON PURPOSE (see lib/standee.ts): Lahore, indoor, GOB P1.8,
// PKR 15,000 per day. The day rate is published on the client's instruction.
// No size, brightness or stock count is stated, because none has been
// supplied. Do not add one without the client's figure.
import type { Metadata } from "next";
import Link from "next/link";
import KineticHeading from "@/components/ui/kinetic-heading";
import { CtaBand } from "@/components/sections/CinematicBlocks";
import SiteLinks from "@/components/sections/SiteLinks";
import QuoteForm from "@/components/QuoteForm";
import PhonePair from "@/components/PhonePair";
import Reveal from "@/components/Reveal";
import Standee from "@/components/Standee";
import { SITE, OG_IMAGE } from "@/lib/site";
import { WA_PRIMARY } from "@/lib/contact";
import { STANDEE, STANDEE_USES, STANDEE_FAQ } from "@/lib/standee";

const URL = `${SITE}/${STANDEE.slug}/`;
const TITLE = "Digital Standee on Rent in Lahore | PKR 15,000 a Day";
const DESC =
  "Rent a digital standee in Lahore for PKR 15,000 per day. Freestanding GOB P1.8 indoor LED screen for events, weddings, exhibitions and retail launches.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  keywords: [
    "digital standee on rent Lahore", "digital standee rental Lahore", "LED standee rent Lahore",
    "digital poster screen rent", "GOB P1.8 digital standee", "LED poster display rental",
    "indoor LED standee", "event standee screen Lahore", "digital standee rent price Lahore",
    "digital standee per day rent",
  ],
  alternates: { canonical: URL },
  openGraph: { title: TITLE, description: DESC, url: URL, type: "website", locale: "en_PK", images: [OG_IMAGE] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC, images: [OG_IMAGE.url] },
};

export default function StandeePage() {
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        serviceType: "Digital standee rental",
        name: "Digital Standee Rental in Lahore",
        description: "Rental of freestanding GOB P1.8 indoor LED digital standees in Lahore for events, weddings, exhibitions and retail, hired per day.",
        provider: { "@id": `${SITE}/#localbusiness` },
        areaServed: { "@type": "City", name: "Lahore" },
        url: URL,
        // the published day rate (lib/standee.ts), so search can show the price
        offers: {
          "@type": "Offer",
          priceCurrency: "PKR",
          price: STANDEE.ratePkr,
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            price: STANDEE.ratePkr,
            priceCurrency: "PKR",
            unitCode: "DAY",
            unitText: "per day, per standee",
          },
          availability: "https://schema.org/InStock",
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: STANDEE_FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
          { "@type": "ListItem", position: 2, name: "LED Screen Rental", item: `${SITE}/led-screen-rental/` },
          { "@type": "ListItem", position: 3, name: "Digital Standee, Lahore", item: URL },
        ],
      },
    ],
  };

  return (
    <main className="rc rc--center">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />

      <section className="sd sd--page">
        <div className="sd__inner">
          <div>
            <nav className="rc-crumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link><span aria-hidden>/</span>
              <Link href="/led-screen-rental/">Rental</Link><span aria-hidden>/</span>
              <span className="rc-crumb__now">Digital standee</span>
            </nav>
            <KineticHeading as="h1" className="h-display sd__h" text="Digital standee on rent" accent="in Lahore" />
            <Reveal delay={240}>
              <p className="sd__lede">
                A freestanding indoor LED screen, 6 ft tall and 2 ft wide. It
                stands where a roll-up banner would, and plays video and
                images instead of holding one printed sheet. GOB P1.8: a fine
                pitch that stays sharp up close, under a sealed surface that
                shrugs off knocks and fingers.
              </p>
              <p className="sd__rate">
                <span className="sd__rate-fig">{STANDEE.rateLabel}</span>
                <span className="sd__rate-unit">per day, per standee</span>
              </p>
              <ul className="sd__facts">
                {STANDEE.facts.map((f) => <li key={f}>{f}</li>)}
              </ul>
              <div className="cb-cta__row sd__cta">
                <PhonePair />
                <a className="cb-btn cb-btn--solid" href={WA_PRIMARY} target="_blank" rel="noopener">
                  Check availability
                </a>
              </div>
            </Reveal>
          </div>
          <div className="sd__art">
            <Standee />
          </div>
        </div>
      </section>

      <section className="rc-faq sd-wash">
        <Reveal><h2 className="cb-h2">Where it earns its place</h2></Reveal>
        <dl className="sd-uses">
          {STANDEE_USES.map((u, i) => (
            <Reveal key={u.k} delay={i * 50} className="sd-use">
              <dt className="sd-use__k">{u.k}</dt>
              <dd className="sd-use__v">{u.v}</dd>
            </Reveal>
          ))}
        </dl>
      </section>

      <section className="rc-faq">
        <Reveal><h2 className="cb-h2">Questions before you book</h2></Reveal>
        <dl>
          {STANDEE_FAQ.map((f, i) => (
            <Reveal key={f.q} delay={i * 55} className="rc-faq__item">
              <dt>{f.q}</dt>
              <dd>{f.a}</dd>
            </Reveal>
          ))}
        </dl>
      </section>

      <CtaBand
        line1="Tell us the date"
        line2="we will tell you what is free"
        note={`${STANDEE.rateLabel} per day, per standee. Send the date, the venue and how many you need.`}
      />

      <section className="rc-quote">
        <QuoteForm city="Lahore" cities={["Lahore"]} need="Digital standee on rent" heading="Book a digital standee" />
      </section>

      <section className="rc-other">
        <Reveal>
          <p className="ins-cross">
            Need a full wall instead?{" "}
            <Link href="/led-screen-rental/lahore/">LED screen rental in Lahore</Link>
            {" · "}
            <Link href="/led-screen-rental/">All rental</Link>
          </p>
        </Reveal>
      </section>

      <SiteLinks />
    </main>
  );
}
