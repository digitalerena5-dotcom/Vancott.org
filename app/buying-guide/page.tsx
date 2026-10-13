// BUYING GUIDE, "how to inspect an LED screen supplier before you pay".
//
// STRATEGY NOTE (important for anyone editing this page):
// The client's ask was to expose importers who sell low-grade copies with no
// traceable origin. This page does that by TEACHING THE BUYER WHAT TO INSPECT,
// never by naming or accusing a company. That distinction is deliberate:
//   1. Naming competitors is defamation exposure in Pakistan.
//   2. Accusation reads as bitterness; instruction reads as authority.
//   3. A checklist is genuinely useful, which makes it linkable and shareable, 
//      the only page on the site with real backlink potential.
// Every claim below is a verifiable engineering fact, not an allegation.
//
// Do NOT add competitor names, brands of "bad" product, or specific incidents.
import type { Metadata } from "next";
import Link from "next/link";
import SiteLinks from "@/components/sections/SiteLinks";
import { SITE } from "@/lib/site";
import { WA_PRIMARY } from "@/lib/contact";

const URL = `${SITE}/buying-guide/`;

export const metadata: Metadata = {
  title: "How to Buy an LED Screen in Pakistan | Checklist",
  description:
    "What to check before paying for an SMD LED screen in Pakistan: module origin, cabling, fabrication, calibration and warranty. A buyer's checklist.",
  alternates: { canonical: URL },
  openGraph: {
    title: "How to Buy an LED Screen in Pakistan | Checklist",
    description:
      "What to inspect before you pay: module origin, cabling, fabrication, calibration and warranty.",
    url: URL,
    type: "article",
    locale: "en_PK",
    images: [{ url: "/bg/geo-hero.jpg", width: 2560, height: 1329, alt: "VANCOTT SMD LED screen installation" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "How to Buy an LED Screen in Pakistan | Checklist",
    description: "What to inspect before you pay for an LED screen.",
    images: ["/bg/geo-hero.jpg"],
  },
};

// Each check: what to ask, why it matters, what a bad answer looks like.
// Framed as inspection criteria, factual, never accusatory.
const CHECKS = [
  {
    n: "01",
    title: "Ask where the modules actually come from",
    ask: "Which manufacturer made these modules, and can you show me the documentation?",
    why: "LED modules are the single largest cost in a screen and the easiest place to substitute. A traceable module has a named manufacturer, a datasheet and a bin grade. Unbranded modules bought on price have none of that, which means no consistency between batches, so when one fails in two years, the replacement will not match the wall.",
    bad: "Vague answers, no datasheet, or a well-known brand shown in the proposal but not named in the quotation.",
  },
  {
    n: "02",
    title: "Ask about colour calibration",
    ask: "Is the wall calibrated after installation, and do you hand over the calibration file?",
    why: "Every LED module leaves the factory slightly different in colour and brightness. Calibration measures each one and corrects it so the wall reads as a single surface. Skipping it is invisible in a photograph and obvious in person, the wall looks patchy, and it gets worse as the panels age at different rates.",
    bad: "\"Calibration is not needed\" or no mention of it at all. It is not optional on a wall built from many modules.",
  },
  {
    n: "03",
    title: "Look at the back, not the front",
    ask: "Can I see photographs of the back of a screen you have already installed?",
    why: "The front of a powered screen looks impressive regardless of build quality. The back tells you everything: whether cabling is bundled and labelled or hanging loose, whether power and data runs are separated, whether connectors are strain-relieved. Bad cable management is the most reliable predictor of early failure, because it is where heat, vibration and moisture do their damage.",
    bad: "No photographs of the back of any previous job.",
  },
  {
    n: "04",
    title: "Check the seams between modules",
    ask: "How flat is the finished surface, and how is the cabinet aligned?",
    why: "A well-fabricated wall has no visible line between modules at normal viewing distance. Visible seams mean the cabinets are not co-planar, usually because the frame was fabricated to a loose tolerance, or the panels are not being pulled flat. Once the structure is up, this cannot be corrected without dismantling it.",
    bad: "Defined lines between panels in their own reference photos.",
  },
  {
    n: "05",
    title: "Ask what the structure is made of",
    ask: "What is the mounting structure, what is it rated for, and who fabricated it?",
    why: "An outdoor screen is a sail. Wind load, not weight, is what brings a screen down, and a structure sized by eye rather than calculation is the most dangerous corner that gets cut in this industry. It is also invisible once the screen is mounted.",
    bad: "No structural drawing, no wind-load figure, or a structure fabricated to whatever material was cheapest that week.",
  },
  {
    n: "06",
    title: "Ask about power and protection",
    ask: "What surge protection and earthing does this installation include?",
    why: "In Pakistan the most common cause of failure is not the screen, it is the supply. Unstable voltage and surges kill power supplies and receiving cards. Proper earthing and surge protection cost very little relative to the screen and prevent the most expensive class of failure.",
    bad: "Power treated as the client's problem, or no mention of protection in the scope.",
  },
  {
    n: "07",
    title: "Ask who services it, and where the spares are",
    ask: "Who comes when it fails, how fast, and do you hold spares for this system?",
    why: "A screen is a system that has to keep running. If your supplier imported one container of panels and holds no spares, a failed module in year two means either an unmatched replacement or a dead section. Ask whether spares are stocked for your specific system, not in general.",
    bad: "No spares held, or service handled by \"whoever is available\".",
  },
  {
    n: "08",
    title: "Ask for the warranty in writing, before you pay",
    ask: "What exactly is covered, for how long, and what voids it?",
    why: "A verbal warranty is not a warranty. Written terms tell you what the supplier actually believes about their own build quality, a supplier confident in their modules will put a period in writing.",
    bad: "Warranty discussed but never documented, or terms that appear only after payment.",
  },
];

export default function BuyingGuidePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
          { "@type": "ListItem", position: 2, name: "Buying Guide", item: URL },
        ],
      },
      {
        "@type": "HowTo",
        name: "How to inspect an LED screen supplier before buying",
        description:
          "Eight checks to run on any SMD LED screen supplier in Pakistan before committing to a purchase.",
        step: CHECKS.map((c, i) => ({
          "@type": "HowToStep",
          position: i + 1,
          name: c.title,
          text: c.why,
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
          <li><Link href="/" className="transition-colors hover:text-white">Home</Link></li>
          <li aria-hidden>/</li>
          <li aria-current="page" className="text-white">Buying guide</li>
        </ol>
      </nav>

      <p className="hud mb-3">BEFORE YOU PAY</p>
      <h1
        className="h-display"
        style={{ fontSize: "clamp(2.3rem,5.5vw,4.6rem)", maxWidth: "19ch", lineHeight: 1, textWrap: "balance" }}
      >
        How to inspect an LED supplier
      </h1>

      <p className="mt-8 max-w-[64ch] text-base font-light leading-relaxed text-white">
        A powered LED screen looks impressive in a photograph no matter how it
        was built. That is the problem. Almost everything that determines whether
        a wall still looks right in three years, module origin, calibration,
        cabling, fabrication tolerance, structure, surge protection, is
        invisible by the time you are standing in front of it.
      </p>
      <p className="mt-4 max-w-[64ch] text-base font-light leading-relaxed text-white">
        These are the eight questions we would ask if we were buying. They work
        on us as well as on anyone else. If a supplier cannot answer them
        plainly, that is your answer.
      </p>

      {/* CRO: mid-page CTA. Readers who are convinced by check 3 or 4 should not
          have to scroll eight items to act. */}
      <div className="mt-12 flex flex-wrap items-center gap-4 rounded-xl border border-white/10 p-6" style={{ background: "rgba(255,255,255,0.04)" }}>
        <p className="mr-auto max-w-[40ch] text-sm font-light leading-relaxed text-white">
          Already have a quote in hand? Send it over, we will tell you what it
          is missing, free.
        </p>
        <a
          href={WA_PRIMARY}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-md bg-[#2769B3] px-6 py-3 text-sm tracking-wide text-white transition-shadow hover:shadow-[0_0_32px_rgba(39,105,179,.5)]"
        >
          Send us your quote
        </a>
      </div>

      <ol className="mt-14 space-y-10">
        {CHECKS.map((c) => (
          <li key={c.n} className="border-t border-white/10 pt-7">
            <div className="flex items-baseline gap-4">
              <span className="h-display text-sm text-blue-300/70">{c.n}</span>
              <h2 className="h-display text-white" style={{ fontSize: "clamp(1.2rem,2.3vw,1.7rem)", lineHeight: 1.15 }}>
                {c.title}
              </h2>
            </div>
            <p className="mt-4 max-w-[68ch] text-sm text-white">
              <span className="text-white">Ask: </span>&ldquo;{c.ask}&rdquo;
            </p>
            <p className="mt-3 max-w-[70ch] text-sm font-light leading-relaxed text-white">{c.why}</p>
            <p className="mt-3 max-w-[70ch] text-sm font-light leading-relaxed text-white">
              <span className="text-white/35">Warning sign: </span>{c.bad}
            </p>
          </li>
        ))}
      </ol>

      <section className="mt-20 border-t border-white/10 pt-10">
        <h2 className="h-display mb-4" style={{ fontSize: "clamp(1.4rem,2.6vw,2rem)", lineHeight: 1.1 }}>
          Run this list on us
        </h2>
        <p className="mb-7 max-w-[58ch] text-sm font-light leading-relaxed text-white">
          We publish our warranty terms, we hold spares for the systems we
          install, and we will show you the back of a wall we built. Ask us all
          eight.
        </p>
        <div className="flex flex-wrap gap-4">
          <a
            href={WA_PRIMARY}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-md bg-[#2769B3] px-6 py-3 text-sm tracking-wide text-white transition-shadow hover:shadow-[0_0_32px_rgba(39,105,179,.5)]"
          >
            Ask us the eight questions
          </a>
          <Link
            href="/warranty-support/"
            className="rounded-md border border-white/20 px-6 py-3 text-sm tracking-wide text-white transition-colors hover:border-white/50"
          >
            Read our warranty terms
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
