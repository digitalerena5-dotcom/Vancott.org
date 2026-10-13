// NOTE: these are deliberately STATIC imports.
//
// next/dynamic was tried here and reverted: with `ssr` on (required for SEO)
// App Router still ships the component JS in the initial payload, so First Load
// JS did not move (209kB -> 210kB), but the deferred mount made GSAP
// ScrollTrigger measure pin positions against a layout that had not settled,
// which produced snapping/stalling on scroll. No benefit, real regression.
import Hero from "@/components/sections/Hero";
import ScreenReveal from "@/components/sections/ScreenReveal";
import Manifesto from "@/components/sections/Manifesto";
import FeatureSheet from "@/components/sections/FeatureSheet";
import Ribbons from "@/components/sections/Ribbons";
import ProjectsGallery from "@/components/sections/ProjectsGallery";
import GeoRender from "@/components/sections/GeoRender";
import ProcessFilm from "@/components/sections/ProcessFilm";
import SpecDeck from "@/components/sections/SpecDeck";
import CobSeries from "@/components/sections/CobSeries";
import Turnkey from "@/components/sections/Turnkey";
import RentalBand from "@/components/sections/RentalBand";
import StandeeBand from "@/components/sections/StandeeBand";
import Sectors from "@/components/sections/Sectors";
import Clients from "@/components/sections/Clients";
import About from "@/components/sections/About";
import BuyingGuideCTA from "@/components/sections/BuyingGuideCTA";
import Impact from "@/components/sections/Impact";
import Faq from "@/components/sections/Faq";
import Contact from "@/components/sections/Contact";
import SiteLinks from "@/components/sections/SiteLinks";
import PageFX from "@/components/PageFX";
import { SITE } from "@/lib/site";

// Structured data that belongs to THIS page only (the site-wide business
// graph is in app/layout.tsx).
//   WebPage      what the page is, who it is about, when it last changed
//   VideoObject  the COB wall clip, so it can appear in video results
//   ImageObject  the COB wall photograph
// The clip and the photo are described as what they are: a VANCOTT COB wall.
// No client, city or project is named (CobSeries.tsx: [CONFIRM WITH CLIENT]).
// PUBLISHED is the day this version went live; update it on a content change.
const PUBLISHED = "2026-10-12";
const homeLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${SITE}/#webpage`,
      url: `${SITE}/`,
      name: "VANCOTT: SMD LED screens, video walls and COB displays in Pakistan",
      isPartOf: { "@id": `${SITE}/#website` },
      about: { "@id": `${SITE}/#organization` },
      inLanguage: "en-PK",
      dateModified: PUBLISHED,
      primaryImageOfPage: { "@id": `${SITE}/#cob-photo` },
      video: { "@id": `${SITE}/#cob-video` },
    },
    {
      "@type": "VideoObject",
      "@id": `${SITE}/#cob-video`,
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
      "@type": "ImageObject",
      "@id": `${SITE}/#cob-photo`,
      contentUrl: `${SITE}/bg/cob-wall.jpg`,
      width: 2560,
      height: 1403,
      caption: "VANCOTT COB fine-pitch indoor LED wall, photographed in a dark room",
      creator: { "@id": `${SITE}/#organization` },
    },
  ],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homeLd) }} />
      <Hero />
      <ScreenReveal />
      <Manifesto />
      <FeatureSheet />
      <Ribbons />
      <ProjectsGallery />
      <GeoRender />
      <SpecDeck />
      {/* the flagship product, shown as real footage, straight after the
          product grid it belongs to */}
      <CobSeries more />
      <ProcessFilm />
      <Turnkey />
      {/* The step-by-step installation sequence (ScrollBurnText) used to sit
          here. It now lives on the installation city pages, where a reader
          who wants the process in detail actually is (client direction). */}
      <RentalBand />
      {/* one mention of the digital standee, leading to its own page */}
      <StandeeBand />
      <Sectors />
      <BuyingGuideCTA />
      <About />
      <Clients />
      <Impact />
      <Faq />
      <Contact />
      {/* SEO: links the city + sector pages so they are not orphaned */}
      <SiteLinks />
      <PageFX />
    </>
  );
}
