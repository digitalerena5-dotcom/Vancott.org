import type { Metadata } from "next";
import ProcessFilm from "@/components/sections/ProcessFilm";
import SiteLinks from "@/components/sections/SiteLinks";

export const metadata: Metadata = {
  title: "Pixel Pitch | Choosing an LED Screen | VANCOTT",
  description:
    "Pixel pitch is the one spec that decides where an LED screen works. See ten pitches from P0.9 to P10, and what each is built for.",
  keywords: [
    "pixel pitch", "SMD screen pitch", "COB LED", "fine pitch LED",
    "P2.5 LED", "P4 LED screen", "P10 outdoor LED", "LED screen pitch guide",
  ],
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

export default function ProcessPage() {
  // standalone page, this section owns the document, so it carries the h1
  return (
    <>
      <ProcessFilm as="h1" />
      {/* was a dead end for crawlers and readers alike, links out to the
          city and sector pages that reference it */}
      <SiteLinks quote />
    </>
  );
}
