import type { MetadataRoute } from "next";
import { cities as allCities, isIndexedCity } from "@/lib/cities";
import { sectors } from "@/lib/sectors";
import { SITE as BASE } from "@/lib/site";


// The static export runs with `trailingSlash: true`, so every page's real URL, 
// and the canonical Next emits into its <head>, ends in "/". The sitemap MUST
// use the identical form: a sitemap entry that differs from the page's own
// canonical is a conflicting signal, and Google will treat the two as separate
// URLs and split their ranking signals.
const url = (path = "") => `${BASE}/${path ? `${path}/` : ""}`;

// installation city pages: noindex cities stay out (see isIndexedCity in lib/cities)
const cities = allCities.filter((c) => isIndexedCity(c.name));

// REAL last-changed date, not the build time. A sitemap that says "changed
// today" on every build teaches Google to ignore its dates. Update this when
// page content actually changes.
const CONTENT_UPDATED = "2026-12-15";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date(CONTENT_UPDATED);
  return [
    { url: url(), lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: url("process"), lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: url("warranty-support"), lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: url("buying-guide"), lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    // installation — the commercial, highest-value intent
    { url: url("smd-screen-installation"), lastModified: now, changeFrequency: "monthly", priority: 1.0 },
    { url: url("faq"), lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    // the "what is an SMD screen" guide: the biggest informational query set
    { url: url("what-is-smd-screen"), lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    // the flagship product's own page
    { url: url("cob-led-display-pakistan"), lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    // price intent: the highest-volume commercial query in this market
    { url: url("smd-screen-price-pakistan"), lastModified: now, changeFrequency: "monthly", priority: 1.0 },
    // NOTE: /led-screens/<city>/ is deliberately absent. Those pages are
    // noindex (see the comment in app/led-screens/[city]/page.tsx): they
    // duplicate the installation pages' intent and stay as internal hubs only.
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

// static export (Next.js 16 requires this to be explicit)
export const dynamic = "force-static";
