import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "VANCOTT. SMD LED Screens",
    short_name: "VANCOTT",
    description:
      "SMD LED screens, video walls and digital signage across Pakistan. Turning visions into reality since 2001.",
    start_url: "/",
    display: "standalone",
    background_color: "#03030A",
    theme_color: "#2769B3",
    lang: "en-PK",
    categories: ["business", "shopping"],
    icons: [
      { src: "/icon.png", sizes: "512x512", type: "image/png", purpose: "any" },
    ],
  };
}

// static export (Next.js 16 requires this to be explicit)
export const dynamic = "force-static";
