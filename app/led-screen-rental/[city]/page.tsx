// LED SCREEN RENTAL — per city.
//
// WHY: rental is the intent that actually converts (first inbound calls came
// from secondary cities) and its search terms are city-shaped and near-
// uncontested ("smd screen rent in islamabad" measured KD 0). The single
// national rental page cannot rank sharply for fourteen cities at once.
//
// CONTENT GUARDRAIL (CLAUDE.md): no invented projects, counts, testimonials or
// prices. Localities come from cities.ts. Everything describing what a market
// needs is written as a requirement, never as a claim about work done there.
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { rentalCities, getRentalCity, rentalIntent, INCLUDED, rentalCityNames } from "@/lib/rental";
import PhonePair from "@/components/PhonePair";
import { PRIMARY, WA_PRIMARY, PHONES_SENTENCE } from "@/lib/contact";
import KineticHeading from "@/components/ui/kinetic-heading";
import { StatBand, Bento, SpecList, CtaBand } from "@/components/sections/CinematicBlocks";
import SiteLinks from "@/components/sections/SiteLinks";
import Reveal from "@/components/Reveal";
import LedField from "@/components/ui/led-field";
import { SITE, OG_IMAGE } from "@/lib/site";
import QuoteForm from "@/components/QuoteForm";


export function generateStaticParams() {
  return rentalCities.map((r) => ({ city: r.city.slug }));
}

export function generateMetadata({ params }: { params: { city: string } }): Metadata {
  const r = getRentalCity(params.city);
  if (!r) return {};
  const n = r.city.name;
  const url = `${SITE}/led-screen-rental/${r.city.slug}/`;
  // ≤60c, keyword-led; the twin-city name is long, so it drops the suffix
  const full = `LED Screen Rental ${n} | SMD Screen on Rent`;
  const title = full.length <= 60 ? full : `LED Screen Rental ${n}`;
  const description = `Rent SMD LED screens in ${n} for weddings, concerts and corporate events. Delivery, rigging and an on-site operator. Call ${PRIMARY.display}.`;
  return {
    title,
    description,
    keywords: rentalIntent(n),
    alternates: { canonical: url },
    // every rental market is a deliberate, client-chosen one: all indexed
    openGraph: { title, description, url, type: "website", locale: "en_PK", images: [OG_IMAGE] },
    twitter: { card: "summary_large_image", title, description, images: [OG_IMAGE.url] },
  };
}

export default function RentalCityPage({ params }: { params: { city: string } }) {
  const r = getRentalCity(params.city);
  if (!r) notFound();
  const { city, demand, occasions } = r;
  const n = city.name;
  const url = `${SITE}/led-screen-rental/${city.slug}/`;

  const faq = [
    { q: `How much does it cost to rent an LED screen in ${n}?`, a: `There is no flat rate. Rental is priced on screen size, indoor or outdoor specification, the number of days, the structure needed and how far the truck travels. Send the venue, date and rough wall size on ${PHONES_SENTENCE} and we quote against the actual job.` },
    { q: `How far in advance should I book a screen in ${n}?`, a: `Event work is usually decided within the same week, and we plan for that. Earlier is better during wedding season, when both screens and crews get committed quickly, but a short-notice booking is worth a call rather than an assumption.` },
    { q: `Do you supply an operator with the screen?`, a: `Yes. An engineer stays on site for the duration of the event. Rental is a service, not a delivery. Spare modules and power travel with the screen rather than sitting in another city.` },
    { q: `Can the screen be used outdoors in ${n}?`, a: `Yes. Outdoor rentals use sealed IP65-rated cabinets and run at high brightness so the picture holds against daylight. Indoor panels are not suitable outdoors and fail quickly if used that way.` },
    { q: `What content can you display?`, a: `Whatever you bring: a video file, a slideshow, a live camera feed, or a laptop output. We take the feed and handle the scaling and the switching on site.` },
  ];

  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        serviceType: "LED screen rental",
        name: `LED Screen Rental in ${n}`,
        description: `SMD LED screen and video wall rental in ${n} for weddings, concerts, corporate events and sport, including delivery, rigging and an on-site operator.`,
        // one business entity site-wide, defined in app/layout.tsx
        provider: { "@id": `${SITE}/#localbusiness` },
        areaServed: { "@type": "City", name: n },
        url,
      },
      { "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
          { "@type": "ListItem", position: 2, name: "LED Screen Rental", item: `${SITE}/led-screen-rental/` },
          { "@type": "ListItem", position: 3, name: n, item: url },
        ],
      },
    ],
  };

  return (
    <main className="rc">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />

      {/* ---------- HERO ---------- */}
      <section className="rc-hero">
        <LedField variant="hero" count={30} seed={17} />
        <nav className="rc-crumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link><span aria-hidden>/</span>
          <Link href="/led-screen-rental/">Rental</Link><span aria-hidden>/</span>
          <span className="rc-crumb__now">{n}</span>
        </nav>
        <p className="cb-kicker">SMD screen on rent · {n}</p>
        <KineticHeading
          as="h1"
          className="rc-h1 h-display"
          text="LED screen rental in"
          accent={n}
        />
        <Reveal delay={280}>
          <p className="rc-lede">{demand}</p>
          <div className="cb-cta__row rc-hero__cta">
            <PhonePair />
            <a className="cb-btn cb-btn--solid" href={WA_PRIMARY} target="_blank" rel="noopener">
              WhatsApp for a same-week quote
            </a>
          </div>
        </Reveal>
      </section>

      <StatBand
        stats={[
          { value: "2001", label: "Outdoor advertising since" },
          { value: "IP65", label: "Outdoor-rated cabinets" },
          { value: "6500", unit: "nits", label: "Daylight readable" },
          { value: "On-site", label: "Engineer for the event" },
        ]}
      />

      <Bento
        heading="Every kind of night"
        items={occasions.map((o) => ({
          title: o,
          body: BENTO_COPY[o] ?? "Screen, structure and operator specified to the venue and the viewing distance.",
          span: o === occasions[0] ? "wide" : "normal",
        }))}
      />

      {/* kicker dropped: the heading is the label (see installation page) */}
      <SpecList heading="A crew and a plan, not a delivery" items={INCLUDED} />

      {/* ---------- AREAS ---------- */}
      <section className="rc-areas">
        <LedField variant="cell" count={12} seed={73} />
        <Reveal>
          <p className="cb-kicker">Where we deliver</p>
          <h2 className="cb-h2">{n} and around it</h2>
          <ul className="rc-areas__list">
            {city.areas.map((a) => <li key={a}>{a}</li>)}
          </ul>
        </Reveal>
      </section>

      {/* ---------- FAQ ---------- */}
      <section className="rc-faq">
        <LedField variant="cell" count={12} seed={89} />
        <Reveal><h2 className="cb-h2">Questions worth asking first</h2></Reveal>
        <dl>
          {faq.map((f, i) => (
            <Reveal key={f.q} delay={i * 60} className="rc-faq__item">
              <dt>{f.q}</dt>
              <dd>{f.a}</dd>
            </Reveal>
          ))}
        </dl>
      </section>

      <CtaBand
        line1={`Tell us the date`}
        line2={`we will tell you the screen`}
        note={`Rental enquiries for ${n} are usually answered the same day.`}
      />

      {/* the form path, for buyers who will not open a chat cold */}
      <section className="rc-quote">
        <QuoteForm city={n} cities={rentalCityNames} heading={`Get a rental quote for ${n}`} />
      </section>

      {/* ---------- OTHER CITIES ---------- */}
      <section className="rc-other">
        <Reveal>
          {city.slug === "lahore" && (
            <p className="ins-cross">
              Need a single freestanding screen?{" "}
              <Link href="/digital-standee-rental-lahore/">Digital standee on rent in Lahore</Link>
            </p>
          )}
          <p className="cb-kicker">Other rental markets</p>
          <ul className="rc-other__list">
            {rentalCities.filter((x) => x.city.slug !== city.slug).map((x) => (
              <li key={x.city.slug}>
                <Link href={`/led-screen-rental/${x.city.slug}/`}>{x.city.name}</Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      <SiteLinks />
    </main>
  );
}

const BENTO_COPY: Record<string, string> = {
  Concerts: "High-brightness walls and rigged structures that hold a crowd's attention from the back of the field.",
  "Corporate events": "Conference and briefing screens with clean cabling, fine pitch and a feed that switches without a pause.",
  Weddings: "Outdoor and hall screens sized to the venue, delivered and struck around your schedule.",
  "Product launches": "Fine-pitch walls where the product has to look exactly as it does in the room.",
  "Sports screenings": "Daylight-readable outdoor walls with a live camera or broadcast feed.",
  Exhibitions: "Stand-scale screens and video walls built into the booth structure.",
  "Political jalsas": "Large outdoor walls, ground-supported, engineered for open ground and long viewing distances.",
  "Religious gatherings": "Screens sized for very large congregations, with clear sightlines and unobtrusive structure.",
  "Trade fairs": "Booth and hall screens that survive a multi-day run and a lot of handling.",
};
