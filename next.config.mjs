/** @type {import('next').NextConfig} */

// Content-Security-Policy: locks the site to its own origin. Blocks injected
// external scripts/frames (the main XSS/defacement vector). 'unsafe-inline' is
// required by Next's hydration + styled-jsx; data:/blob: are needed for
// next/image and three.js textures. No external hosts are allowed.
// Google Analytics (GA4) hosts are whitelisted in script-src / img-src /
// connect-src. Kept in sync with public/.htaccess, which is the policy that
// actually ships on the static Apache host.
const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://*.googletagmanager.com https://www.clarity.ms https://*.clarity.ms",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://www.googletagmanager.com https://*.googletagmanager.com https://www.google-analytics.com https://*.google-analytics.com https://*.g.doubleclick.net https://www.google.com https://*.google.com https://*.google.com.pk https://*.clarity.ms https://c.bing.com",
  "font-src 'self' data:",
  "connect-src 'self' https://www.google-analytics.com https://*.google-analytics.com https://analytics.google.com https://*.analytics.google.com https://www.googletagmanager.com https://*.googletagmanager.com https://*.g.doubleclick.net https://www.google.com https://*.google.com https://*.google.com.pk https://pagead2.googlesyndication.com https://*.clarity.ms https://c.bing.com https://www.googleadservices.com",
  "media-src 'self'",
  "worker-src 'self' blob:",
  "frame-src 'none'",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
  "manifest-src 'self'",
  "upgrade-insecure-requests",
].join("; ");

// CSP is applied in PRODUCTION only. `next dev` requires 'unsafe-eval' for
// React Refresh/HMR, which this policy forbids — applying it in dev breaks
// hydration. Dev runs on localhost (not exposed), so the trade-off is safe.
const isProd = process.env.NODE_ENV === "production";

const securityHeaders = [
  ...(isProd ? [{ key: "Content-Security-Policy", value: csp }] : []),
  { key: "X-Frame-Options", value: "DENY" }, // clickjacking
  { key: "X-Content-Type-Options", value: "nosniff" }, // MIME sniffing
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  {
    key: "Permissions-Policy",
    value:
      "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()",
  },
  { key: "X-DNS-Prefetch-Control", value: "on" },
  // cross-origin isolation — stops other sites embedding/reading this one
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "Cross-Origin-Resource-Policy", value: "same-origin" },
  // block legacy Adobe cross-domain policy files
  { key: "X-Permitted-Cross-Domain-Policies", value: "none" },
];

// STATIC EXPORT for Hostinger shared hosting (Apache, no Node runtime).
// `npm run export` sets this; plain `next build`/`next dev` are unaffected.
// Static export cannot run next/image's optimizer or headers() — hence
// `images.unoptimized` below and public/.htaccess for the security headers.
const isExport = process.env.BUILD_TARGET === "static";

const nextConfig = {
  ...(isExport ? { output: "export" } : {}),
  // Every page address ends in "/" on BOTH hosts. Canonicals, sitemap and
  // internal links all use the slash form; without this, Vercel would 308 each
  // of them to the no-slash version and Google would see conflicting URLs.
  trailingSlash: true,
  // `*.server.ts` files (the /api/lead backup endpoint) only exist in a
  // server build (Vercel). The static export has no server and leaves them out.
  ...(isExport ? {} : { pageExtensions: ["tsx", "ts", "jsx", "js", "server.ts"] }),
  reactStrictMode: true, // catches unsafe lifecycle patterns -> fewer runtime crashes
  poweredByHeader: false, // hide "X-Powered-By: Next.js" (version fingerprinting)
  compress: true,
  productionBrowserSourceMaps: false, // don't ship source maps to the public
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 31536000,
    // no optimizer server on Apache — source images are pre-compressed instead
    ...(isExport ? { unoptimized: true } : {}),
  },
  // Rental + standee pages were removed in Dec 2026 (archived on D:, to return
  // later). Their old addresses send visitors and Google to the SMD pages
  // instead of an error page. Server builds only (Vercel); the static export
  // gets the same rules from public/.htaccess.
  ...(isExport ? {} : {
    async redirects() {
      return [
        { source: "/led-screen-rental/:path*", destination: "/smd-screen-installation/", permanent: true },
        { source: "/digital-standee-rental-lahore/:path*", destination: "/smd-screen-installation/", permanent: true },
      ];
    },
  }),
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      // long-cache immutable static assets for performance
      {
        source: "/:all*(woff2|ttf|otf|png|jpg|jpeg|webp|avif|svg|mp4|webm)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
