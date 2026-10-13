// SMD SCREEN PRICE IN PAKISTAN — the price-intent page.
//
// WHY IT EXISTS: "SMD screen price in Pakistan" is the highest commercial
// intent query in this market, and the site had no page whose whole job was
// to answer it. Price intent was being sent to the installation pages, where
// it is one section among many.
//
// STANDING RULE (client direction): NO PRICES. This page answers the question
// the honest way, with what actually decides the number and how a quotation
// is built, and ends in a quote request. It publishes no rate, no range and
// no "starting from". The copy is the same cost-factor and pricing-model data
// the installation pages use (lib/install.ts), so nothing here can drift from
// what those pages say.
//
// CONTENT GUARDRAIL: no invented figures, no client claims, no "we build".
import type { Metadata } from "next";
import Link from "next/link";
import { COST_FACTORS, PRICING_MODEL } from "@/lib/install";
import KineticHeading from "@/components/ui/kinetic-heading";
import LedField from "@/components/ui/led-field";
import { SpecList, CtaBand } from "@/components/sections/CinematicBlocks";
import SiteLinks from "@/components/sections/SiteLinks";
import QuoteForm from "@/components/QuoteForm";
import PhonePair from "@/components/PhonePair";
import Reveal from "@/components/Reveal";
import { SITE, OG_IMAGE } from "@/lib/site";
import { WA_PRIMARY, PHONES_SENTENCE } from "@/lib/contact";

const URL = `${SITE}/smd-screen-price-pakistan/`;
const TITLE = "SMD Screen Price in Pakistan | What Decides the Cost";
const DESC =
  "What an SMD LED screen costs in Pakistan and why quotes differ: pixel pitch, size, indoor or outdoor, structure and power. Get a quote against your site.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  keywords: [
    "SMD screen price in Pakistan", "LED screen price in Pakistan", "SMD screen price per square foot",
    "SMD screen cost Pakistan", "outdoor SMD screen price", "indoor SMD screen price",
    "P3 SMD screen price", "P4 SMD screen price", "video wall price Pakistan", "LED screen rate Pakistan",
  ],
  alternates: { canonical: URL },
  openGraph: { title: TITLE, description: DESC, url: URL, type: "website", locale: "en_PK", images: [OG_IMAGE] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC, images: [OG_IMAGE.url] },
};

const FAQ = [
  {
    q: "What is the price of an SMD screen in Pakistan?",
    a: `There is no single price, and a figure quoted before the site is known is a guess. The cost is set by pixel pitch, total area, indoor or outdoor construction, the structure that carries the screen and the power protection around it. Send the wall size and the viewing distance on ${PHONES_SENTENCE} and we quote against your actual site.`,
  },
  {
    q: "Why do two quotes for the same size of screen differ so much?",
    a: "Usually because they are not describing the same screen. Pixel pitch alone changes the number of LEDs several times over for the same area, and one quotation may include the structure, power protection and commissioning while another leaves them out. Ask every supplier to state the pitch, the brightness, the module manufacturer and what is excluded, in writing.",
  },
  {
    q: "Is SMD screen price calculated per square foot?",
    a: "For mid-range installations, yes: the screen is quoted per square foot, with structure, power protection and commissioning itemised separately. High-end installations are quoted as one price for the whole solution, because at that level the screen is the smaller part of the engineering.",
  },
  {
    q: "Is an outdoor SMD screen more expensive than an indoor one?",
    a: "They are priced on different things. An outdoor screen needs weatherproof cabinets, far higher brightness and a structure engineered for wind load. An indoor screen is usually viewed from closer, so it needs a finer pixel pitch, which means more LEDs in the same area. Either can be the more expensive, depending on the pitch and the structure.",
  },
  {
    q: "Which pixel pitch gives the best value?",
    a: "The coarsest pitch that still looks sharp from where your closest viewer stands. Paying for a finer pitch than the viewing distance needs is money spent on detail nobody can resolve. We specify it from a site survey, not from a catalogue.",
  },
  {
    q: "What is not included in a typical SMD screen quotation?",
    a: "This is the question to ask every supplier. Steel or civil work for the structure, power stabilisation, the video processor, transport and work at height are the usual omissions. Our quotations list them up front rather than adding them after the order.",
  },
];

export default function PricePage() {
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${URL}#webpage`,
        url: URL,
        name: TITLE,
        description: DESC,
        about: { "@id": `${SITE}/#localbusiness` },
        inLanguage: "en-PK",
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
          { "@type": "ListItem", position: 2, name: "SMD Screen Price in Pakistan", item: URL },
        ],
      },
    ],
  };

  return (
    <main className="rc rc--center">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />

      <section className="rc-hero">
        <LedField variant="hero" count={30} seed={31} />
        <nav className="rc-crumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link><span aria-hidden>/</span>
          <span className="rc-crumb__now">SMD screen price</span>
        </nav>
        <KineticHeading as="h1" className="rc-h1 h-display" text="SMD screen price" accent="in Pakistan" />
        <Reveal delay={280}>
          <p className="rc-lede">
            There is no honest flat rate for an SMD screen in Pakistan. The same
            size of wall can differ several times over in price, and the reasons
            are specific and checkable. This page sets them out, then gives you a
            figure for your own site rather than a number built to win a phone call.
          </p>
          <div className="cb-cta__row rc-hero__cta">
            <PhonePair />
            <a className="cb-btn cb-btn--solid" href={WA_PRIMARY} target="_blank" rel="noopener">
              Get a price for your wall
            </a>
          </div>
        </Reveal>
      </section>

      {/* the cost factors: the actual answer to the query */}
      <section className="ins-cost">
        <LedField variant="cell" count={14} seed={47} />
        <KineticHeading as="h2" className="cb-h2" text="What decides" accent="the number" />
        <Reveal delay={200}>
          <p className="rc-lede ins-cost__lede">
            {COST_FACTORS.length} things move the price of an SMD screen. A quotation that
            does not state all of them cannot be compared with one that does.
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

      <section className="rc-faq">
        <LedField variant="cell" count={12} seed={59} />
        <Reveal><h2 className="cb-h2">Price questions, answered straight</h2></Reveal>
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
        line2="we will send the number"
        note="Wall size, viewing distance and a photo of the location are enough to start."
      />

      <section className="rc-quote">
        <QuoteForm heading="Get a price for your site" />
      </section>

      <section className="rc-other">
        <Reveal>
          <p className="ins-cross">
            <Link href="/buying-guide/">Eight things to check before you pay</Link>
            {" · "}
            <Link href="/smd-screen-installation/">How installation runs</Link>
            {" · "}
            <Link href="/process/">Choosing a pixel pitch</Link>
          </p>
        </Reveal>
      </section>

      <SiteLinks />
    </main>
  );
}
