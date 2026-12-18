// WHAT IS AN SMD SCREEN — the informational guide.
//
// WHY THIS PAGE EXISTS (Semrush, Pakistan database, Dec 2026): the single
// biggest traffic source for EVERY competitor ranking for "smd screen" is a
// "what is an SMD screen" explainer. It catches the head term "smd" (2,400
// searches a month), "smd meaning" (880), "smd stands for" (720), "smd full
// form" (390), "smd led" (210), "smd screen stands for" (110), "what is smd"
// (140) and "difference between led and smd". VANCOTT had no page for any of
// them. This page answers them directly (AI-overview friendly: a short answer
// first, then detail) and routes the reader to the price, COB, pitch and
// installation pages.
//
// CONTENT GUARDRAIL: general engineering facts only. Figures quoted for
// VANCOTT's own range (outdoor P4-P10, indoor P1.5-P3, COB P0.9-P1.5, 5,000 to
// 8,000 nits outdoor, IP65) are the same typical values used everywhere else on
// the site. Nothing here names a competitor.
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import SiteLinks from "@/components/sections/SiteLinks";
import { SITE, OG_IMAGE } from "@/lib/site";
import { WA_PRIMARY, PRIMARY } from "@/lib/contact";

const URL = `${SITE}/what-is-smd-screen/`;
const TITLE = "What Is an SMD Screen? SMD Meaning & Full Form";
const DESC =
  "SMD stands for surface-mounted device. What an SMD LED screen is, how it works, SMD vs LED, SMD vs COB and DIP, and how to choose one in Pakistan.";
const PUBLISHED = "2026-12-15";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: URL },
  openGraph: { title: TITLE, description: DESC, url: URL, type: "article", locale: "en_PK", images: [OG_IMAGE] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC, images: [OG_IMAGE.url] },
};

// The answer that opens the page, also used in the Article schema so AI
// overviews and featured snippets lift the same sentence.
const SHORT_ANSWER =
  "An SMD screen is an LED display made from surface-mounted device (SMD) LEDs. Each pixel is one tiny package holding a red, a green and a blue chip, soldered flat onto a circuit board. Thousands of these packages, spaced at a fixed pixel pitch, form the modules that build indoor and outdoor LED screens and video walls.";

type Block = { h: string; body: ReactNode };

const BLOCKS: Block[] = [
  {
    h: "What does SMD stand for?",
    body: (
      <>
        <p>
          <strong className="font-normal text-white">SMD stands for surface-mounted device</strong> (also written
          surface-mount device). It describes how a component is attached: soldered directly onto the surface of a
          printed circuit board instead of having legs pushed through holes in it. The full form of SMD is the same
          whether you are talking about a resistor, a chip or an LED.
        </p>
        <p>
          In screens, &ldquo;SMD&rdquo; means the LEDs themselves are surface-mounted packages. That is why
          &ldquo;SMD screen&rdquo; and &ldquo;SMD LED screen&rdquo; are used for the same thing in Pakistan.
        </p>
      </>
    ),
  },
  {
    h: "How does an SMD screen work?",
    body: (
      <>
        <p>
          The building block is the <strong className="font-normal text-white">module</strong>: a circuit board
          carrying a grid of SMD LED packages. Every package is one pixel, and inside it sit three LED chips, red,
          green and blue. Driving those three at different brightness levels mixes any colour, the same way any
          screen does.
        </p>
        <p>
          Modules are fixed into a <strong className="font-normal text-white">cabinet</strong> with power supplies
          and a receiving card. Cabinets bolt together into a wall of any size, and a controller (VANCOTT uses
          NovaStar processing) sends each cabinet the part of the picture it should show.
        </p>
        <p>
          The distance between the centres of two neighbouring pixels is the{" "}
          <Link href="/process/">pixel pitch</Link>, written as P plus millimetres: P2.5 means 2.5 mm. Smaller
          pitch means more pixels in the same area, a sharper picture up close, and a higher price.
        </p>
      </>
    ),
  },
  {
    h: "Is an SMD screen the same as an LED screen?",
    body: (
      <>
        <p>
          An SMD screen <em>is</em> a type of LED screen: one where the LEDs are SMD packages. The confusion comes
          from televisions. An &ldquo;LED TV&rdquo; is really an LCD panel lit from behind by LEDs. An SMD screen
          has no LCD at all: the LEDs themselves are the pixels, which is why it can be built to any size and stay
          readable in direct sunlight.
        </p>
      </>
    ),
  },
  {
    h: "SMD vs DIP vs COB: the three ways to build an LED screen",
    body: (
      <>
        <p>
          <strong className="font-normal text-white">DIP</strong> (dual in-line package) is the oldest method:
          separate red, green and blue LEDs with legs through the board. Very bright and tough, but coarse, so it
          survives today mostly in large, far-away outdoor signs.
        </p>
        <p>
          <strong className="font-normal text-white">SMD</strong> puts all three colours in one package soldered
          flat on the board. Colours mix better, viewing angles are wider and pitches can be much finer. It is the
          most widely used method for both indoor and outdoor screens, and the best value across the widest range of
          sizes.
        </p>
        <p>
          <strong className="font-normal text-white">COB</strong> (chip on board) skips the package entirely: the
          LED chips are bonded straight onto the board and sealed under one continuous layer. The surface is flat,
          tougher to knock and less reflective, which suits very fine pitches viewed up close, such as boardrooms and
          control rooms. See{" "}
          <Link href="/cob-led-display-pakistan/">COB LED displays in Pakistan</Link>.
        </p>
      </>
    ),
  },
  {
    h: "Indoor vs outdoor SMD screens",
    body: (
      <>
        <p>
          <strong className="font-normal text-white">Outdoor SMD screens</strong> use larger, brighter packages
          (typically pitches from P4 to P10 and around 5,000 to 8,000 nits) inside sealed cabinets rated IP65, so
          they stay readable in midday sun and survive monsoon rain and summer heat.
        </p>
        <p>
          <strong className="font-normal text-white">Indoor SMD screens</strong> use finer pitches (typically P1.5
          to P3) and far lower brightness, because they are seen from a few metres away in controlled light. Running
          an indoor screen outdoors fails fast; running an outdoor screen indoors is uncomfortably bright and wastes
          money on brightness no one needs.
        </p>
        <p>
          The packages are named by size in hundredths of a millimetre: a 3535 package is 3.5 × 3.5 mm and is common
          on outdoor screens; 2121 and 1515 are typical indoors.
        </p>
      </>
    ),
  },
  {
    h: "How long does an SMD screen last?",
    body: (
      <>
        <p>
          Quality SMD LEDs are typically rated for around 100,000 hours before they fall to half their original
          brightness. In practice a screen&rsquo;s life in Pakistan is decided less by the LEDs than by what surrounds
          them: unstable power and surges, heat, moisture getting into cabinets, and whether spares are available
          when a module fails years later. That is why{" "}
          <Link href="/buying-guide/">what you check before you buy</Link> matters more than the LED itself.
        </p>
      </>
    ),
  },
  {
    h: "How to choose the right SMD screen",
    body: (
      <>
        <p>
          Start with the closest distance anyone will stand from the screen. A common rule of thumb: the pitch in
          millimetres is roughly the minimum comfortable viewing distance in metres, so a P4 screen looks right from
          about 4 m back. Then decide indoor or outdoor, then size.
        </p>
        <p>
          Our <Link href="/process/">pixel pitch guide</Link> shows ten pitches from P0.9 to P10 and what each is
          built for. If cost is the question, see{" "}
          <Link href="/smd-screen-price-pakistan/">SMD screen price in Pakistan</Link> for what decides it.
        </p>
      </>
    ),
  },
];

const FAQ: { q: string; a: string }[] = [
  { q: "What is the full form of SMD?", a: "SMD stands for surface-mounted device (or surface-mount device): a component soldered directly onto the surface of a circuit board. In an SMD screen, each LED is an SMD package containing red, green and blue chips." },
  { q: "What is an SMD screen?", a: SHORT_ANSWER },
  { q: "Is an SMD screen the same as an LED screen?", a: "Yes, an SMD screen is a type of LED screen in which the LEDs are surface-mounted packages. It is not the same as an LED TV, which is an LCD panel with an LED backlight." },
  { q: "What is the difference between SMD and COB?", a: "SMD screens use LED packages soldered onto the board; COB (chip on board) bonds the bare LED chips directly onto the board under one sealed layer. COB suits very fine pitches viewed up close; SMD covers the widest range of indoor and outdoor sizes at better value." },
  { q: "Which is better for outdoor use, SMD or DIP?", a: "Modern outdoor screens are mostly SMD: colours mix better and viewing angles are wider. DIP is still very bright and robust, and is used mainly for very large signs viewed from far away." },
  { q: "How long does an SMD screen last?", a: "Quality SMD LEDs are typically rated for around 100,000 hours to half brightness. Real lifespan depends heavily on power protection, heat, sealing against moisture and the availability of matching spare modules." },
];

export default function WhatIsSmdScreenPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
          { "@type": "ListItem", position: 2, name: "What is an SMD screen", item: URL },
        ],
      },
      {
        "@type": "Article",
        "@id": `${URL}#article`,
        headline: "What is an SMD screen? SMD meaning, full form and how it works",
        description: SHORT_ANSWER,
        datePublished: PUBLISHED,
        dateModified: PUBLISHED,
        inLanguage: "en-PK",
        mainEntityOfPage: URL,
        author: { "@id": `${SITE}/#organization` },
        publisher: { "@id": `${SITE}/#organization` },
        image: `${SITE}${OG_IMAGE.url}`,
      },
      {
        "@type": "FAQPage",
        "@id": `${URL}#faq`,
        mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };

  return (
    <main className="page-scrim relative mx-auto w-full max-w-[1600px] px-6 py-[14vh] md:px-12 lg:px-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      <nav aria-label="Breadcrumb" className="mb-8">
        <ol className="flex gap-2 text-xs uppercase tracking-[0.18em] text-white">
          <li><Link href="/" className="transition-colors hover:text-white">Home</Link></li>
          <li aria-hidden>/</li>
          <li aria-current="page" className="text-white">What is an SMD screen</li>
        </ol>
      </nav>

      <p className="hud mb-3">THE BASICS</p>
      <h1 className="h-display" style={{ fontSize: "clamp(2.3rem,5.5vw,4.6rem)", maxWidth: "18ch", lineHeight: 1, textWrap: "balance" }}>
        What is an SMD screen?
      </h1>

      {/* the direct answer first: what search engines and AI overviews lift */}
      <p className="mt-8 max-w-[64ch] text-lg font-light leading-relaxed text-white">{SHORT_ANSWER}</p>

      <div className="mt-10 flex flex-wrap items-center gap-4 rounded-xl border border-white/10 p-6" style={{ background: "rgba(255,255,255,0.04)" }}>
        <p className="mr-auto max-w-[44ch] text-sm font-light leading-relaxed text-white">
          Planning a screen? Tell us the wall and the viewing distance and we will tell you which SMD screen fits.
        </p>
        <a href={WA_PRIMARY} target="_blank" rel="noopener noreferrer" className="rounded-md bg-[#2769B3] px-6 py-3 text-sm tracking-wide text-white transition-shadow hover:shadow-[0_0_32px_rgba(39,105,179,.5)]">
          WhatsApp {PRIMARY.display}
        </a>
      </div>

      <div className="wis-body mt-14 space-y-12">
        {BLOCKS.map((b) => (
          <section key={b.h} className="border-t border-white/10 pt-7">
            <h2 className="h-display text-white" style={{ fontSize: "clamp(1.3rem,2.5vw,1.9rem)", lineHeight: 1.15, maxWidth: "26ch" }}>{b.h}</h2>
            <div className="mt-5 max-w-[70ch] space-y-4 text-base font-light leading-relaxed text-white/90">{b.body}</div>
          </section>
        ))}
      </div>

      <section className="mt-20 border-t border-white/10 pt-10">
        <h2 className="h-display mb-6" style={{ fontSize: "clamp(1.4rem,2.6vw,2rem)", lineHeight: 1.1 }}>Quick answers</h2>
        <dl className="grid max-w-[80ch] gap-6">
          {FAQ.map((f) => (
            <div key={f.q}>
              <dt className="text-base text-white">{f.q}</dt>
              <dd className="mt-2 text-sm font-light leading-relaxed text-white/85">{f.a}</dd>
            </div>
          ))}
        </dl>
      </section>

      <SiteLinks quote />
    </main>
  );
}
