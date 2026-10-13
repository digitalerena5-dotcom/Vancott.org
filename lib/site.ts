// Single source of truth for the production origin.
//
// Every canonical, sitemap <loc>, robots host, Open Graph URL and JSON-LD @id
// is built from this. It used to be hardcoded in ~15 files, which is how a
// domain move silently leaves half the site pointing at the old host.
// No trailing slash: callers append "/" or "/path/".
export const SITE = "https://vancott.org";

// Default social share image. Pages that define their own `openGraph` block
// REPLACE the root layout's block rather than merging with it, so each of them
// must pass this explicitly or they ship with no og:image at all.
export const OG_IMAGE = {
  url: "/bg/geo-hero.jpg",
  width: 3840,
  height: 2160,
  alt: "VANCOTT SMD LED displays",
};
