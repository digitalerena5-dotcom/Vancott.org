// PROGRAMMATIC SECTOR PAGES, /led-displays/<sector>
//
// Server component (zero client JS). Application/use-case search intent, and
// the internal-link partner to the city pages: cities cover "where", sectors
// cover "what for". Both link to each other and to /process.
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { sectors, getSector } from "@/lib/sectors";
// `cities` here is COVERAGE only (areaServed + the city link list). The FAQ's
// delivery claim uses evidencedCityNames, see the guardrail in lib/cities.ts.
import { cities, evidencedCityNames, listSentence } from "@/lib/cities";
import { SITE } from "@/lib/site";
import { WA_PRIMARY, PHONES_SENTENCE } from "@/lib/contact";
import PhonePair from "@/components/PhonePair";
import QuoteForm from "@/components/QuoteForm";

export const dynamicParams = false;

export function generateStaticParams() {
  return sectors.map((s) => ({ sector: s.slug }));
}

export function generateMetadata({ params }: { params: { sector: string } }): Metadata {
  const s = getSector(params.sector);
  if (!s) return {};
  const title = `${s.name} LED Displays Pakistan | VANCOTT`;
  const description = `${s.name} LED screens and video walls in Pakistan, pixel pitch, brightness and placement guidance, supplied and installed by VANCOTT since 2001.`;
  const url = `${SITE}/led-displays/${s.slug}/`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title, description, url, type: "website", locale: "en_PK",
    images: [{ url: "/bg/geo-hero.jpg", width: 2560, height: 1329, alt: "VANCOTT SMD LED screen installation" }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/bg/geo-hero.jpg"] },
  };
}

export default function SectorPage({ params }: { params: { sector: string } }) {
  const s = getSector(params.sector);
  if (!s) notFound();

  const url = `${SITE}/led-displays/${s.slug}/`;

  const faqs = [
    {
      q: `What pixel pitch is right for ${s.name.toLowerCase()}?`,
      a: `${s.typical.pitch} is typical for this environment. ${s.typical.note} Pitch is driven by the closest viewer, so confirm your minimum viewing distance before ordering.`,
    },
    {
      q: `How bright does a ${s.name.toLowerCase()} screen need to be?`,
      a: `${s.typical.brightness} is the usual range here. Brightness is set by ambient light: an indoor screen specified at outdoor brightness is uncomfortable to sit near and wastes power.`,
    },
    {
      q: `Do you supply and install nationwide?`,
      // DELIVERY claim -> evidencedCityNames only (see lib/cities.ts).
      a: `We work from Lahore, with delivered installations in ${listSentence(
        evidencedCityNames,
      )}, and cover the rest of Pakistan for installation and service. Call ${PHONES_SENTENCE} with your location and wall size.`,
    },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
          { "@type": "ListItem", position: 2, name: `${s.name} LED Displays`, item: url },
        ],
      },
      {
        "@type": "Service",
        "@id": `${url}#service`,
        serviceType: `${s.name} LED display supply and installation`,
        description: s.brief,
        url,
        areaServed: cities.map((c) => ({ "@type": "City", name: c.name })),
        // one business entity site-wide, defined in app/layout.tsx
        provider: { "@id": `${SITE}/#localbusiness` },
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <main className="relative mx-auto w-full max-w-5xl px-6 py-[14vh] md:px-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      <nav aria-label="Breadcrumb" className="mb-8">
        <ol className="flex gap-2 text-xs uppercase tracking-[0.18em] text-white/45">
          <li>
            <Link href="/" className="transition-colors hover:text-white">
              Home
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li aria-current="page" className="text-white/80">
            {s.name}
          </li>
        </ol>
      </nav>

      <p className="hud mb-3">SECTOR · {s.name.toUpperCase()}</p>
      <h1
        className="h-display"
        style={{ fontSize: "clamp(2.5rem,6vw,5rem)", maxWidth: "16ch", lineHeight: 1, textWrap: "balance" }}
      >
        {s.headline}
      </h1>

      <p className="mt-8 max-w-[62ch] text-base font-light leading-relaxed text-white/75">{s.brief}</p>

      <section className="mt-12 grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-white/10 p-5">
          <p className="text-xs uppercase tracking-[0.16em] text-white/45">Typical pitch</p>
          <p className="mt-2 text-white">{s.typical.pitch}</p>
        </div>
        <div className="rounded-xl border border-white/10 p-5">
          <p className="text-xs uppercase tracking-[0.16em] text-white/45">Typical brightness</p>
          <p className="mt-2 text-white">{s.typical.brightness}</p>
        </div>
        <div className="rounded-xl border border-white/10 p-5">
          <p className="text-xs uppercase tracking-[0.16em] text-white/45">Where it goes</p>
          <p className="mt-2 text-sm text-white/70">{s.placements.slice(0, 2).join(" · ")}</p>
        </div>
      </section>
      <p className="mt-3 text-xs text-white/40">
        Specifications are typical for this environment and confirmed against your site before quoting.
      </p>

      <section className="mt-16">
        <h2 className="h-display mb-5" style={{ fontSize: "clamp(1.6rem,3vw,2.4rem)", lineHeight: 1.05 }}>
          Common placements
        </h2>
        <ul className="flex flex-wrap gap-3">
          {s.placements.map((p) => (
            <li key={p} className="rounded-md border border-white/10 px-4 py-2 text-sm text-white/70">
              {p}
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-white/55">
          Work out the exact pitch for your room on the{" "}
          <Link href="/process/" className="text-blue-300 underline underline-offset-4 hover:text-blue-200">
            pixel-pitch page
          </Link>
          .
        </p>
      </section>

      <div className="cb-cta__row mt-12">
        <PhonePair />
        <a href={WA_PRIMARY} target="_blank" rel="noopener noreferrer" className="cb-btn cb-btn--solid">
          WhatsApp us
        </a>
      </div>

      <section className="mt-20">
        <h2 className="h-display mb-6" style={{ fontSize: "clamp(1.6rem,3vw,2.4rem)", lineHeight: 1.05 }}>
          {s.name} LED displays, common questions
        </h2>
        <dl className="space-y-6">
          {faqs.map((f) => (
            <div key={f.q} className="border-t border-white/10 pt-5">
              <dt className="text-base text-white">{f.q}</dt>
              <dd className="mt-2 max-w-[68ch] text-sm font-light leading-relaxed text-white/60">{f.a}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-5 text-sm font-light text-white/70">
          Comparing suppliers?{" "}
          <Link href="/buying-guide/" className="text-blue-300 underline underline-offset-4 hover:text-blue-200">
            Eight things to check before you pay
          </Link>
          {" · "}
          <Link href="/led-screen-rental/" className="text-blue-300 underline underline-offset-4 hover:text-blue-200">
            Renting for an event?
          </Link>
        </p>
      </section>

      <section className="mt-20 border-t border-white/10 pt-8">
        <h2 className="mb-4 text-xs uppercase tracking-[0.18em] text-white/45">By city</h2>
        <ul className="mb-8 flex flex-wrap gap-x-6 gap-y-2">
          {cities.map((c) => (
            <li key={c.slug}>
              <Link
                href={`/smd-screen-installation/${c.slug}/`}
                className="text-sm text-white/65 underline underline-offset-4 transition-colors hover:text-white"
              >
                LED screens {c.name}
              </Link>
            </li>
          ))}
        </ul>
        <h2 className="mb-4 text-xs uppercase tracking-[0.18em] text-white/45">Other sectors</h2>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {sectors
            .filter((x) => x.slug !== s.slug)
            .map((x) => (
              <li key={x.slug}>
                <Link
                  href={`/led-displays/${x.slug}/`}
                  className="text-sm text-white/65 underline underline-offset-4 transition-colors hover:text-white"
                >
                  {x.name}
                </Link>
              </li>
            ))}
        </ul>
      </section>

      {/* the page had no way to ask for a price except the floating buttons */}
      <section className="rc-quote">
        <QuoteForm heading="Get a quote for your site" />
      </section>
    </main>
  );
}
