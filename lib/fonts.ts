import localFont from "next/font/local";

// CELIAS, the brand face, self-hosted (client-supplied files). Per client
// direction 2026-07-14: EVERY visible letter on the site uses this family.
// Weights on hand: Thin 200 / Light 300 / Regular 400.
export const celias = localFont({
  src: [
    // woff2, ~62% smaller than the source .otf, on the critical render path
    { path: "../app/fonts/CeliasThin.woff2", weight: "200", style: "normal" },
    { path: "../app/fonts/CeliasLight.woff2", weight: "300", style: "normal" },
    { path: "../app/fonts/Celias.woff2", weight: "400", style: "normal" },
  ],
  variable: "--font-celias",
  display: "swap",
  fallback: ["Sora", "Poppins", "system-ui", "sans-serif"],
});
