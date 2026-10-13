// The client's Illustrator composition, as-is. Fit by WIDTH so the full
// 16:9 image is always visible edge-to-edge, never cover-cropped/zoomed.
// Server component, zero JS.
// NO edge-fade here: this composition carries text in all four corners, and the
// mask was clipping it into unreadability. The image must sit pixel-true.
// NOTE: no data-fx here, page transitions scale sections, which insets the
// edges. This page must sit pixel-true: full width, complete design visible.
//
// <picture> rather than next/image: there is a landscape composition for
// desktop and a purpose-made PORTRAIT composition for phones. <source media>
// means the browser fetches ONLY the one it needs; a CSS show/hide swap would
// download both. The landscape file is also the OG/Twitter share image on 13
// pages, so it stays exactly as it is.
const ALT =
  "VANCOTT, every display is engineered to command attention, evoke emotion and transform physical spaces into unforgettable visual experiences.";

export default function GeoRender() {
  return (
    <section className="relative flex min-h-screen w-full items-center justify-center">
      {/* block w-full so the render stays edge-to-edge (a bare <picture> is
          inline and collapses to content width inside the flex). */}
      <picture className="block w-full">
        {/* phone: vertical composition */}
        <source media="(max-width: 767px)" type="image/avif" srcSet="/bg/geo-hero-portrait.avif" />
        <source media="(max-width: 767px)" type="image/webp" srcSet="/bg/geo-hero-portrait.webp" />
        <source media="(max-width: 767px)" srcSet="/bg/geo-hero-portrait.jpg" />
        {/* tablet and up: original landscape composition */}
        <source type="image/avif" srcSet="/bg/geo-hero.avif" />
        <source type="image/webp" srcSet="/bg/geo-hero.webp" />
        <img
          src="/bg/geo-hero.jpg"
          alt={ALT}
          width={3840}
          height={1994}
          loading="lazy"
          decoding="async"
          className="h-auto w-full"
        />
      </picture>
    </section>
  );
}
