// LED SCREEN RENTAL, events, concerts, weddings, conferences, sport.
//
// SEO NOTE: rental is a genuinely separate search intent from purchase, with
// its own audience (event managers, wedding planners, agencies, promoters) and
// its own urgency, these buyers search days before an event, not months. The
// Semrush pull showed "smd screen rent in islamabad" at KD 0, i.e. effectively
// uncontested. This page targets that whole family:
//   LED screen rental Pakistan · SMD screen on rent Lahore · event LED screen
//   rental · wedding LED screen · concert LED wall rental
//
// Rental gets its own page rather than a homepage section because the buyer
// journey is completely different: they need dates, delivery, an operator and
// a same-week answer, not pixel-pitch theory.
import type { Metadata } from "next";
import Link from "next/link";
import { rentalCities, rentalCityNames } from "@/lib/rental";
import PhonePair from "@/components/PhonePair";
import { WA_PRIMARY, PHONES_SENTENCE } from "@/lib/contact";

// Rentals run in four markets only (lib/rental.ts). Copy that used to say
// "across Pakistan" now names them, so the page never promises a city we
// do not deliver to.
const MARKETS = "Lahore, Islamabad, Rawalpindi, Multan and Faisalabad";
import Reveal from "@/components/Reveal";
import SiteLinks from "@/components/sections/SiteLinks";
import QuoteForm from "@/components/QuoteForm";
import { SITE } from "@/lib/site";

const URL = `${SITE}/led-screen-rental/`;

export const metadata: Metadata = {
  title: "LED Screen Rental Pakistan | SMD Screens on Rent for Events",
  description:
    "Rent SMD LED screens in Lahore, Islamabad, Rawalpindi, Multan and Faisalabad. Delivery, rigging, an on-site operator and standby spares included.",
  keywords: [
    "LED screen rental Pakistan", "SMD screen on rent", "LED screen on rent Lahore",
    "SMD screen rent Islamabad", "LED wall rental Karachi", "event LED screen rental",
    "wedding LED screen Pakistan", "concert LED wall rental", "conference LED screen hire",
    "rental LED display Pakistan", "outdoor LED screen rental",
  ],
  alternates: { canonical: URL },
  openGraph: {
    title: "LED Screen Rental Pakistan | SMD Screens on Rent for Events",
    description:
      `Rent SMD LED screens for concerts, weddings, conferences and sport in ${MARKETS}, delivered, rigged and operated.`,
    url: URL,
    type: "website",
    locale: "en_PK",
    images: [{ url: "/bg/led-hall.jpg", width: 2560, height: 1440, alt: "VANCOTT LED screen at an event venue" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "LED Screen Rental Pakistan | SMD Screens on Rent for Events",
    description: `Rent SMD LED screens for events in ${MARKETS}, delivered, rigged and operated.`,
    images: ["/bg/led-hall.jpg"],
  },
};

const EVENTS = [
  { t: "Concerts & festivals", d: "Main-stage backdrops and side-screen IMAG so the back of the crowd sees the act, not a silhouette." },
  { t: "Weddings & mehndi", d: "Stage backdrops, live camera feed and a surface that photographs cleanly rather than blowing out every frame." },
  { t: "Conferences & AGMs", d: "Presentation walls legible from the last row, with a redundant feed so a laptop failure is not a stage failure." },
  { t: "Sport & public viewing", d: "Large-format outdoor screens bright enough to hold up in daylight." },
  { t: "Product launches", d: "Fine-pitch walls that survive close-up photography and press cameras." },
  { t: "Exhibitions & trade shows", d: "Stand-scale screens configured to the booth, installed inside the build window." },
];

const INCLUDED = [
  { t: "Delivery & rigging", d: "Transported, built and dressed on site. Ground-support or hung, as the venue allows." },
  { t: "On-site operator", d: "A technician stays for the event, not a delivery and a phone number." },
  { t: "Processing & switching", d: "Video processor, scaling and switching between laptop, camera and playback." },
  { t: "Standby spares", d: "Spare modules, power supply and cabling on the truck. A failure mid-event is a swap, not a cancellation." },
  { t: "Power & distribution", d: "Distribution and protection specified with the venue, the most common cause of event display failure." },
  { t: "Strike & removal", d: "Cleared the same night or next morning to suit the venue." },
];

const FAQ = [
  {
    q: "How much does it cost to rent an LED screen in Pakistan?",
    a: "Rental is quoted per event, because the cost is driven by screen size, how many days it is on site, whether it is indoor or outdoor, the rigging method and how far it travels. A one-day indoor conference wall and a three-day outdoor concert screen of the same size are very different jobs. Send the venue, the dates and the approximate size on " + PHONES_SENTENCE + " and we will quote it.",
  },
  {
    q: "How far in advance should I book?",
    a: "Earlier is better for peak wedding and concert season, but we handle short-notice requests regularly. Tell us the date first, availability is the only thing that cannot be solved with planning.",
  },
  {
    q: "Do you provide an operator, or just the screen?",
    a: "An operator stays with the screen for the event. Rental screens are configured, tested and driven by our technician, and spares travel with the crew, an event is the one situation where there is no opportunity to come back tomorrow.",
  },
  {
    q: "Can the screen be used outdoors, or at night?",
    a: "Yes. Outdoor rental screens are high-brightness and weather-rated, and brightness is set to the ambient conditions, a screen at its daylight setting is uncomfortable to look at after dark, so it is adjusted rather than left at maximum.",
  },
  {
    q: "What size screen do I need?",
    a: "It follows the room and the furthest viewer. As a rough guide, text needs to be about 1/200th of the distance to the back row to stay comfortably readable. Send us the venue dimensions or a floor plan and we will size it properly.",
  },
  {
    q: "Which cities do you cover for rentals?",
    a: `Rentals run in ${MARKETS}, with Islamabad and Rawalpindi served as one market. Transport is included in the quotation, so it is priced up front rather than added later.`,
  },
];

export default function RentalPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
          { "@type": "ListItem", position: 2, name: "LED Screen Rental", item: URL },
        ],
      },
      {
        "@type": "Service",
        "@id": `${URL}#service`,
        name: "LED screen and SMD video wall rental",
        serviceType: "Event LED screen rental",
        description:
          `Rental of SMD LED screens and video walls for concerts, weddings, conferences, sport and exhibitions in ${MARKETS}, including delivery, rigging, on-site operator and standby spares.`,
        url: URL,
        provider: { "@id": `${SITE}/#organization` },
        areaServed: [
          ...["Lahore", "Islamabad", "Rawalpindi", "Multan", "Faisalabad"].map((n) => ({ "@type": "City", name: n })),
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Event rental",
          itemListElement: EVENTS.map((e) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: `${e.t} LED screen rental` },
          })),
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQ.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <main className="relative w-full">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      {/* ═══ HERO — cinematic full-bleed. Real VANCOTT LED wall (led-hall),
          portrait crop on phones. Type sits bottom-left, Apple product-page
          style, over a gradient that keeps it legible without a flat scrim. ═══ */}
      <section className="relative flex min-h-[100svh] w-full flex-col justify-end overflow-hidden">
        <picture>
          <source media="(max-width: 767px)" type="image/avif" srcSet="/bg/led-hall-portrait.avif" />
          <source media="(max-width: 767px)" type="image/webp" srcSet="/bg/led-hall-portrait.webp" />
          <source media="(max-width: 767px)" srcSet="/bg/led-hall-portrait.jpg" />
          <source type="image/avif" srcSet="/bg/led-hall.avif" />
          <source type="image/webp" srcSet="/bg/led-hall.webp" />
          <img
            src="/bg/led-hall.jpg"
            alt="A VANCOTT LED video wall lighting a full auditorium at an event"
            className="absolute inset-0 h-full w-full object-cover"
            decoding="async"
          />
        </picture>
        {/* legibility gradient: dark at the bottom where the type sits */}
        <div
          aria-hidden
          className="absolute inset-0"
          style={{ background: "linear-gradient(180deg, rgba(3,3,10,0.55) 0%, rgba(3,3,10,0.1) 32%, rgba(3,3,10,0.4) 62%, rgba(3,3,10,0.92) 100%)" }}
        />

        <div className="relative z-10 mx-auto w-full max-w-[1600px] px-6 pb-[13vh] pt-28 md:px-12 lg:px-20">
          <nav aria-label="Breadcrumb" className="mb-7">
            <ol className="flex gap-2 text-xs uppercase tracking-[0.18em] text-white/70">
              <li><Link href="/" className="transition-colors hover:text-white">Home</Link></li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="text-white">LED screen rental</li>
            </ol>
          </nav>

          <p className="hud mb-5 text-blue-200">RENTAL</p>
          <h1
            className="h-display"
            style={{ fontSize: "clamp(2.9rem,9vw,7rem)", maxWidth: "13ch", lineHeight: 0.92, textWrap: "balance" }}
          >
            One night. No second take
          </h1>
          <p className="mt-8 max-w-[52ch] text-lg font-light leading-relaxed text-white">
            SMD screens and video walls for hire in Lahore, Islamabad, Rawalpindi,
            Multan and Faisalabad. Delivered,
            rigged, operated and struck, with spares on the truck.
          </p>

          <div className="cb-cta__row mt-10">
            <PhonePair />
            <a href={WA_PRIMARY} target="_blank" rel="noopener noreferrer" className="cb-btn cb-btn--solid">
              Check your date
            </a>
          </div>
        </div>
      </section>

      {/* content sits over the shader; scrim keeps white text legible */}
      <div className="page-scrim relative w-full">
        <div className="mx-auto w-full max-w-[1600px] px-6 md:px-12 lg:px-20">

          {/* ═══ STATEMENT beat — one idea, big type, Apple-style pause ═══ */}
          <Reveal as="section" className="py-[16vh] md:py-[20vh]">
            <p
              className="h-display text-white"
              style={{ fontSize: "clamp(1.9rem,5vw,3.6rem)", maxWidth: "20ch", lineHeight: 1.04, textWrap: "balance" }}
            >
              An event screen has to work once, at a fixed time, in front of everyone.
            </p>
            <p className="mt-8 max-w-[56ch] text-lg font-light leading-relaxed text-white/85">
              There is no scheduling a service visit for the following week. That
              is a different discipline from a permanent install, and we treat it
              as one.
            </p>
          </Reveal>

          {/* ═══ WHAT WE SCREEN — numbered cards, staggered reveal ═══ */}
          <section className="pb-[14vh]">
            <Reveal>
              <p className="hud mb-4 text-blue-200">WHAT WE SCREEN</p>
              <h2 className="h-display" style={{ fontSize: "clamp(1.8rem,4vw,3rem)", maxWidth: "18ch", lineHeight: 1.02 }}>
                Every kind of night
              </h2>
            </Reveal>
            <div className="mt-12 grid gap-4 md:grid-cols-2">
              {EVENTS.map((e, i) => (
                <Reveal
                  key={e.t}
                  delay={(i % 2) * 90}
                  className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.045] p-7 transition-all duration-500 hover:-translate-y-1 hover:border-white/25 md:p-9"
                >
                  <span
                    aria-hidden
                    className="h-display block text-blue-300/60"
                    style={{ fontSize: "clamp(1.6rem,3vw,2.2rem)", lineHeight: 1 }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="h-display mt-4 text-xl text-white md:text-2xl">{e.t}</h3>
                  <p className="mt-3 max-w-[46ch] text-sm font-light leading-relaxed text-white/85">{e.d}</p>
                  {/* lit bottom edge on hover */}
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-px opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    style={{ background: "linear-gradient(90deg,transparent,rgba(169,198,247,0.7),transparent)" }}
                  />
                </Reveal>
              ))}
            </div>
          </section>

          {/* ═══ WHAT COMES WITH IT — reassurance grid ═══ */}
          <section className="border-t border-white/10 py-[14vh]">
            <Reveal>
              <p className="hud mb-4 text-blue-200">EVERYTHING, INCLUDED</p>
              <h2 className="h-display" style={{ fontSize: "clamp(1.8rem,4vw,3rem)", maxWidth: "20ch", lineHeight: 1.02 }}>
                A crew and a plan. Not a delivery
              </h2>
              <p className="mt-6 max-w-[56ch] text-base font-light leading-relaxed text-white/85">
                Everything below is part of the job rather than a line item you
                discover later.
              </p>
            </Reveal>
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {INCLUDED.map((i, idx) => (
                <Reveal
                  key={i.t}
                  delay={(idx % 3) * 80}
                  className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition-colors duration-300 hover:border-white/20"
                >
                  {/* check glyph in a tinted well */}
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-blue-300/25 bg-blue-400/10 text-blue-200">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  </span>
                  <h3 className="h-display mt-4 text-lg text-white">{i.t}</h3>
                  <p className="mt-2 text-sm font-light leading-relaxed text-white/85">{i.d}</p>
                </Reveal>
              ))}
            </div>
          </section>

          {/* ═══ FAQ — native accordion, zero JS, SEO-safe ═══ */}
          <section className="border-t border-white/10 py-[14vh]">
            <Reveal>
              <p className="hud mb-4 text-blue-200">RENTAL QUESTIONS</p>
              <h2 className="h-display" style={{ fontSize: "clamp(1.8rem,4vw,3rem)", maxWidth: "16ch", lineHeight: 1.02 }}>
                The things people ask
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-3 lg:grid-cols-2">
              {FAQ.map((f) => (
                <details
                  key={f.q}
                  className="faq-item group rounded-2xl border border-white/10 bg-white/[0.045] transition-colors duration-300 hover:border-white/30"
                >
                  <summary className="flex cursor-pointer list-none items-start gap-4 p-6 text-white">
                    <span className="flex-1 text-[1.02rem] font-medium leading-snug" style={{ textWrap: "balance" }}>
                      {f.q}
                    </span>
                    <span aria-hidden className="relative mt-1 block h-4 w-4 shrink-0 text-white">
                      <span className="absolute left-0 top-[7px] h-px w-4 bg-current" />
                      <span className="faq-tick absolute left-[7px] top-0 h-4 w-px bg-current" />
                    </span>
                  </summary>
                  <p className="px-6 pb-6 pr-12 text-[0.92rem] font-light leading-relaxed text-white/90">{f.a}</p>
                </details>
              ))}
            </div>
          </section>

          {/* ═══ FINAL CTA — closing statement ═══ */}
          <section className="pb-[16vh]">
            <Reveal
              className="relative overflow-hidden rounded-3xl border-2 border-blue-300/40 p-9 md:p-16"
            >
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0"
                style={{ background: "linear-gradient(135deg, rgba(30,77,255,0.28), rgba(169,198,247,0.08) 50%, rgba(3,3,10,0.4))" }}
              />
              <span
                aria-hidden
                className="pointer-events-none absolute inset-x-0 top-0 h-px"
                style={{ background: "linear-gradient(90deg,transparent,rgba(169,198,247,0.85),transparent)" }}
              />
              <div className="relative">
                <h2 className="h-display text-white" style={{ fontSize: "clamp(2rem,5.5vw,4rem)", maxWidth: "16ch", lineHeight: 1 }}>
                  Tell us the date first
                </h2>
                <p className="mt-6 max-w-[54ch] text-lg font-light leading-relaxed text-white">
                  Availability is the only part of this that planning cannot fix.
                  Send the venue, the date and roughly how big, and we will tell
                  you what fits.
                </p>
                <div className="cb-cta__row mt-10">
                  <PhonePair />
                  <a href={WA_PRIMARY} target="_blank" rel="noopener noreferrer" className="cb-btn cb-btn--solid">
                    WhatsApp your date
                  </a>
                  <Link href="/smd-screen-installation/" className="cb-btn">
                    Buying instead?
                  </Link>
                </div>
              </div>
            </Reveal>
          </section>
        </div>

        {/* RENTAL BY CITY — hub links to every city page so they are one click
            from the hub rather than crawl-isolated. */}
        <section className="mx-auto w-full max-w-[1600px] px-6 pb-[12vh] md:px-12">
          <Reveal>
            <p className="hud mb-4 text-blue-200">Rental by city</p>
            <h2 className="h-display text-white" style={{ fontSize: "clamp(1.8rem,4.5vw,3.2rem)", maxWidth: "18ch", lineHeight: 1.02 }}>
              Delivered where the event is
            </h2>
            <ul className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4">
              {rentalCities.map(({ city: c }) => (
                <li key={c.slug}>
                  <Link
                    href={`/led-screen-rental/${c.slug}/`}
                    className="group flex items-center justify-between rounded-lg border border-white/10 px-5 py-4 text-sm font-light text-white/80 transition-all duration-300 hover:border-blue-300/50 hover:bg-white/[0.03] hover:text-white"
                  >
                    <span>{c.name}</span>
                    <span aria-hidden className="text-blue-300/50 transition-transform duration-300 group-hover:translate-x-1">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        </section>

        <section className="rc-quote">
          <QuoteForm heading="Get a rental quote" cities={rentalCityNames} />
        </section>

        {/* SEO: internal linking to every city + sector page. */}
        <SiteLinks />
      </div>
    </main>
  );
}
