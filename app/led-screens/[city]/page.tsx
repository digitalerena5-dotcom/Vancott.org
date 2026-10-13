// PROGRAMMATIC CITY PAGES, /led-screens/<city>
//
// Server component (zero client JS). One template, one static page per city,
// each with its own title/description/canonical, LocalBusiness + Breadcrumb +
// FAQ JSON-LD, and internal links back to the product and process pages.
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cities, getCity, projectsIn } from "@/lib/cities";
import { sectors } from "@/lib/sectors";
import { products } from "@/lib/projects";
import { SITE, OG_IMAGE } from "@/lib/site";
import PhonePair from "@/components/PhonePair";
import { WA_PRIMARY, PHONES_SENTENCE } from "@/lib/contact";
import { rentalFor } from "@/lib/rental";
import QuoteForm from "@/components/QuoteForm";

export const dynamicParams = false;

export function generateStaticParams() {
  return cities.map((c) => ({ city: c.slug }));
}

export function generateMetadata({ params }: { params: { city: string } }): Metadata {
  const city = getCity(params.city);
  if (!city) return {};
  // ≤60 chars, keyword-led
  const title = `LED Screens ${city.name} | SMD Displays & Video Walls`;
  const description = `SMD LED screens, video walls and digital signage in ${city.name}. Supply, installation and service by VANCOTT, outdoor advertising since 2001.`;
  const url = `${SITE}/led-screens/${city.slug}/`;
  return {
    title,
    description,
    alternates: { canonical: url },
    // NOINDEX, deliberately. This page and /smd-screen-installation/<city>/
    // answer the same search ("LED screen <city>"), and the installation page
    // is the stronger, commercial one. Two pages competing for one query split
    // the signals and neither wins. This stays live as an internal hub and
    // passes its links on; the installation page is the one Google ranks.
    robots: { index: false, follow: true },
    openGraph: { title, description, url, type: "website", locale: "en_PK", images: [OG_IMAGE] },
    twitter: { card: "summary_large_image", title, description, images: [OG_IMAGE.url] },
  };
}

export default function CityPage({ params }: { params: { city: string } }) {
  const city = getCity(params.city);
  if (!city) notFound();

  const installs = projectsIn(city.name);
  const rental = rentalFor(city.slug);
  const url = `${SITE}/led-screens/${city.slug}/`;

  const faqs = [
    {
      q: `How much does an SMD screen cost in ${city.name}?`,
      a: `Price depends on pixel pitch, total area and whether the screen is indoor or outdoor, an outdoor P10 facade and an indoor P2 video wall of the same size sit at very different price points. Send us the wall size and viewing distance on ${PHONES_SENTENCE} and we will quote against your actual site.`,
    },
    {
      q: `Do you install as well as supply in ${city.name}?`,
      a: `Yes. We survey the site, fabricate or specify the structure, install the cabinets, commission the controller and hand over a working screen. We have been in outdoor advertising since 2001 and moved into digital signage as a registered firm in 2014.`,
    },
    {
      q: `Which pixel pitch should I choose?`,
      a: `Pixel pitch is set by how close the closest viewer stands, roughly, minimum comfortable viewing distance in metres tracks the pitch number. A roadside screen read from 10 m upward is fine at P8-P10; a reception wall viewed from 2 m needs P1.5-P2.5.`,
    },
    {
      q: `Do you supply video walls in ${city.name}?`,
      a: `Yes, a video wall in ${city.name} is the same LED technology at a finer pitch, built as one seamless surface rather than separate monitors with bezels between them. For indoor lobby and boardroom video walls we normally specify P1.5-P2.5.`,
    },
    {
      q: `Is this digital signage or an LED screen?`,
      a: `Both terms describe the same install. Digital signage in ${city.name} usually means the screen plus the software that schedules what plays on it, we supply the display and the controller, and our in-house software handles the scheduling.`,
    },
    {
      q: `Do you service ${city.name} after installation?`,
      a: `Yes, spares, module swaps and controller support. Our offices are in Lahore and we travel for installation and service across the cities we work in.`,
    },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
          { "@type": "ListItem", position: 2, name: `LED Screens ${city.name}`, item: url },
        ],
      },
      {
        // A Service in this city, provided by the ONE business entity defined
        // in app/layout.tsx. This used to be a second LocalBusiness per city,
        // which told Google there were fourteen VANCOTTs with differing details.
        "@type": "Service",
        name: `SMD LED screens in ${city.name}`,
        description: `SMD LED screens, video walls and digital signage in ${city.name}, Pakistan.`,
        url,
        provider: { "@id": `${SITE}/#localbusiness` },
        areaServed: { "@type": "City", name: city.name },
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
      {/* JSON-LD. All values are server-authored constants and `dynamicParams
          = false` limits [city] to the slugs in generateStaticParams, so there
          is no user input here, but `<` is still escaped so no future data
          edit could ever close the <script> tag early. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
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
            LED Screens {city.name}
          </li>
        </ol>
      </nav>

      <p className="hud mb-3">{city.name.toUpperCase()} · PAKISTAN</p>
      <h1
        className="h-display"
        style={{
          fontSize: "clamp(2.5rem,6vw,5rem)",
          maxWidth: "16ch",
          lineHeight: 1,
          textWrap: "balance",
        }}
      >
        LED screens in {city.name}
      </h1>

      {/* keyword in the first 100 words, stated naturally */}
      <p className="mt-8 max-w-[62ch] text-base font-light leading-relaxed text-white/75">
        {city.blurb}
      </p>
      <p className="mt-4 max-w-[62ch] text-base font-light leading-relaxed text-white/60">
        We supply and install SMD LED screens, video walls and digital signage
        across {city.name}, including {city.areas.slice(0, 3).join(", ")} and{" "}
        {city.areas[city.areas.length - 1]}. VANCOTT has worked in Pakistani
        outdoor advertising since 2001 and has been a registered digital-signage
        firm since 2014.
      </p>

      {/* same pill buttons as every other page (these were 6px squares) */}
      <div className="cb-cta__row mt-10">
        <PhonePair />
        <a href={WA_PRIMARY} target="_blank" rel="noopener noreferrer" className="cb-btn cb-btn--solid">
          WhatsApp for a {city.name} quote
        </a>
      </div>

      {/* Real installs only. Cities without evidenced work show nothing here. */}
      {installs.length > 0 && (
        <section className="mt-20">
          <h2 className="h-display mb-6" style={{ fontSize: "clamp(1.6rem,3vw,2.4rem)", lineHeight: 1.05 }}>
            Installed in {city.name}
          </h2>
          <ul className="grid gap-4 sm:grid-cols-2">
            {installs.map((p) => (
              <li key={p.client} className="rounded-xl border border-white/10 p-5">
                <p className="text-xs uppercase tracking-[0.16em] text-blue-300/80">{p.product} · {p.pitch}</p>
                <h3 className="mt-2 text-lg text-white">{p.client}</h3>
                <p className="mt-1 text-sm text-white/55">
                  {p.title} · {p.size}
                </p>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="mt-20">
        <h2 className="h-display mb-6" style={{ fontSize: "clamp(1.6rem,3vw,2.4rem)", lineHeight: 1.05 }}>
          What we install in {city.name}
        </h2>
        <ul className="grid gap-4 sm:grid-cols-2">
          {products.map((p) => (
            <li key={p.name} className="rounded-xl border border-white/10 p-5">
              <h3 className="text-lg text-white">{p.name}</h3>
              <p className="mt-1 text-xs tracking-wide text-blue-300/80">{p.spec}</p>
              <p className="mt-3 text-sm font-light leading-relaxed text-white/60">{p.desc}</p>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-white/55">
          Not sure which pitch your room needs?{" "}
          <Link href="/process/" className="text-blue-300 underline underline-offset-4 hover:text-blue-200">
            Work it out on our pixel-pitch page
          </Link>
          .
        </p>
      </section>

      <section className="mt-20">
        <h2 className="h-display mb-6" style={{ fontSize: "clamp(1.6rem,3vw,2.4rem)", lineHeight: 1.05 }}>
          LED screens in {city.name}, common questions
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
          {rental && (
            <>
              {" · "}
              <Link href={`/led-screen-rental/${rental.city.slug}/`} className="text-blue-300 underline underline-offset-4 hover:text-blue-200">
                Renting a screen in {rental.city.name}?
              </Link>
            </>
          )}
        </p>
      </section>

      <section className="mt-20 border-t border-white/10 pt-8">
        {/* SEO: completes the link mesh, every city links to every sector and
            to every other city, so crawl depth from the homepage is never
            more than two hops to any page on the site. */}
        <h2 className="mb-4 text-xs uppercase tracking-[0.18em] text-white/45">
          {city.name} displays by sector
        </h2>
        <ul className="mb-8 flex flex-wrap gap-x-6 gap-y-2">
          {sectors.map((s) => (
            <li key={s.slug}>
              <Link
                href={`/led-displays/${s.slug}/`}
                className="text-sm text-white/65 underline underline-offset-4 transition-colors hover:text-white"
              >
                {s.name}
              </Link>
            </li>
          ))}
        </ul>

        {/* same quote path as the installation and rental pages: this page is
            noindex, but visitors still land on it from internal links */}
        <div className="rc-quote px-0">
          <QuoteForm city={city.name} heading={`Get a quote for ${city.name}`} />
        </div>

        <h2 className="mb-4 text-xs uppercase tracking-[0.18em] text-white/45">Other cities we serve</h2>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {cities
            .filter((c) => c.slug !== city.slug)
            .map((c) => (
              <li key={c.slug}>
                <Link
                  href={`/led-screens/${c.slug}/`}
                  className="text-sm text-white/65 underline underline-offset-4 transition-colors hover:text-white"
                >
                  LED screens {c.name}
                </Link>
              </li>
            ))}
        </ul>
      </section>
    </main>
  );
}
