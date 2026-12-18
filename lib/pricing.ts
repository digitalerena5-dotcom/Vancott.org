// PRICES — the one place VANCOTT's published prices live.
//
// Client-supplied, December 2026 (the "VANCOTT price sheet"). These are
// STARTING prices per square foot for the screen. The final figure follows a
// site survey: structure, power protection, processing and installation are
// quoted per site (see COST_FACTORS in lib/install.ts).
// [CONFIRM WITH CLIENT] whether installation is included in these rates.
//
// Used by: the price page (table + FAQ + structured data), the installation
// city pages ("from" line), the business schema in app/layout.tsx and llms.txt.
// Change a price here and every page follows (llms.txt is edited by hand).
// Flexible SMD and COB are priced on request: no rate is published for them.

export const PRICES_AS_OF = "December 2026";
export const PRICES_DATE = "2026-12-16";

export type PriceRow = {
  name: string;       // as shown in the table
  kind: "Outdoor SMD" | "Indoor SMD";
  pitch: string;      // P10, P2.5 ...
  pkrPerSqFt: number; // starting price, PKR per square foot
  use: string;        // what the pitch is for, one short line
};

export const PRICES: readonly PriceRow[] = [
  { name: "Outdoor SMD P10", kind: "Outdoor SMD", pitch: "P10", pkrPerSqFt: 17000, use: "Billboards and rooftops, read from 10 m and beyond" },
  { name: "Outdoor SMD P8",  kind: "Outdoor SMD", pitch: "P8",  pkrPerSqFt: 20000, use: "Large facades and roadside screens" },
  { name: "Outdoor SMD P5",  kind: "Outdoor SMD", pitch: "P5",  pkrPerSqFt: 25000, use: "Shopfronts and mall exteriors, read from about 5 m" },
  { name: "Outdoor SMD P4",  kind: "Outdoor SMD", pitch: "P4",  pkrPerSqFt: 30000, use: "Street-level screens seen up close" },
  { name: "Outdoor SMD P3",  kind: "Outdoor SMD", pitch: "P3",  pkrPerSqFt: 40000, use: "Premium outdoor, close viewing" },
  { name: "Indoor SMD P2.5", kind: "Indoor SMD",  pitch: "P2.5", pkrPerSqFt: 28000, use: "Halls, malls and retail interiors" },
  { name: "Indoor SMD P1.8", kind: "Indoor SMD",  pitch: "P1.8", pkrPerSqFt: 35000, use: "Conference rooms and lobbies" },
  { name: "Indoor SMD P1.5", kind: "Indoor SMD",  pitch: "P1.5", pkrPerSqFt: 50000, use: "Boardrooms and studios" },
  { name: "Indoor SMD P1.2", kind: "Indoor SMD",  pitch: "P1.2", pkrPerSqFt: 100000, use: "Control rooms and close-up detail" },
];

export const pkr = (n: number) => `PKR ${n.toLocaleString("en-US")}`;
export const lowest = (kind: PriceRow["kind"]) =>
  Math.min(...PRICES.filter((p) => p.kind === kind).map((p) => p.pkrPerSqFt));
export const FROM_OUTDOOR = lowest("Outdoor SMD"); // 17,000
export const FROM_INDOOR = lowest("Indoor SMD");   // 28,000

/** The direct answer, for the page top, FAQ, schema and llms.txt. */
export const PRICE_ANSWER =
  `SMD screen prices in Pakistan start from ${pkr(FROM_OUTDOOR)} per square foot for an outdoor P10 screen and ${pkr(FROM_INDOOR)} per square foot for an indoor P2.5 screen (VANCOTT, ${PRICES_AS_OF}). The finer the pixel pitch, the higher the price: indoor P1.2 starts from ${pkr(100000)} per square foot. The final figure follows a site survey.`;

/** schema.org Offer for one row: a starting price per square foot. */
export const offerFor = (p: PriceRow, url: string, sellerId: string) => ({
  "@type": "Offer",
  url,
  priceCurrency: "PKR",
  availability: "https://schema.org/InStock",
  seller: { "@id": sellerId },
  priceSpecification: {
    "@type": "UnitPriceSpecification",
    price: p.pkrPerSqFt,
    priceCurrency: "PKR",
    unitCode: "FTK",
    unitText: "square foot",
    referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: "FTK", unitText: "square foot" },
    validFrom: PRICES_DATE,
  },
});
