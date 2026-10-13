// FAQ, the general SMD / LED knowledge page.
//
// WHY THIS EXISTS SEPARATELY: /warranty-support answers "what happens after I
// buy" and /led-screen-rental answers "what if I only need it for one night".
// Neither captures the INFORMATIONAL layer, "what does SMD stand for", "SMD vs
// COB", "what is nits", which the Semrush pull showed has real volume in
// Pakistan ("smd screen stands for" 110/mo, "what is smd screen" 40/mo) at
// near-zero difficulty. Those searchers are early in the journey; this page
// catches them and routes them to the commercial pages.
//
// Grouped INTERNATIONAL vs PAKISTAN because the questions genuinely differ:
// globally people ask what the technology is; locally they ask about load
// shedding, monsoon, customs and who services it.
import type { Metadata } from "next";
import Link from "next/link";
import SiteLinks from "@/components/sections/SiteLinks";
import { GENERAL_FAQ, PAKISTAN_FAQ, type QA } from "@/lib/faq";
import { SITE } from "@/lib/site";
import { WA_PRIMARY } from "@/lib/contact";

const URL = `${SITE}/faq/`;

export const metadata: Metadata = {
  title: "SMD & LED Screen FAQ Pakistan | Common Questions",
  description:
    "What SMD stands for, SMD vs COB, pixel pitch, nits, lifespan, load shedding and monsoon, the questions people actually ask about LED screens in Pakistan.",
  keywords: [
    "what is SMD screen", "SMD screen stands for", "SMD vs COB LED",
    "what is pixel pitch", "LED screen nits", "SMD LED display meaning",
    "LED screen lifespan", "SMD screen Pakistan FAQ", "LED wall questions",
    "difference between LED and LCD video wall",
  ],
  alternates: { canonical: URL },
  openGraph: {
    title: "SMD & LED Screen FAQ Pakistan | Common Questions",
    description:
      "What SMD stands for, SMD vs COB, pixel pitch, nits, lifespan and the Pakistan-specific questions.",
    url: URL,
    type: "article",
    locale: "en_PK",
    images: [{ url: "/bg/geo-hero.jpg", width: 2560, height: 1329, alt: "VANCOTT SMD LED screen" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "SMD & LED Screen FAQ Pakistan | Common Questions",
    description: "The questions people actually ask about SMD and LED screens.",
    images: ["/bg/geo-hero.jpg"],
  },
};

// Questions live in lib/faq.ts so this page and the homepage FAQ section
// render from ONE source and can never drift apart.
const GENERAL = GENERAL_FAQ;
const PAKISTAN = PAKISTAN_FAQ;

export default function FaqPage() {
  const all = [...GENERAL, ...PAKISTAN];
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
          { "@type": "ListItem", position: 2, name: "FAQ", item: URL },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${URL}#faq`,
        mainEntity: all.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  const Block = ({ title, kicker, items }: { title: string; kicker: string; items: QA[] }) => (
    <section className="mt-20">
      <p className="hud mb-4">{kicker}</p>
      <h2 className="h-display mb-8" style={{ fontSize: "clamp(1.7rem,3.4vw,2.7rem)", lineHeight: 1.04 }}>
        {title}
      </h2>
      <dl className="grid gap-x-14 gap-y-8 lg:grid-cols-2">
        {items.map((f) => (
          <div key={f.q} className="border-t border-white/10 pt-5">
            <dt className="text-lg font-light leading-snug text-white">{f.q}</dt>
            <dd className="mt-3 text-sm font-light leading-relaxed text-white">{f.a}</dd>
          </div>
        ))}
      </dl>
    </section>
  );

  return (
    <main className="page-scrim relative mx-auto w-full max-w-[1600px] px-6 py-[14vh] md:px-12 lg:px-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      <nav aria-label="Breadcrumb" className="mb-8">
        <ol className="flex gap-2 text-xs uppercase tracking-[0.18em] text-white">
          <li><Link href="/" className="transition-colors hover:text-blue-300">Home</Link></li>
          <li aria-hidden>/</li>
          <li aria-current="page">FAQ</li>
        </ol>
      </nav>

      <p className="hud mb-5">EVERYTHING ASKED</p>
      <h1
        className="h-display"
        style={{ fontSize: "clamp(2.4rem,6.5vw,5.4rem)", maxWidth: "16ch", lineHeight: 0.98, textWrap: "balance" }}
      >
        Straight answers about SMD screens
      </h1>
      <p className="mt-9 max-w-[62ch] text-lg font-light leading-relaxed text-white">
        What the technology actually is, what the numbers mean, and the questions
        that only come up in Pakistan, load shedding, monsoon, customs and who
        turns up when it breaks.
      </p>

      <Block kicker="THE TECHNOLOGY" title="What it is and how it works" items={GENERAL} />
      <Block kicker="IN PAKISTAN" title="The questions we get asked here" items={PAKISTAN} />

      <section className="mt-20 border-t border-white/10 pt-10">
        <h2 className="h-display mb-4" style={{ fontSize: "clamp(1.4rem,2.6vw,2rem)", lineHeight: 1.1 }}>
          Still have a question?
        </h2>
        <p className="mb-7 max-w-[54ch] text-sm font-light leading-relaxed text-white">
          Send the wall size, the viewing distance and a photo of the location.
          That is enough for us to tell you the right pitch and quote it.
        </p>
        <div className="flex flex-wrap gap-4">
          <a
            href={WA_PRIMARY}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-md bg-[#2769B3] px-6 py-3 text-sm tracking-wide text-white transition-shadow hover:shadow-[0_0_32px_rgba(39,105,179,.5)]"
          >
            Ask us directly
          </a>
          <Link href="/buying-guide/" className="rounded-md border border-white/25 px-6 py-3 text-sm tracking-wide text-white transition-colors hover:border-white/60">
            How to inspect a supplier
          </Link>
          <Link href="/warranty-support/" className="rounded-md border border-white/25 px-6 py-3 text-sm tracking-wide text-white transition-colors hover:border-white/60">
            Warranty &amp; support
          </Link>
          <Link href="/led-screen-rental/" className="rounded-md border border-white/25 px-6 py-3 text-sm tracking-wide text-white transition-colors hover:border-white/60">
            Rent for an event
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
