import type { Metadata } from "next";
import "./globals.css";
import { celias } from "@/lib/fonts";
import SmoothScroll from "@/components/SmoothScroll";
import SiteChrome from "@/components/SiteChrome";
import Analytics from "@/components/Analytics";
import { cities as ALL_CITIES } from "@/lib/cities";
import { SITE } from "@/lib/site";
import { CONTACTS, PRIMARY } from "@/lib/contact";

export const metadata: Metadata = {
  // production origin lives in lib/site.ts
  metadataBase: new URL(SITE),
  title: "SMD LED Screens Pakistan | Installation & Rental | VANCOTT",
  // ≤155 chars so Google doesn't truncate it in the SERP
  description:
    "Authorised Hikvision SMD dealer & system integrator in Pakistan. LED screens, video walls, audio and turnkey installation. Established 2001.",
  keywords: [
    // highest-intent PK queries first (price/cost terms dominate local search)
    "SMD screen price in Pakistan", "LED screen price in Pakistan",
    "SMD screen Pakistan", "LED screen Lahore", "SMD screen Karachi",
    "SMD screen Islamabad", "outdoor LED display Pakistan", "indoor SMD screen",
    "video wall Pakistan", "COB LED display", "digital signage Pakistan",
    "LED screen installation Lahore", "billboard LED screen Pakistan",
    // international
    "LED video wall supplier", "SMD screen supplier", "LED screen dealer Pakistan",
    // new-content terms: authorisation, aftercare, turnkey scope
    "authorised Hikvision dealer Pakistan", "Hikvision SMD Pakistan",
    "LED screen warranty Pakistan", "LED screen maintenance Pakistan",
    "LED screen repair Pakistan", "turnkey AV solutions Pakistan",
    "sound system installation Pakistan", "LED video wall conference room",
    "Dolby Vision LED display", "how to buy LED screen Pakistan",
    "LED screen rental Pakistan", "SMD screen on rent", "event LED screen rental",
    "wedding LED screen Pakistan", "concert LED wall rental",
  ],
  alternates: {
    canonical: "/",
    languages: { "en-PK": "/", "x-default": "/" },
  },
  category: "Digital Signage & LED Displays",
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  openGraph: {
    title: "SMD LED Screens Pakistan | Installation & Rental | VANCOTT",
    description:
      "Authorised Hikvision SMD dealer & system integrator. LED screens, video walls, audio and turnkey installation. Established 2001.",
    url: "/",
    siteName: "VANCOTT",
    type: "website",
    locale: "en_PK",
    images: [{ url: "/bg/geo-hero.jpg", width: 3840, height: 2160, alt: "VANCOTT SMD displays" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "SMD LED Screens Pakistan | Installation & Rental | VANCOTT",
    description: "SMD LED screens, video walls & digital signage, since 2001.",
    images: ["/bg/geo-hero.jpg"],
  },
};

const CITY_NAMES = ALL_CITIES.map((c) => c.name);

// Full entity graph. LocalBusiness drives the Pakistan map-pack (local orders);
// Organization + Service + areaServed:Worldwide support international queries.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE}/#organization`,
      name: "VANCOTT",
      url: SITE,
      email: "Vancott2@gmail.com",
      telephone: PRIMARY.intl,
      foundingDate: "2001",
      description:
        // NOT "manufacturer". VANCOTT is an authorised Hikvision dealer and
        // System Integrator. Claiming manufacture also contradicts the
        // hasCredential block below.
        "Pakistani outdoor-advertising and digital-signage company. Authorised Hikvision dealer and System Integrator supplying SMD LED screens, video walls and COB fine-pitch displays. Turning visions into reality since 2001.",
      logo: { "@type": "ImageObject", url: `${SITE}/icon.png` },
      // sameAs, the brand's verified profiles. Helps Google connect this site
      // to the VANCOTT entity across the web (Knowledge Graph signal).
      sameAs: [
        "https://www.instagram.com/vancottvisuals/",
        "https://pk.linkedin.com/in/waseem-manzoor-21aa7453",
        "https://www.facebook.com/profile.php?id=61578126334345",
      ],
      // third-party authorisation, a real credibility signal for search
      hasCredential: {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "Authorised Dealer & System Integrator",
        recognizedBy: { "@type": "Organization", name: "Hikvision" },
        name: "Hikvision SMD segment. Authorised Dealer and System Integrator, Pakistan",
      },
      knowsAbout: [
        "SMD LED displays", "COB fine-pitch LED", "GOB LED displays", "LED video walls",
        "LED screen rental", "digital standees",
        "digital signage", "outdoor advertising", "audio systems",
        "system integration", "Dolby Vision HDR displays",
      ],
      // A named person behind the company: one of the signals answer engines
      // use to decide a business is real. The LinkedIn profile is the same one
      // already listed in sameAs above.
      employee: {
        "@type": "Person",
        name: "CH Waseem Manzoor",
        jobTitle: "Chief Executive Officer",
        worksFor: { "@id": `${SITE}/#organization` },
        sameAs: "https://pk.linkedin.com/in/waseem-manzoor-21aa7453",
      },
      // both enquiry lines, Director first (lib/contact.ts)
      contactPoint: CONTACTS.map((c) => ({
        "@type": "ContactPoint",
        telephone: c.intl,
        contactType: "sales",
        description: c.role,
        areaServed: ["PK", "AE", "SA", "GB", "US"],
        availableLanguage: ["en", "ur"],
      })),
    },
    {
      "@type": "LocalBusiness",
      "@id": `${SITE}/#localbusiness`,
      name: "VANCOTT",
      parentOrganization: { "@id": `${SITE}/#organization` },
      description:
        "SMD LED screens, video walls and digital signage across Pakistan. Outdoor advertising since 2001; digital-signage firm registered 2014.",
      telephone: CONTACTS.map((c) => c.intl),
      email: "Vancott2@gmail.com",
      url: SITE,
      priceRange: "$$",
      // NO ADDRESS, ANYWHERE (client direction). VANCOTT is published as a
      // service-area business: areaServed instead of a street address, which
      // is also Google's guidance for businesses that serve customers at their
      // sites. Every other page references THIS entity by @id rather than
      // declaring its own, so there is exactly one business, one set of
      // details. Do not add a PostalAddress here or anywhere else.
      // areaServed is generated from lib/cities so tier changes stay in sync
      areaServed: [
        { "@type": "Country", name: "Pakistan" },
        ...CITY_NAMES.map((n) => ({ "@type": "City", name: n })),
      ],
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
          opens: "09:00",
          closes: "19:00",
        },
      ],
    },
    {
      "@type": "Service",
      "@id": `${SITE}/#service`,
      name: "SMD LED screen supply, installation and support",
      provider: { "@id": `${SITE}/#organization` },
      serviceType: "LED display installation",
      // local + international reach
      areaServed: [{ "@type": "Country", name: "Pakistan" }, "Worldwide"],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Display products and services",
        // Everything the site sells, each pointing at the page that covers
        // it, so a search engine can tie a query to the right URL. The COB
        // range matches the homepage section (P0.9 to P1.5). Rentals name the
        // four markets they are offered in and nothing wider.
        itemListElement: [
          { "@type": "Offer", url: `${SITE}/smd-screen-installation/`, itemOffered: { "@type": "Product", name: "Outdoor SMD LED screen (P4-P10)" } },
          { "@type": "Offer", url: `${SITE}/smd-screen-installation/`, itemOffered: { "@type": "Product", name: "Indoor SMD LED screen (P1.5-P3)" } },
          { "@type": "Offer", url: `${SITE}/cob-led-display-pakistan/`, itemOffered: { "@type": "Product", name: "Premium indoor COB fine-pitch LED display (P0.9 to P1.5)" } },
          { "@type": "Offer", url: `${SITE}/smd-screen-installation/`, itemOffered: { "@type": "Product", name: "LED video wall and facade signage" } },
          {
            "@type": "Offer", url: `${SITE}/led-screen-rental/`,
            itemOffered: {
              "@type": "Service", name: "LED screen rental for events",
              areaServed: ["Lahore", "Islamabad", "Rawalpindi", "Multan", "Faisalabad"].map((n) => ({ "@type": "City", name: n })),
            },
          },
          {
            "@type": "Offer", url: `${SITE}/digital-standee-rental-lahore/`,
            itemOffered: {
              "@type": "Service", name: "Digital standee rental, Lahore (GOB P1.8 indoor, 6 ft x 2 ft display)",
              areaServed: { "@type": "City", name: "Lahore" },
            },
          },
        ],
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE}/#website`,
      url: SITE,
      name: "VANCOTT",
      publisher: { "@id": `${SITE}/#organization` },
      inLanguage: "en-PK",
    },
    // NO FAQPage HERE, deliberately.
    //
    // This block previously emitted the same five questions into every one of
    // the 27 exported pages. Identical FAQ markup repeated site-wide is the
    // kind of thing Google discounts or flags, and on most of those URLs the
    // answers pointed at copy that did not exist on the page. All five
    // questions now live in lib/faq.ts and are rendered, with schema, on /faq
    // only, one FAQPage, on one URL, backed by real page content.
    // Do not reintroduce a site-wide FAQPage.
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-PK" className={celias.variable}>
      {/* NO opaque bg here, the fixed Ambient (z-index:-1) must show through */}
      <body className="text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {/* SPEED: tell the browser to fetch a page the moment the visitor
            hovers or starts to press a link to it, so the click has nothing
            left to download. Same-site pages only; ignored by browsers that
            do not support it. Prefetch, not prerender, so analytics never
            counts a page nobody opened. */}
        <script
          type="speculationrules"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              prefetch: [{ where: { and: [{ href_matches: "/*" }, { not: { href_matches: "/*.*" } }] }, eagerness: "moderate" }],
            }),
          }}
        />
        {/* A11Y: first focusable element on the page, lets keyboard and screen
            reader users jump past the nav straight to content. Visually hidden
            until focused. */}
        <a href="#main" className="skip-link">
          Skip to main content
        </a>
        <SiteChrome />
        <SmoothScroll>
          <main id="main">{children}</main>
        </SmoothScroll>
        <Analytics />
      </body>
    </html>
  );
}
