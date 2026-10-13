// COB LED DISPLAY IN PAKISTAN — the page for the flagship product.
//
// WHY IT EXISTS: COB was only a section of the homepage (#cob). A section has
// no title, no description and no URL of its own, so a search for "COB LED
// display Pakistan" or "COB video wall" had nothing to land on. This page is
// that landing: one H1, the real photo and video, COB against SMD, the
// questions buyers ask, and a quote form with COB already selected.
//
// It reuses the homepage's CobSeries section whole (same photo, same video,
// same design), so the two can never drift apart.
//
// CONTENT GUARDRAILS, all in force here:
//   - nothing is claimed that the site does not already state (lib/faq.ts,
//     lib/projects.ts, CobSeries.tsx). Pitches are the series range, P0.9 to
//     P1.5; other figures are left out rather than guessed.
//   - NO PRICES. Cost is answered the way the price page answers it.
//   - VANCOTT supplies, installs and supports. It is never said to manufacture.
//   - no client, city or project is named for the wall in the footage.
//     [CONFIRM WITH CLIENT] whether that wall can be named.
import type { Metadata } from "next";
import Link from "next/link";
import KineticHeading from "@/components/ui/kinetic-heading";
import LedField from "@/components/ui/led-field";
import { SpecList, CtaBand } from "@/components/sections/CinematicBlocks";
import CobSeries from "@/components/sections/CobSeries";
import SiteLinks from "@/components/sections/SiteLinks";
import QuoteForm from "@/components/QuoteForm";
import PhonePair from "@/components/PhonePair";
import Reveal from "@/components/Reveal";
import { SITE } from "@/lib/site";
import { WA_PRIMARY, PHONES_SENTENCE } from "@/lib/contact";

const URL = `${SITE}/cob-led-display-pakistan/`;
const TITLE = "COB LED Display in Pakistan | P0.9 to P1.5 Fine Pitch";
const DESC =
  "COB fine-pitch LED displays in Pakistan, P0.9 to P1.5. Sealed, anti-glare, seamless video walls for boardrooms, studios and lobbies. Supply and install.";
const OG = { url: "/bg/cob-wall.jpg", width: 2560, height: 1403, alt: "VANCOTT COB fine-pitch indoor LED wall" };
const PUBLISHED = "2026-10-12";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  keywords: [
    "COB LED display Pakistan", "COB LED screen", "COB video wall Pakistan", "COB fine pitch LED",
    "chip on board LED display", "P0.9 LED display", "P1.2 LED video wall", "P1.5 indoor LED screen",
    "COB vs SMD", "fine pitch LED wall Lahore", "boardroom LED video wall", "studio LED wall Pakistan",
  ],
  alternates: { canonical: URL },
  openGraph: { title: TITLE, description: DESC, url: URL, type: "website", locale: "en_PK", images: [OG] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC, images: [OG.url] },
};

// COB against SMD. Every line restates lib/faq.ts ("What is the difference
// between SMD and COB?") and the product ranges in lib/projects.ts.
const VERSUS = [
  { k: "How it is made", v: "On an SMD screen each LED is packaged on its own and then mounted. On a COB screen the bare chips are bonded straight to the board and sealed under one protective layer." },
  { k: "The surface", v: "Flat, sealed and continuous. There are no individual lamps standing proud to be knocked off, which is why COB is used where people can reach the screen." },
  { k: "Pixel pitch", v: "COB covers the very fine pitches, P0.9 to P1.5. Indoor SMD starts at P1.5 and goes coarser from there." },
  { k: "The picture", v: "Deeper contrast, and an anti-glare surface that holds its colour in a lit room and from a step away." },
  { k: "Where SMD still wins", v: "Cost. SMD remains the right choice for most indoor work and for all outdoor work. COB is for the rooms where the viewer is close enough to see the difference." },
];

const FAQ = [
  {
    q: "What is a COB LED display?",
    a: "COB stands for chip on board. Instead of packaging each LED separately and mounting it, the bare LED chips are bonded directly to the panel and sealed under a protective layer. The result is a flat, durable surface with fine pixel pitch, used for indoor video walls that are viewed from close range.",
  },
  {
    q: "What is the difference between COB and SMD?",
    a: "The way the LED sits on the board. SMD mounts a packaged lamp for every pixel; COB bonds the chip itself to the board and seals the whole surface. COB gives a flatter, tougher face with better contrast and is used for the very fine pitches, P0.9 to P1.5. SMD is the better value for most indoor screens and for every outdoor screen.",
  },
  {
    q: "Which pixel pitches does COB come in?",
    a: "The premium indoor COB series we supply runs from P0.9 to P1.5. The right pitch is set by how close the nearest viewer stands, so it is specified from a site survey rather than from a catalogue.",
  },
  {
    q: "Where is a COB video wall used?",
    a: "Boardrooms, studios and lobbies: rooms where people stand or sit a step away from the screen, and where a visible pixel grid, glare or a damaged lamp would be noticed at once.",
  },
  {
    q: "Can COB be used outdoors?",
    a: "No. COB is an indoor, fine-pitch technology. Outdoor screens are SMD at a coarser pitch, typically P4 to P10, built bright enough for sunlight and sealed to IP65 against rain and dust.",
  },
  {
    q: "What does a COB LED display cost in Pakistan?",
    a: `There is no flat rate. A finer pitch puts several times more LEDs into the same area, so COB costs more per square foot than SMD, and the wall size, the structure and the processing all move the figure. Send the wall size and the viewing distance on ${PHONES_SENTENCE} and we quote against your room.`,
  },
];

export default function CobPage() {
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${URL}#webpage`,
        url: URL,
        name: TITLE,
        description: DESC,
        isPartOf: { "@id": `${SITE}/#website` },
        about: { "@id": `${SITE}/#localbusiness` },
        inLanguage: "en-PK",
        dateModified: PUBLISHED,
        primaryImageOfPage: { "@type": "ImageObject", contentUrl: `${SITE}/bg/cob-wall.jpg`, width: 2560, height: 1403 },
        video: { "@id": `${URL}#video` },
      },
      {
        "@type": "VideoObject",
        "@id": `${URL}#video`,
        name: "VANCOTT COB fine-pitch LED wall running video",
        description:
          "A VANCOTT premium indoor COB (chip on board) fine-pitch LED wall, P0.9 to P1.5 series, playing aerial footage. Shot in a dark room, unedited.",
        thumbnailUrl: `${SITE}/video/cob-wall-poster.jpg`,
        contentUrl: `${SITE}/video/cob-wall-1080.mp4`,
        uploadDate: `${PUBLISHED}T09:00:00+05:00`,
        duration: "PT16S",
        width: 1920,
        height: 1080,
        publisher: { "@id": `${SITE}/#organization` },
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
          { "@type": "ListItem", position: 2, name: "COB LED Display in Pakistan", item: URL },
        ],
      },
    ],
  };

  return (
    <main className="rc rc--center">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />

      <section className="rc-hero">
        <LedField variant="hero" count={30} seed={73} />
        <nav className="rc-crumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link><span aria-hidden>/</span>
          <span className="rc-crumb__now">COB LED display</span>
        </nav>
        <KineticHeading as="h1" className="rc-h1 h-display" text="COB LED display" accent="in Pakistan" />
        <Reveal delay={280}>
          <p className="rc-lede">
            A COB LED display is the finest indoor video wall we supply and
            install in Pakistan: chip on board, P0.9 to P1.5, sealed under one
            protective surface. It is built for the rooms where people stand a
            step away from the screen. Below is one of ours, photographed and
            filmed as it is.
          </p>
          <div className="cb-cta__row rc-hero__cta">
            <PhonePair />
            <a className="cb-btn cb-btn--solid" href={WA_PRIMARY} target="_blank" rel="noopener">
              Ask about COB
            </a>
          </div>
        </Reveal>
      </section>

      {/* the homepage section, whole: letters, photo, video, the four specs */}
      <CobSeries />

      <SpecList heading="COB or SMD" items={VERSUS} />

      <section className="rc-faq">
        <LedField variant="cell" count={12} seed={89} />
        <Reveal><h2 className="cb-h2">COB questions, answered straight</h2></Reveal>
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
        line1="Tell us the room"
        line2="we will specify the wall"
        note="Wall size, the closest viewing distance and a photo of the room are enough to start."
      />

      <section className="rc-quote">
        <QuoteForm need="COB fine-pitch" heading="Get a COB quote" />
      </section>

      <section className="rc-other">
        <Reveal>
          <p className="ins-cross">
            <Link href="/process/">Choosing a pixel pitch</Link>
            {" · "}
            <Link href="/smd-screen-price-pakistan/">What decides the price</Link>
            {" · "}
            <Link href="/smd-screen-installation/">How installation runs</Link>
            {" · "}
            <Link href="/warranty-support/">Warranty and support</Link>
          </p>
        </Reveal>
      </section>

      <SiteLinks />
    </main>
  );
}
