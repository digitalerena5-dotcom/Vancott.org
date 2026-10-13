// FEATURE SHEET, client render, full-bleed, fit by width (complete design,
// never cropped), nothing on top. Server component, zero JS.
// The top/bottom edges fade into the page (`edge-fade`) so the full-bleed
// render blends into the neighbouring sections rather than hard-cutting.
// <picture> rather than next/image: this render exists in a landscape version
// for desktop and a purpose-made PORTRAIT version for phones. <source media>
// means the browser downloads only the one it needs, which a CSS show/hide
// swap would not do (both files would transfer).
const ALT =
  "VANCOTT LED display feature sheet, 48mm ultra-thin cabinet, 6500 nits brightness, 16.7M colours, 7680Hz refresh rate, 100,000+ hour lifespan, IP65 outdoor rating, 160° viewing angle, NovaStar processing and front-access servicing";

export default function FeatureSheet() {
  return (
    // The client's render is the spec sheet at EVERY size. It was previously
    // md:flex only, with an HTML rebuild shown on phones; that rebuild is gone
    // and the portrait sources below cover mobile.
    <section className="relative flex min-h-[100svh] w-full items-center justify-center">
      {/* block w-full: a bare <picture> is display:inline and collapses to its
          content width inside the flex, leaving side margins. This makes the
          render edge-to-edge horizontally again. */}
      <picture className="block w-full">
        {/* phone: vertical render */}
        <source media="(max-width: 767px)" type="image/avif" srcSet="/bg/feature-sheet-portrait.avif" />
        <source media="(max-width: 767px)" type="image/webp" srcSet="/bg/feature-sheet-portrait.webp" />
        <source media="(max-width: 767px)" srcSet="/bg/feature-sheet-portrait.png" />
        {/* tablet and up: original landscape render */}
        <source type="image/avif" srcSet="/bg/feature-sheet-v2.avif" />
        <source type="image/webp" srcSet="/bg/feature-sheet-v2.webp" />
        <img
          src="/bg/feature-sheet-v2.png"
          alt={ALT}
          width={1536}
          height={1024}
          loading="lazy"
          decoding="async"
          className="edge-fade h-auto w-full"
        />
      </picture>
    </section>
  );
}
