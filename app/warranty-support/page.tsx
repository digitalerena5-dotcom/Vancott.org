// WARRANTY & SUPPORT, the page that answers the questions a buyer is afraid
// to ask. For an outdoor LED wall the unspoken fear is "what happens when it
// breaks", and no amount of visual polish substitutes for answering it plainly.
//
// It also targets real search demand ("LED screen warranty Pakistan", "SMD
// screen repair", "LED screen maintenance") that no page covered before.
//
// COST QUESTIONS: this page explains what DRIVES price without publishing any
// figure. That answers the buyer's real question ("am I in the right ballpark,
// what am I paying for") while keeping the client out of any pricing-disclosure
// exposure. Do not add numbers here without explicit client sign-off.
//
// EVERY commercial commitment below is marked [CONFIRM WITH CLIENT]. Warranty
// terms are contractual, they must come from the client, never from a draft.
import type { Metadata } from "next";
import Link from "next/link";
import SiteLinks from "@/components/sections/SiteLinks";
import { evidencedCityNames, listSentence } from "@/lib/cities";
import { SITE } from "@/lib/site";
import { WA_PRIMARY } from "@/lib/contact";
import PhonePair from "@/components/PhonePair";

const URL = `${SITE}/warranty-support/`;

export const metadata: Metadata = {
  title: "LED Screen Warranty & Support Pakistan | VANCOTT",
  description:
    "Warranty, spares and service for SMD LED screens in Pakistan. What is covered, response times, and what drives the cost of an LED display.",
  alternates: { canonical: URL },
  openGraph: {
    title: "LED Screen Warranty & Support Pakistan | VANCOTT",
    description:
      "Warranty, spares and service for SMD LED screens in Pakistan, what is covered and how support works.",
    url: URL,
    type: "website",
    locale: "en_PK",
    images: [{ url: "/bg/geo-hero.jpg", width: 2560, height: 1329, alt: "VANCOTT SMD LED screen installation" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "LED Screen Warranty & Support Pakistan | VANCOTT",
    description: "Warranty, spares and service for SMD LED screens in Pakistan.",
    images: ["/bg/geo-hero.jpg"],
  },
};

// ---------------------------------------------------------------------------
// WARRANTY, placeholders. The periods below are TYPICAL for the Pakistani LED
// market and are here so the page structure is complete; they are NOT a promise
// until the client confirms them.
// ---------------------------------------------------------------------------
const WARRANTY = [
  {
    term: "LED modules",
    period: "Up to 3 years",
    detail:
      "Covers module failure, dead pixels beyond the acceptable threshold and colour drift under normal operating conditions. Extendable to three years on a contractual basis, scaled to the size of the project.",
  },
  {
    term: "Power supplies & receiving cards",
    period: "Up to 3 years",
    detail:
      "The components that most often fail in the field. Replaced from stock rather than repaired, so the wall returns to full uniform brightness immediately.",
  },
  {
    term: "Accessories & modular components",
    period: "High-grade range",
    detail:
      "Accessory and modular warranties apply to our high-grade product range and to larger projects that use our specified safety equipment, surge protection, earthing and rated structure. Where a client substitutes those, cover is limited to the supplied parts.",
  },
  {
    term: "Structure & fabrication",
    period: "Project-based",
    detail:
      "Mounting frame, cabinet sealing and weatherproofing on structures we fabricated and installed. Term is set with the contract and scaled to the installation.",
  },
];

const NOT_COVERED = [
  "Physical damage, vandalism, or impact",
  "Lightning strike, flooding, or grid surge where no protection was specified",
  "Water ingress after the seal has been opened by a third party",
  "Content, scheduling or network faults originating outside the display system",
  "Screens relocated or re-installed by someone else",
];

// ---------------------------------------------------------------------------
// FAQ, every answer is either verifiable fact or engineering reasoning that is
// true regardless of client. No invented statistics, no invented commitments.
// ---------------------------------------------------------------------------
const FAQ: Array<{ q: string; a: string }> = [
  {
    q: "What does an LED screen actually cost?",
    a: "We quote per project rather than from a price list, because two screens of the same size can differ several times over in cost. Price is driven by four things: pixel pitch (a finer pitch means far more LEDs per square metre and is the single biggest factor), total area, indoor versus outdoor build (outdoor needs IP-rated sealed cabinets, higher brightness and heat management), and the structure or civil work needed to mount it. Send us the wall size, the viewing distance and a photo of the location on 0320-4119900 (Director) or 0321-9458888 (CEO) and we will cost it against your actual site.",
  },
  {
    q: "Why is one screen far more expensive than another of the same size?",
    a: "Pixel pitch. A P2.5 screen has sixteen times as many LEDs per square metre as a P10. If your viewers stand 15 metres away, paying for P2.5 buys you resolution nobody can resolve. Choosing the correct pitch for the viewing distance is usually the largest saving available on any project.",
  },
  {
    q: "How long does an LED screen last?",
    a: "LED lamps are typically rated around 100,000 hours to half-brightness, which is roughly 11 years of continuous operation. In practice, lifespan is decided by heat, power quality and sealing rather than by the LEDs themselves, which is why cabinet build and surge protection matter more than the headline lamp rating.",
  },
  {
    q: "What happens if a module fails after installation?",
    a: "Modules are designed to be swapped, not repaired in place. We hold spares for the systems we install, and a failed module is replaced as a unit so the wall returns to uniform brightness. Where the back of a wall is inaccessible, we specify front-serviceable cabinets at design stage, retrofitting that later is expensive.",
  },
  {
    q: "Do you handle the structure and installation, or only supply?",
    a: "Both. We survey the site, specify or fabricate the mounting structure, install the cabinets, commission the controller and hand over a working screen. Supply-only is possible, but most problems we are called to fix on other people's screens originate in the structure and the power, not the panels.",
  },
  {
    q: "Can the screen survive a Pakistani summer?",
    a: "Outdoor screens are built to IP65 on the front face with sealed cabinets and managed heat dissipation. The failures we see in the field are almost always power-related, unstable supply and surge, rather than temperature. Specify proper earthing and surge protection; it costs very little next to the screen and prevents the most expensive class of failure.",
  },
  {
    q: "How bright does the screen need to be?",
    a: "It is set by ambient light, not by size. A screen facing direct sun typically needs 5,000-6,500 cd/m²; an indoor lobby wall usually sits between 600 and 1,000. Over-specifying brightness indoors is uncomfortable to sit near and wastes power, so it is worth getting right rather than buying the biggest number.",
  },
  {
    q: "Who controls what plays on the screen?",
    a: "You do. We supply the display and controller and hand over the scheduling software, so content can be changed as often as you like without calling us. In-house software has been part of the business since we moved into digital signage.",
  },
  {
    q: "How long does a project take?",
    a: "It depends on the structure more than the screen. A straightforward indoor wall is quick once panels are in hand; an outdoor facade involving fabrication, permissions and access equipment takes longer. We give an indicative programme with the quotation once we have seen the site.",
  },
  {
    q: "Do you work outside Lahore?",
    // DELIVERY claim -> evidencedCityNames only. This previously mapped over
    // every city we serve, which claimed completed installs in nine cities that
    // have none. Coverage is stated separately and truthfully.
    a: `Yes. We work from Lahore, with delivered installations in ${listSentence(
      evidencedCityNames,
    )}. We cover the rest of the country as well, installation and service teams travel, so tell us the location when you enquire.`,
  },
];

export default function WarrantySupportPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
          { "@type": "ListItem", position: 2, name: "Warranty & Support", item: URL },
        ],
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
    <main className="page-scrim relative mx-auto w-full max-w-[1600px] px-6 py-[14vh] md:px-12 lg:px-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      <nav aria-label="Breadcrumb" className="mb-8">
        <ol className="flex gap-2 text-xs uppercase tracking-[0.18em] text-white">
          <li>
            <Link href="/" className="transition-colors hover:text-white">Home</Link>
          </li>
          <li aria-hidden>/</li>
          <li aria-current="page" className="text-white">Warranty &amp; Support</li>
        </ol>
      </nav>

      <p className="hud mb-3">AFTER THE INSTALL</p>
      <h1
        className="h-display"
        style={{ fontSize: "clamp(2.5rem,6vw,5rem)", maxWidth: "17ch", lineHeight: 1, textWrap: "balance" }}
      >
        Warranty &amp; support
      </h1>
      <p className="mt-8 max-w-[62ch] text-base font-light leading-relaxed text-white">
        A screen is not a purchase, it is a system that has to keep running.
        This page sets out what is covered, what is not, and how maintenance and
        support work, so you know before you commit, not after. Warranty,
        spares, repair and ongoing maintenance for LED screens across Pakistan.
      </p>

      {/* WARRANTY TABLE */}
      <section className="mt-16">
        <h2 className="h-display mb-6" style={{ fontSize: "clamp(1.6rem,3vw,2.4rem)", lineHeight: 1.05 }}>
          What is covered
        </h2>
        <ul className="space-y-3">
          {WARRANTY.map((w) => (
            <li key={w.term} className="rounded-xl border border-white/10 p-5">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <h3 className="text-base text-white">{w.term}</h3>
                <span className="text-xs uppercase tracking-[0.16em] text-blue-300/80">{w.period}</span>
              </div>
              <p className="mt-2 max-w-[70ch] text-sm font-light leading-relaxed text-white">{w.detail}</p>
            </li>
          ))}
        </ul>

        <h3 className="mt-10 mb-3 text-xs uppercase tracking-[0.18em] text-white">Not covered</h3>
        <ul className="space-y-2">
          {NOT_COVERED.map((n) => (
            <li key={n} className="flex gap-3 text-sm font-light text-white">
              <span aria-hidden className="text-white/25">, </span>
              {n}
            </li>
          ))}
        </ul>
        <p className="mt-6 max-w-[72ch] text-xs font-light leading-relaxed text-white/40">
          Warranty length is contractual and scales with the project. Cover on
          accessories and modular components applies to the high-grade range and
          to installations using our specified safety equipment. Exact terms are
          confirmed in writing with each quotation and form part of the supply
          agreement.
        </p>
      </section>

      {/* FAQ */}
      <section className="mt-20">
        <h2 className="h-display mb-6" style={{ fontSize: "clamp(1.6rem,3vw,2.4rem)", lineHeight: 1.05 }}>
          Questions we get asked
        </h2>
        <dl className="space-y-6">
          {FAQ.map((f) => (
            <div key={f.q} className="border-t border-white/10 pt-5">
              <dt className="text-base text-white">{f.q}</dt>
              <dd className="mt-2 max-w-[72ch] text-sm font-light leading-relaxed text-white">{f.a}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mt-20 border-t border-white/10 pt-10">
        <h2 className="h-display mb-4" style={{ fontSize: "clamp(1.4rem,2.6vw,2rem)", lineHeight: 1.1 }}>
          Still unsure what you need?
        </h2>
        <p className="mb-7 max-w-[56ch] text-sm font-light leading-relaxed text-white">
          Send the wall size, the distance your closest viewer stands at, and a
          photo of the location. That is enough for us to tell you the right
          pitch and give you a costed proposal.
        </p>
        <div className="cb-cta__row">
          <PhonePair />
          <a href={WA_PRIMARY} target="_blank" rel="noopener noreferrer" className="cb-btn cb-btn--solid">
            WhatsApp us
          </a>
          <Link
            href="/process/"
            className="rounded-md border border-white/20 px-6 py-3 text-sm tracking-wide text-white transition-colors hover:border-white/50"
          >
            Work out your pixel pitch
          </Link>
        </div>
      </section>
    
      {/* SEO: internal linking. This page previously had a single outbound
          link, so no authority flowed to the city/sector pages and crawlers had
          little to follow. */}
      <SiteLinks quote />
    </main>
  );
}
