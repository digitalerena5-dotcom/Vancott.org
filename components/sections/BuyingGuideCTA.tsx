// BUYING-GUIDE CTA — a big slim horizontal bar linking to /buying-guide.
//
// Client-requested treatment: full white box, blue gradient CELIAS-LIGHT label,
// animated silver shimmer edge. Gradient text is normally avoided (legibility),
// but it is an explicit client direction here and the blues are dark enough on
// white to stay well above AA. All the styling lives in .guide-cta* in
// globals.css so this stays a zero-JS server component.
import Link from "next/link";

export default function BuyingGuideCTA() {
  return (
    <section data-fx className="relative px-6 py-[11vh] md:px-12 lg:px-20">
      <div className="mx-auto w-full max-w-[1600px]">
        <Link
          href="/buying-guide/"
          className="guide-cta group block"
          aria-label="Read the SMD buying guide"
        >
          <span className="guide-cta__inner">
            <span className="guide-cta__lead">
              <span className="guide-cta__eyebrow">FREE · HOW TO JUDGE A SUPPLIER</span>
              <span className="guide-cta__label">The SMD Buying Guide</span>
            </span>
            <span className="guide-cta__go">
              <span className="guide-cta__go-text">READ IT</span>
              <span aria-hidden className="guide-cta__arrow">&rarr;</span>
            </span>
          </span>
        </Link>
      </div>
    </section>
  );
}
