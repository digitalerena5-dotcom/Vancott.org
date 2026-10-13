import type { MetadataRoute } from "next";
import { cities as allCities, isIndexedCity } from "@/lib/cities";
import { sectors } from "@/lib/sectors";
import { rentalCities } from "@/lib/rental";
import { SITE as BASE } from "@/lib/site";


// The static export runs with `trailingSlash: true`, so every page's real URL, 
// and the canonical Next emits into its <head>, ends in "/". The sitemap MUST
// use the identical form: a sitemap entry that differs from the page's own
// canonical is a conflicting signal, and Google will treat the two as separate
// URLs and split their ranking signals.
const url = (path = "") => `${BASE}/${path ? `${path}/` : ""}`;

// noindex cities stay out of the sitemap (see isIndexedCity in lib/cities)
const cities = allCities.filter((c) => isIndexedCity(c.name));

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: url(), lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: url("process"), lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: url("warranty-support"), lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: url("buying-guide"), lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: url("led-screen-rental"), lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    // installation — the commercial, highest-value intent
    { url: url("smd-screen-installation"), lastModified: now, changeFrequency: "monthly", priority: 1.0 },
    { url: url("faq"), lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: url("digital-standee-rental-lahore"), lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    // the flagship product's own page
    { url: url("cob-led-display-pakistan"), lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    // price intent: the highest-volume commercial query in this market
    { url: url("smd-screen-price-pakistan"), lastModified: now, changeFrequency: "monthly", priority: 1.0 },
    // NOTE: /led-screens/<city>/ is deliberately absent. Those pages are
    // noindex (see the comment in app/led-screens/[city]/page.tsx): they
    // duplicate the installation pages' intent and stay as internal hubs only.
    // rental city pages: the four rental markets only (lib/rental.ts)
    ...rentalCities.map(({ city: c }) => ({
      url: url(`led-screen-rental/${c.slug}`),
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    // programmatic installation city pages — the revenue intent
    ...cities.map((c) => ({
      url: url(`smd-screen-installation/${c.slug}`),
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 1.0,
    })),
    // sector pages, application/use-case intent
    ...sectors.map((s) => ({
      url: url(`led-displays/${s.slug}`),
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
