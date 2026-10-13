// SMD SCREEN INSTALLATION — per city. The commercial, high-value counterpart
// to the rental city pages.
//
// PRICE INTENT WITHOUT PRICES: each page answers "SMD screen price in {city}"
// through cost factors and a survey CTA. No rate is published anywhere.
//
// CONTENT GUARDRAIL (CLAUDE.md): no invented projects, counts, testimonials or
// prices. `demand` describes what a market requires, never what we have
// supposedly done there. VANCOTT specifies, supplies, installs and supports —
// never "we build" about the panels.
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { installCities, getInstallCity, installIntent, COST_FACTORS, PRICING_MODEL, INSTALL_PROCESS, INSTALL_PRODUCTS } from "@/lib/install";
import KineticHeading from "@/components/ui/kinetic-heading";
import LedField from "@/components/ui/led-field";
import { StatBand, Bento, SpecList, CtaBand } from "@/components/sections/CinematicBlocks";
import SiteLinks from "@/components/sections/SiteLinks";
import Reveal from "@/components/Reveal";
import { SITE, OG_IMAGE } from "@/lib/site";
import { cityRobots } from "@/lib/cities";
import QuoteForm from "@/components/QuoteForm";
import PhonePair from "@/components/PhonePair";
import { PRIMARY, WA_PRIMARY, PHONES_SENTENCE } from "@/lib/contact";
import { rentalFor } from "@/lib/rental";
import ScrollBurnText from "@/components/ui/scroll-burn-text";


export function generateStaticParams() {
  return installCities.map((i) => ({ city: i.city.slug }));
}

export function generateMetadata({ params }: { params: { city: string } }): Metadata {
  const i = getInstallCity(params.city);
  if (!i) return {};
  const n = i.city.name;
  const url = `${SITE}/smd-screen-installation/${i.city.slug}/`;
  const title = `SMD Screen Installation ${n} | LED Displays`;
  // ≤155c including the longest city name
  const description = `SMD LED screen supply and installation in ${n}. Site survey, pitch specification, structure and after-sales support. Call ${PRIMARY.display}.`;
  return {
    title, description,
    keywords: installIntent(n),
    alternates: { canonical: url },
    robots: cityRobots(n),
    openGraph: { title, description, url, type: "website", locale: "en_PK", images: [OG_IMAGE] },
    twitter: { card: "summary_large_image", title, description, images: [OG_IMAGE.url] },
  };
}

export default function InstallCityPage({ params }: { params: { city: string } }) {
  const rec = getInstallCity(params.city);
  if (!rec) notFound();
  const { city, demand } = rec;
  const n = city.name;
  const rental = rentalFor(city.slug);
  const url = `${SITE}/smd-screen-installation/${city.slug}/`;

  const faq = [
    { q: `How much does an SMD screen cost in ${n}?`, a: `There is no flat rate, and a price quoted before seeing the site is a number designed to win a phone call. Cost follows pixel pitch, total area, indoor or outdoor construction, the structure carrying the screen and the power protection around it. Send the wall size and viewing distance on ${PHONES_SENTENCE} and we quote against your actual site in ${n}.` },
    { q: `How do you quote, per square foot or per project?`, a: `Both, depending on the tier. Mid-range installations in ${n} are quoted per square foot of screen, with structure, power protection and commissioning itemised separately so two quotations can be compared properly. High-end installations are quoted as a single price for the whole solution, because at that level the screen is the smaller part of the engineering. Travel, access and any steel or civil work are shown up front rather than appearing later.` },
    { q: `Do you survey sites in ${n}?`, a: `Yes. A survey is what makes a quotation comparable between suppliers, it fixes the pitch, the brightness, the structure and the power path in writing. Without one, two quotations are not describing the same screen.` },
    { q: `What pixel pitch is right for my site in ${n}?`, a: `Pitch follows viewing distance. A wall read from across a road needs a far coarser pitch than a screen people stand three metres from, and fine pitch on a distant screen is money spent on detail nobody can resolve.` },
    { q: `Who services the screen after installation in ${n}?`, a: `We do. Front-access cabinets allow a module to be replaced without dismantling the wall, and the part that matters is who attends and how quickly. Service runs from Lahore with regional coverage.` },
    { q: `Can you install on an existing structure?`, a: `Often, yes, but only after the structure is checked against the load. We would rather fabricate correctly than hang a screen on something that was never designed to carry one.` },
  ];

  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        serviceType: "LED screen supply and installation",
        name: `SMD Screen Installation in ${n}`,
        description: `Supply, installation, commissioning and support of SMD LED screens and video walls in ${n}.`,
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
          { "@type": "ListItem", position: 2, name: "SMD Screen Installation", item: `${SITE}/smd-screen-installation/` },
          { "@type": "ListItem", position: 3, name: n, item: url },
        ],
      },
    ],
  };

  return (
    <main className="rc">
      {/* dot-matrix shimmer, this page only */}
      <div className="rc-shim" aria-hidden><i /></div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />

      <section className="rc-hero">
        <LedField variant="hero" count={30} seed={city.slug.length * 7 + 5} />
        <nav className="rc-crumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link><span aria-hidden>/</span>
          <Link href="/smd-screen-installation/">Installation</Link><span aria-hidden>/</span>
          <span className="rc-crumb__now">{n}</span>
        </nav>
        <p className="cb-kicker">SMD screen installation · {n}</p>
        <KineticHeading as="h1" className="rc-h1 h-display" text="LED screens installed in" accent={n} />
        <Reveal delay={280}>
          <p className="rc-lede">{demand}</p>
          <div className="cb-cta__row rc-hero__cta">
            <PhonePair />
            <a className="cb-btn cb-btn--solid" href={WA_PRIMARY} target="_blank" rel="noopener">
              Book a site survey
            </a>
          </div>
        </Reveal>
      </section>

      <StatBand
        stats={[
          { value: "2001", label: "Outdoor advertising since" },
          { value: "P 0.9", unit: "and up", label: "Pitch range supplied" },
          { value: "IP65", label: "Outdoor-rated cabinets" },
          { value: "Local", label: `Survey and service in ${n}` },
        ]}
      />

      {/* kickers thinned deliberately: a small uppercase label above every
          section is the templated rhythm. The headings carry the sections. */}
      <Bento heading="Every kind of wall" items={INSTALL_PRODUCTS} />

      {/* price intent, answered without a rate */}
      <section className="ins-cost">
        <LedField variant="cell" count={14} seed={61} />
        <KineticHeading as="h2" className="cb-h2" text="What an SMD screen" accent={`costs in ${n}`} />
        <Reveal delay={200}>
          <p className="rc-lede ins-cost__lede">
            We quote against the site rather than publishing a rate, because the
            same size of wall can differ several times over in price. Mid-range
            work is priced per square foot; high-end installations are priced as a
            whole solution. These are the factors that move either figure.
          </p>
        </Reveal>
        <dl className="cb-list ins-cost__list">
          {COST_FACTORS.map((f, i) => (
            <Reveal key={f.k} delay={i * 50} className="cb-row">
              <dt className="cb-row__k">
                <span className="ins-cost__n" aria-hidden>{String(i + 1).padStart(2, "0")}</span>
                {f.k}
              </dt>
              <dd className="cb-row__v">{f.v}</dd>
            </Reveal>
          ))}
        </dl>
      </section>

      <SpecList heading="Per square foot, or per solution" items={PRICING_MODEL} />

      {/* HOW IT RUNS: the step-by-step sequence, moved here from the homepage
          (client direction). Each step rises, is read, and burns off as you
          scroll. The full text is also carried once, intact, for screen
          readers and search (see the sr-only paragraph in ScrollBurnText). */}
      <section className="ins-run" aria-label="How an installation runs">
        <Reveal><h2 className="cb-h2 ins-run__h">Surveyed before it is quoted</h2></Reveal>
        <ScrollBurnText
          runway="95vh"
          sections={INSTALL_PROCESS.map((s) => ({ lead: s.k, body: s.v }))}
        />
      </section>

      <section className="rc-areas">
        <LedField variant="cell" count={12} seed={73} />
        <Reveal>
          <p className="cb-kicker">Where we work in {n}</p>
          <h2 className="cb-h2">{n} and around it</h2>
          <ul className="rc-areas__list">
            {city.areas.map((a) => <li key={a}>{a}</li>)}
          </ul>
        </Reveal>
      </section>

      <section className="rc-faq">
        <LedField variant="cell" count={12} seed={89} />
        <Reveal><h2 className="cb-h2">The questions worth asking</h2></Reveal>
        <dl>
          {faq.map((f, i) => (
            <Reveal key={f.q} delay={i * 55} className="rc-faq__item">
              <dt>{f.q}</dt>
              <dd>{f.a}</dd>
            </Reveal>
          ))}
        </dl>
      </section>

      <CtaBand
        line1="Send us the wall"
        line2="we will send an engineer"
        note={`Site surveys in ${n} are usually arranged within the week.`}
      />

      {/* the form path, for buyers who will not open a chat cold */}
      <section className="rc-quote">
        <QuoteForm city={n} heading={`Get a quote for ${n}`} />
      </section>

      {/* cross-intent + sibling cities */}
      <section className="rc-other">
        <Reveal>
          <p className="cb-kicker">Also in {n}</p>
          <p className="ins-cross">
            {/* rentals run in four markets only (lib/rental.ts); no link where
                there is no rental page */}
            {rental && (
              <>
                Running an event instead?{" "}
                <Link href={`/led-screen-rental/${rental.city.slug}/`}>Screens on rent in {rental.city.name}</Link>
                {" · "}
              </>
            )}
            <Link href={`/led-screens/${city.slug}/`}>LED screens in {n}</Link>
          </p>
          <p className="cb-kicker ins-other__k">Installation across Pakistan</p>
          <ul className="rc-other__list">
            {installCities.filter((x) => x.city.slug !== city.slug).map((x) => (
              <li key={x.city.slug}>
                <Link href={`/smd-screen-installation/${x.city.slug}/`}>{x.city.name}</Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      <SiteLinks />
    </main>
  );
}
