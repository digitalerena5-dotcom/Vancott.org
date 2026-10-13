// SECTORS — the "Structured Data Modules" horizontal, VANCOTT's version.
//
// Server component, zero client JS.
//
// WHY THIS TREATMENT FITS HERE. In the reference (a DeFi brand) the dot matrix
// is arbitrary decoration. Here it is literal: VANCOTT sells pixel grids, so a
// dot-matrix field is a picture of the product. That is the whole argument for
// borrowing this layout rather than it reading as a trend.
//
// The seven sectors are the real ones from spec §5 — unchanged. Nothing here
// claims a client, a project or a count.
//
// Icons are Lucide (CLAUDE.md: Lucide only), flat 2D outlines at a light
// stroke, held at low opacity so they read as translucent marks rather than
// UI chrome. Names flush LEFT, icons flush RIGHT, hairline rules between.
import {
  Landmark, Store, ShoppingBag, Ship, Fuel, RadioTower, Factory,
  type LucideIcon,
} from "lucide-react";
import { WA_PRIMARY } from "@/lib/contact";

const SECTORS: Array<{ name: string; Icon: LucideIcon }> = [
  { name: "Banking & Financial", Icon: Landmark },
  { name: "Retail", Icon: Store },
  { name: "Shopping Malls", Icon: ShoppingBag },
  { name: "Ports & Logistics", Icon: Ship },
  { name: "Oil & Gas", Icon: Fuel },
  { name: "Media & Broadcast", Icon: RadioTower },
  { name: "Manufacturing", Icon: Factory },
];

export default function Sectors() {
  return (
    <section id="sectors" className="sdm">
      <div className="sdm__grid">
        {/* the blue module */}
        <div className="sdm__card">
          <span className="sdm__mark" aria-hidden />

          {/* spaces around the breaks so the text reads as words, not
              "Every industrythat needseyes" */}
          <h2 className="sdm__h">
            Every industry{" "}
            <br />
            that needs{" "}
            <br />
            eyes
          </h2>

          <ul className="sdm__list">
            {SECTORS.map(({ name, Icon }) => (
              <li className="sdm__row" key={name}>
                <span className="sdm__name">{name}</span>
                <Icon className="sdm__icon" size={19} strokeWidth={1.4} aria-hidden />
              </li>
            ))}
          </ul>

          <p className="sdm__foot">
            Your sector not listed?{" "}
            <a href={WA_PRIMARY} target="_blank" rel="noopener noreferrer">
              Talk to us →
            </a>
          </p>
        </div>

        {/* the matrix — the product itself, used as the image */}
        <div className="sdm__dots" aria-hidden />
      </div>
    </section>
  );
}
