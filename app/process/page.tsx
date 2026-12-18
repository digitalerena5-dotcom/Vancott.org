import type { Metadata } from "next";
import ProcessFilm from "@/components/sections/ProcessFilm";
import SiteLinks from "@/components/sections/SiteLinks";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Pixel Pitch | Choosing an LED Screen | VANCOTT",
  description:
    "Pixel pitch is the one spec that decides where an LED screen works. See ten pitches from P0.9 to P10, and what each is built for.",
  alternates: { canonical: "/process/" },
  openGraph: {
    title: "Pixel Pitch | Choosing an LED Screen | VANCOTT",
    description:
      "Ten pitches from P0.9 to P10, and what each one is built for.",
    url: "/process/",
    type: "website",
    locale: "en_PK",
    images: [{ url: "/bg/geo-hero.jpg", width: 2560, height: 1329, alt: "VANCOTT SMD LED screen installation" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pixel Pitch | Choosing an LED Screen | VANCOTT",
    description: "Ten pitches from P0.9 to P10, and what each one is built for.",
    images: ["/bg/geo-hero.jpg"],
  },
};

// breadcrumb, as on every other inner page
const ld = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
    { "@type": "ListItem", position: 2, name: "Pixel pitch", item: `${SITE}/process/` },
  ],
};

export default function ProcessPage() {
  // standalone page, this section owns the document, so it carries the h1
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <ProcessFilm as="h1" />
      {/* was a dead end for crawlers and readers alike, links out to the
          city and sector pages that reference it */}
      <SiteLinks quote />
    </>
  );
}
