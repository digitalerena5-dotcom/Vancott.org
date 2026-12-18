import type { MetadataRoute } from "next";
import { SITE as BASE } from "@/lib/site";


// AI answer engines only cite what they are allowed to crawl. Many sites block
// these by default (or via a host's WAF) and silently lose all AI visibility, 
// so they are allow-listed explicitly alongside classic search crawlers.
const AI_CRAWLERS = [
  "GPTBot", // OpenAI. ChatGPT training
  "OAI-SearchBot", // OpenAI. ChatGPT Search results
  "ChatGPT-User", // OpenAI, live browsing on user request
  "ClaudeBot", // Anthropic. Claude
  "Claude-User",
  "Claude-SearchBot",
  "anthropic-ai",
  "PerplexityBot", // Perplexity
  "Perplexity-User",
  "Google-Extended", // Gemini / AI Overviews grounding
  "Applebot-Extended", // Apple Intelligence
  "CCBot", // Common Crawl, feeds many models
  "Meta-ExternalAgent",
  "cohere-ai",
  "DuckAssistBot",
  "YouBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      // /api/ is the lead-logging endpoint: nothing there for a search result
      { userAgent: "*", allow: "/", disallow: "/api/" },
      // classic search engines, named explicitly as well
      { userAgent: ["Googlebot", "Bingbot"], allow: "/", disallow: "/api/" },
      ...AI_CRAWLERS.map((ua) => ({ userAgent: ua, allow: "/", disallow: "/api/" })),
    ],
    sitemap: `${BASE}/sitemap.xml`,
    host: BASE,
  };
}

// static export (Next.js 16 requires this to be explicit)
export const dynamic = "force-static";
