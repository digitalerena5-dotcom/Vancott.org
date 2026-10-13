// SMD SCREEN INSTALLATION — the national commercial page.
//
// THE GAP THIS FILLS: the site had a rental page and no installation page.
// Rental converted; installation produced nothing, because installation intent
// had nowhere to land. This is the counterpart.
//
// PRICE INTENT WITHOUT PRICES (client direction): "SMD screen price Pakistan"
// is the highest commercial-intent term in this market, and the two sites
// ranking above us publish rate tables. We answer the same question through
// COST FACTORS and end in a quotation, publishing no rate.
import type { Metadata } from "next";
import Link from "next/link";
import { installCities, COST_FACTORS, PRICING_MODEL, INSTALL_PROCESS, INSTALL_PRODUCTS } from "@/lib/install";
import KineticHeading from "@/components/ui/kinetic-heading";
import LedField from "@/components/ui/led-field";
import { StatBand, Bento, SpecList, CtaBand } from "@/components/sections/CinematicBlocks";
import SiteLinks from "@/components/sections/SiteLinks";
import QuoteForm from "@/components/QuoteForm";
import Reveal from "@/components/Reveal";
import Halftone from "@/components/ui/halftone";
import HalftoneStat from "@/components/ui/halftone-stat";
import SignalFlow from "@/components/ui/signal-flow";
import { SITE, OG_IMAGE } from "@/lib/site";
import PhonePair from "@/components/PhonePair";
import { WA_PRIMARY, PHONES_SENTENCE } from "@/lib/contact";

const URL = `${SITE}/smd-screen-installation/`;

export const metadata: Metadata = {
  title: "SMD Screen Installation Pakistan | LED Display Supply",
  description:
    "SMD LED screen supply and installation across Pakistan. Site survey, pitch specification, structure and after-sales support since 2001.",
  keywords: [
    "SMD screen installation Pakistan", "SMD screen price in Pakistan", "LED screen installation",
    "LED display supplier Pakistan", "outdoor LED screen Pakistan", "video wall installation",
    "digital billboard Pakistan", "LED screen cost Pakistan", "SMD screen company Pakistan",
  ],
  alternates: { canonical: URL },
  openGraph: {
    title: "SMD Screen Installation Pakistan | LED Display Supply",
    description:
      "SMD LED screen supply and installation across Pakistan, surveyed, specified, installed and supported.",
    url: URL, type: "website", locale: "en_PK",
    images: [OG_IMAGE],
  },
  twitter: { card: "summary_large_image", title: "SMD Screen Installation Pakistan", description: "Supply and installation of SMD LED screens across Pakistan.", images: [OG_IMAGE.url] },
};

const FAQ = [
  {
    q: "How do you quote, per square foot or per project?",
    a: "Both, depending on the tier. Mid-range installations are quoted per square foot of screen, with structure, power protection and commissioning itemised separately so two quotations can actually be compared. High-end installations are quoted as a single price for the whole solution, because at that level the screen is the smaller part of the engineering and a rate per foot would misrepresent the job. Travel, access and any steel or civil work are always shown separately rather than appearing later.",
  },
  {
    q: "How much does an SMD screen cost in Pakistan?",
    a: "There is no single rate, and any supplier quoting one before seeing the site is guessing. Cost is driven by pixel pitch, total area, indoor or outdoor construction, the structure needed to carry the screen and the power protection around it. Pitch alone can multiply the figure several times over for the same size of wall. Send the wall size and viewing distance on " + PHONES_SENTENCE + " and we quote against the actual site.",
  },
  {
    q: "What pixel pitch do I need?",
    a: "Pitch follows viewing distance. A screen people stand three metres from needs a far finer pitch than a facade read from across a road, and paying for fine pitch on a distant screen is money spent on resolution nobody can resolve. We specify it from the survey rather than from a catalogue.",
  },
  {
    q: "How long does an installation take?",
    a: "The screen itself is usually the fastest part. Fabrication, structure and site access set the schedule, and work at height or over a road often has to happen at night. We give a date range after the survey, not before it.",
  },
  {
    q: "What happens when a module fails?",
    a: "Front-access cabinets let a module be swapped without dismantling the wall, which is why we specify them. What matters more is who attends and how fast, and whether spares are held locally rather than ordered from abroad.",
  },
  {
    q: "Do you install screens outside your main cities?",
    a: "Yes. Installation and service run nationwide. Travel and access are priced in the quotation up front rather than added afterwards.",
  },
  {
    q: "Can you take over a screen someone else installed?",
    a: "Often, yes. We survey what is there, tell you honestly what is serviceable and what is not, and quote repair or replacement separately so the decision stays yours.",
  },
];

export default function InstallationPage() {
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        serviceType: "LED screen supply and installation",
        name: "SMD Screen Installation in Pakistan",
        description: "Supply, installation, commissioning and support of SMD LED screens and video walls across Pakistan.",
        // one business entity site-wide, defined in app/layout.tsx
        provider: { "@id": `${SITE}/#localbusiness` },
        areaServed: installCities.map((i) => ({ "@type": "City", name: i.city.name })),
        url: URL,
      },
      { "@type": "FAQPage", mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
          { "@type": "ListItem", position: 2, name: "SMD Screen Installation", item: URL },
        ],
      },
    ],
  };

  return (
    <main className="rc rc--center">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />

      {/* HALFTONE — full-bleed. The product's own rendering method used as the
          image treatment: a real installation resolved into a pixel matrix. */}
      <section className="htb htb--bleed">
        <Reveal className="htb__bleedart">
          <Halftone
            src="/bg/led-hall.jpg"
            cell={7}
            maxScale={0.62}
            gamma={0.6}
            floor={0.14}
            color="#7fa8ff"
            ratio={21 / 9}
          />
        </Reveal>
        <div className="htb__below">
          <Reveal>
            <p className="htb__cap">A VANCOTT wall, resolved at pixel level</p>
          </Reveal>
          <Reveal delay={120}>
            <p className="cb-kicker">Resolution is the product</p>
            <h2 className="htb__h">
              Every wall is{" "}
              <span className="shimmer-text">a grid of decisions</span>
            </h2>
            <p className="rc-lede htb__lede">
              Pitch, brightness and viewing distance decide what a screen can
              actually resolve. Specify them from the site and the picture holds
              from the far kerb; specify them from a catalogue and it does not.
            </p>
          </Reveal>
        </div>
      </section>


      <section className="rc-hero">
        <LedField variant="hero" count={34} seed={23} />
        <nav className="rc-crumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link><span aria-hidden>/</span>
          <span className="rc-crumb__now">SMD screen installation</span>
        </nav>
        <p className="cb-kicker">Supply · install · support</p>
        <KineticHeading as="h1" className="rc-h1 h-display" text="Screens that stay" accent="switched on" />
        <Reveal delay={280}>
          <p className="rc-lede">
            Anyone can sell you a wall of LEDs. The difference shows up in the
            second year, in the structure holding it, the power protecting it and
            whether somebody answers when a module fails.
          </p>
          <div className="cb-cta__row rc-hero__cta">
            <PhonePair />
            <a className="cb-btn cb-btn--solid" href={WA_PRIMARY} target="_blank" rel="noopener">
              Get a survey
            </a>
          </div>
        </Reveal>
      </section>

      <StatBand
        stats={[
          { value: "2001", label: "Outdoor advertising since" },
          { value: "P 0.9", unit: "and up", label: "Pitch range supplied" },
          { value: "IP65", label: "Outdoor-rated cabinets" },
          { value: "14", label: "Cities surveyed and serviced" },
        ]}
      />

      <Bento kicker="What we install" heading="Every kind of wall" items={INSTALL_PRODUCTS} variant="swiss" />

      {/* THE PRICE-INTENT SECTION — answers the cost question, quotes no rate */}
      <section className="ins-cost">
        <LedField variant="cell" count={14} seed={61} />
        <Reveal>
          <p className="cb-kicker">What decides the number</p>
        </Reveal>
        <KineticHeading as="h2" className="cb-h2" text="Why two screens the same size" accent="are not the same price" />
        <Reveal delay={200}>
          <p className="rc-lede ins-cost__lede">
            We quote against the site rather than publishing a rate, because a
            number given before seeing the wall is designed to win a phone call,
            not to hold. Mid-range work is priced per square foot; high-end
            installations are priced as a whole solution. These are the factors
            that move either figure, in roughly the order they matter.
          </p>
        </Reveal>
        <dl className="cb-list ins-cost__list">
          {COST_FACTORS.map((f, i) => (
            <Reveal key={f.k} delay={i * 55} className="cb-row">
              <dt className="cb-row__k">
                <span className="ins-cost__n" aria-hidden>{String(i + 1).padStart(2, "0")}</span>
                {f.k}
              </dt>
              <dd className="cb-row__v">{f.v}</dd>
            </Reveal>
          ))}
        </dl>
      </section>

      <section className="htb">
        <Reveal>
          <HalftoneStat
            value="P 0.9"
            unit="and up"
            label="Pitch range supplied"
            sub="From chip-on-board fine pitch for boardrooms and studios, out to coarse outdoor pitches read from across a road. The pitch follows the distance, never the brochure."
            fill={0.62}
            size={594}
          />
        </Reveal>
      </section>

      {/* SIGNAL FLOW — what a processing chain actually looks like */}
      {/* SIGNAL FLOW — what a processing chain actually looks like */}
      <section className="htb">
        <Reveal>
          <p className="cb-kicker">Source to surface</p>
          <KineticHeading as="h2" className="cb-h2" text="The signal path" accent="is the install" />
          <p className="rc-lede htb__lede">
            Most screens that fail in year one do not fail at the panel. They fail
            somewhere along this chain, a scaler that cannot hold a live feed, a
            single sending card with nothing behind it.
          </p>
        </Reveal>
        <Reveal delay={160} className="htb__flow">
          <SignalFlow />
        </Reveal>
      </section>

      <SpecList kicker="How a quotation is built" heading="Per square foot, or per solution" items={PRICING_MODEL} />


      {/* CITIES */}
      <section className="rc-areas">
        <LedField variant="cell" count={12} seed={73} />
        <Reveal><p className="cb-kicker">Where we install</p></Reveal>
        <KineticHeading as="h2" className="cb-h2" text="Surveyed, installed" accent="and serviced" />
        <Reveal delay={200}>
          <ul className="ins-cities">
            {installCities.map((i) => (
              <li key={i.city.slug}>
                <Link href={`/smd-screen-installation/${i.city.slug}/`}>
                  <span>{i.city.name}</span>
                  <span aria-hidden>→</span>
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      <section className="rc-faq">
        <LedField variant="cell" count={12} seed={89} />
        <Reveal><h2 className="cb-h2">The questions worth asking</h2></Reveal>
        <dl>
          {FAQ.map((f, i) => (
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
        note="Surveys are how a quotation becomes comparable. Ours starts with one."
      />

      <section className="rc-quote">
        <QuoteForm />
      </section>

      <SiteLinks />
    </main>
  );
}
