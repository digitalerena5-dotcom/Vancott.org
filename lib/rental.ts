// RENTAL, per-city layer.
//
// WHY THIS EXISTS: rental converts (first real inbound came from secondary
// cities) but lived on a single national page. Rental intent is city-shaped
// — "LED screen on rent Lahore", "SMD screen rent Multan" — and those terms
// are near-uncontested. One page per city captures a family of searches the
// national page cannot rank sharply for.
//
// CONTENT GUARDRAIL (CLAUDE.md): nothing here claims a project, a client, a
// count or an event we cannot evidence. `demand` describes what a market
// typically needs, never what we have supposedly done there. Localities come
// from cities.ts, which are real, already-vetted place names.
import { cities, type City } from "@/lib/cities";

export type RentalCity = {
  city: City;
  /** What rental demand in this market is typically made of. No claims. */
  demand: string;
  /** Event types that dominate here — used for the bento. */
  occasions: string[];
};

/** Occasion sets. Generic by market character, never an evidenced claim. */
const METRO = ["Concerts", "Corporate events", "Weddings", "Product launches", "Sports screenings", "Exhibitions"];
const REGIONAL = ["Weddings", "Political jalsas", "Religious gatherings", "Sports screenings", "Corporate events", "Trade fairs"];

const DEMAND: Record<string, string> = {
  lahore: "Concert production, corporate conferences and large wedding venues, often with same-week turnarounds and rigging into existing stage structures.",
  karachi: "Large-format outdoor events and corporate work, where coastal humidity makes sealed cabinets and protected power a requirement rather than an upsell.",
  islamabad: "Corporate, diplomatic and institutional events, conference halls and briefing rooms where fine pitch and clean cabling matter more than raw size.",
  rawalpindi: "Wedding venues and public gatherings, frequently paired with Islamabad bookings on the same delivery run.",
  faisalabad: "Industrial and trade events, textile expos and large wedding halls with long viewing distances.",
  multan: "Wedding seasons and public gatherings, with outdoor screens specified for daylight readability.",
  gujranwala: "Wedding halls and community events, typically ground-stacked outdoor screens rather than rigged.",
  sheikhupura: "Community and wedding events, usually a single outdoor wall with delivery from Lahore.",
  sialkot: "Corporate and sporting events alongside export-industry functions.",
  hyderabad: "Public gatherings and wedding venues, with heat and dust driving the sealing specification.",
  peshawar: "Public events and institutional functions, with outdoor brightness the deciding spec.",
  bahawalpur: "Wedding seasons and regional gatherings, generally outdoor and ground-supported.",
  sargodha: "Wedding venues and community events, delivered on regional runs.",
  quetta: "Institutional and public events, where transport and structure planning lead the schedule.",
};

// RENTAL COVERAGE (client direction): rentals are offered in these markets
// ONLY. Islamabad and Rawalpindi are served as one market and get one page.
// Every rental list on the site (pages, sitemap, homepage band, hub, forms)
// is generated from this, so adding or removing a market is a one-line change.
const byslug = (s: string) => {
  const c = cities.find((x) => x.slug === s);
  if (!c) throw new Error(`rental: unknown city ${s}`);
  return c;
};
const isb = byslug("islamabad");
const rwp = byslug("rawalpindi");
const TWIN: City = {
  slug: "islamabad-rawalpindi",
  name: "Islamabad & Rawalpindi",
  tier: 1,
  areas: [...isb.areas, ...rwp.areas],
  blurb: "Islamabad and Rawalpindi run as one market, one crew and one delivery run covering both cities.",
  intent: [...isb.intent, ...rwp.intent],
};

const RENTAL_MARKETS: Array<{ city: City; demand: string }> = [
  { city: byslug("lahore"), demand: DEMAND.lahore },
  {
    city: TWIN,
    demand:
      "Corporate, diplomatic and institutional events in Islamabad, wedding venues and public gatherings in Rawalpindi, served on the same delivery run.",
  },
  { city: byslug("multan"), demand: DEMAND.multan },
  { city: byslug("faisalabad"), demand: DEMAND.faisalabad },
];

export const rentalCities: RentalCity[] = RENTAL_MARKETS.map(({ city, demand }) => ({
  city,
  demand,
  occasions: city.slug === "multan" || city.slug === "faisalabad" ? REGIONAL : METRO,
}));

/** The rental page covering a given city, if rentals are offered there.
 *  Islamabad and Rawalpindi both resolve to the shared twin-city page. */
export const rentalFor = (citySlug: string) =>
  rentalCities.find(
    (r) => r.city.slug === citySlug || (r.city.slug === TWIN.slug && (citySlug === "islamabad" || citySlug === "rawalpindi"))
  );

/** Names for forms and copy, in display order. */
export const rentalCityNames = rentalCities.map((r) => r.city.name);

export const getRentalCity = (slug: string) => rentalCities.find((r) => r.city.slug === slug);

/** Search-intent phrases per city. These are the terms the page must answer. */
export const rentalIntent = (name: string) => [
  `LED screen rental ${name}`,
  `SMD screen on rent ${name}`,
  `LED screen on rent in ${name}`,
  `SMD screen rent ${name} price`,
  `LED wall rental ${name}`,
  `wedding LED screen ${name}`,
  `event screen rental ${name}`,
];

/** What every rental includes. Operational facts, not performance claims. */
export const INCLUDED = [
  { k: "Delivery", v: "Screen, structure and cabling delivered to the venue" },
  { k: "Rigging", v: "Ground-stacked or hung, built to the venue's structure" },
  { k: "Operator", v: "An engineer on site for the duration of the event" },
  { k: "Standby", v: "Spare modules and power on the truck, not in another city" },
  { k: "Content", v: "We take your feed, playlist or live camera input" },
  { k: "Strike", v: "De-rig and removal after the event" },
];
