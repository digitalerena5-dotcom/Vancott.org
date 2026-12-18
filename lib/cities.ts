// CITY LANDING PAGES, programmatic SEO data, tiered.
//
// TIERING (client direction): tier 1, 2 are the priority markets and lead every
// city listing on the site. Tier 3 are genuine service areas that still get
// their own landing page, more indexed pages means more long-tail coverage
// ("SMD screen Sialkot" is low volume but also near-zero competition), they
// are simply presented second rather than in the primary row.
//
// CONTENT GUARDRAIL (CLAUDE.md): projects are NOT authored here. Each page
// pulls its real installs from `projects.ts` by city name, so a city with no
// evidenced install shows none rather than an invented one. `blurb` describes
// what the environment demands; it never claims a project count, a years-in-
// city figure, or a client we cannot evidence.
import { projects, type Project } from "@/lib/projects";

export type City = {
  slug: string;
  name: string;
  /** 1 = priority market, 3 = secondary service area */
  tier: 1 | 3;
  /** Real, well-known localities used naturally in copy. */
  areas: string[];
  /** One-line positioning. No invented stats. */
  blurb: string;
  /** Search-intent phrases this page should answer. */
  intent: string[];
};

export const cities: City[] = [
  // ---------------------------- TIER 1, 2 ----------------------------
  {
    slug: "lahore",
    name: "Lahore",
    tier: 1,
    areas: ["Gulberg", "DHA", "Model Town", "Johar Town", "MM Alam Road"],
    blurb:
      "Lahore is our base market. Outdoor facade screens, indoor video walls and broadcast-grade studio displays, and the shortest route to a survey or a service call.",
    intent: ["LED screen Lahore", "SMD screen price in Lahore", "digital signage Lahore", "video wall Lahore", "outdoor LED display Lahore"],
  },
  {
    slug: "karachi",
    name: "Karachi",
    tier: 1,
    areas: ["Clifton", "DHA", "I.I. Chundrigar Road", "Shahrah-e-Faisal", "Gulshan"],
    blurb:
      "Karachi is where our largest-format outdoor work sits, including a 60 × 22 ft mall screen. Coastal humidity and salt air make IP-rated cabinets and sealed power a requirement here, not an upsell.",
    intent: ["LED screen Karachi", "SMD screen Karachi price", "outdoor LED display Karachi", "video wall Karachi", "digital billboard Karachi"],
  },
  {
    slug: "islamabad",
    name: "Islamabad",
    tier: 1,
    areas: ["Blue Area", "F-6", "F-7", "G-11", "DHA Islamabad"],
    blurb:
      "Islamabad work skews corporate, diplomatic and institutional, reception walls, conference and briefing rooms, and controlled indoor environments where fine pixel pitch matters more than raw brightness.",
    intent: ["LED screen Islamabad", "digital signage Islamabad", "video wall Islamabad", "indoor LED display Islamabad", "SMD screen rent Islamabad"],
  },
  {
    slug: "faisalabad",
    name: "Faisalabad",
    tier: 1,
    areas: ["D Ground", "Madina Town", "Civil Lines", "Jaranwala Road", "Susan Road"],
    blurb:
      "Faisalabad's textile and manufacturing base drives showroom, factory-reception and trade-display work, screens that have to look right to visiting buyers and survive an industrial environment.",
    intent: ["LED screen Faisalabad", "SMD screen Faisalabad", "digital signage Faisalabad", "video wall Faisalabad"],
  },
  {
    slug: "multan",
    name: "Multan",
    tier: 1,
    areas: ["Cantt", "Bosan Road", "Gulgasht Colony", "MDA Chowk", "Shah Rukn-e-Alam"],
    blurb:
      "Multan runs hot for much of the year, which makes heat management and surge protection the deciding factors on an outdoor install rather than an optional extra.",
    intent: ["LED screen Multan", "SMD screen Multan", "outdoor LED display Multan", "digital signage Multan"],
  },
  {
    slug: "gujranwala",
    name: "Gujranwala",
    tier: 1,
    areas: ["GT Road", "Model Town", "Satellite Town", "Wapda Town", "Cantt"],
    blurb:
      "Gujranwala work is largely commercial and roadside. GT Road frontage, showrooms and marriage halls, where the screen is read from moving traffic or a full hall.",
    intent: ["LED screen Gujranwala", "SMD screen Gujranwala", "outdoor LED display Gujranwala", "digital signage Gujranwala"],
  },
  {
    slug: "sheikhupura",
    name: "Sheikhupura",
    tier: 1,
    areas: ["GT Road", "Civil Lines", "Sharaqpur Road", "Faisalabad Road"],
    blurb:
      "Sheikhupura sits on the industrial corridor between Lahore and Faisalabad. Most work here is plant signage, showroom displays and roadside outdoor.",
    intent: ["LED screen Sheikhupura", "SMD screen Sheikhupura", "digital signage Sheikhupura"],
  },

  // ---------------------------- TIER 3 ----------------------------
  // Genuine service areas. Still get their own page (cheap long-tail SEO),
  // presented after the priority markets rather than alongside them.
  {
    slug: "rawalpindi",
    name: "Rawalpindi",
    tier: 3,
    areas: ["Saddar", "Bahria Town", "Chaklala", "Murree Road"],
    blurb:
      "Rawalpindi work runs alongside Islamabad, commercial frontage, halls and institutional displays, often on the same visit.",
    intent: ["LED screen Rawalpindi", "SMD screen Rawalpindi", "digital signage Rawalpindi"],
  },
  {
    slug: "sialkot",
    name: "Sialkot",
    tier: 3,
    areas: ["Kashmir Road", "Paris Road", "Cantt", "Daska Road"],
    blurb:
      "Sialkot's export base means showroom, factory-reception and event work, displays that have to look right to visiting international buyers.",
    intent: ["LED screen Sialkot", "SMD screen Sialkot", "digital signage Sialkot", "video wall Sialkot"],
  },
  {
    slug: "hyderabad",
    name: "Hyderabad",
    tier: 3,
    areas: ["Latifabad", "Qasimabad", "Auto Bhan Road"],
    blurb:
      "Hyderabad installations are typically retail and roadside outdoor. High ambient sunlight pushes these toward high-brightness cabinets with proper heat management.",
    intent: ["LED screen Hyderabad", "SMD screen Hyderabad", "outdoor LED display Hyderabad"],
  },
  {
    slug: "peshawar",
    name: "Peshawar",
    tier: 3,
    areas: ["University Road", "Hayatabad", "Saddar", "Ring Road"],
    blurb:
      "Peshawar work is commercial and institutional, showrooms, halls and roadside outdoor, with the same structure and power discipline we apply everywhere.",
    intent: ["LED screen Peshawar", "SMD screen Peshawar", "digital signage Peshawar"],
  },
  {
    slug: "bahawalpur",
    name: "Bahawalpur",
    tier: 3,
    areas: ["Model Town", "Satellite Town", "Ahmadpur Road"],
    blurb:
      "Bahawalpur runs hot and dusty. Sealed cabinets and filtered airflow matter more here than in the northern cities.",
    intent: ["LED screen Bahawalpur", "SMD screen Bahawalpur", "digital signage Bahawalpur"],
  },
  {
    slug: "sargodha",
    name: "Sargodha",
    tier: 3,
    areas: ["Civil Lines", "Satellite Town", "University Road"],
    blurb:
      "Sargodha work is mostly commercial frontage and event screens, served from Lahore and Faisalabad.",
    intent: ["LED screen Sargodha", "SMD screen Sargodha", "digital signage Sargodha"],
  },
  {
    slug: "quetta",
    name: "Quetta",
    tier: 3,
    areas: ["Jinnah Road", "Cantt", "Airport Road"],
    blurb:
      "Quetta's temperature swing is the design constraint, cabinets and power have to tolerate a wide range rather than one peak.",
    intent: ["LED screen Quetta", "SMD screen Quetta", "digital signage Quetta"],
  },
];

// CONTENT GUARDRAIL. READ BEFORE USING ANY LIST BELOW.
//
// COVERAGE ("we work in X") and DELIVERY ("we have installed in X") are
// different claims and must never share a list. Coverage may use `cities` or
// the tier lists: offering a service nationwide is true. A delivery claim may
// ONLY use `evidencedCityNames`, mapping over `cities` in a sentence like
// "delivered installations in .." invents completed work in every city we
// merely serve, which is precisely the kind of unevidenced claim CLAUDE.md
// forbids. That bug shipped once; this list exists so it cannot recur.
/** Cities with real, referenceable installs (spec §5). Delivery claims only. */
export const evidencedCityNames = [
  "Lahore",
  "Karachi",
  "Islamabad",
  "Hyderabad",
  "Sialkot",
] as const;

// INDEXING of the /smd-screen-installation/<city>/ pages. Separate from the
// evidence list on purpose: indexing a page is a search decision, a delivery
// claim is a content decision, and the two must not move together.
// Gujranwala and Faisalabad added by the client (Oct 2026). The other
// installation cities are still noindex and out of the sitemap.
export const indexedCityNames = [
  ...evidencedCityNames,
  "Gujranwala",
  "Faisalabad",
] as const;
export const isIndexedCity = (name: string) =>
  (indexedCityNames as readonly string[]).includes(name);
export const cityRobots = (name: string) =>
  isIndexedCity(name) ? undefined : { index: false, follow: true };

/** "A, B and C", for prose, where a bare comma-join reads like a data dump. */
export const listSentence = (items: readonly string[]) =>
  items.length < 2
    ? (items[0] ?? "")
    : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;

/** Priority markets, lead every city listing on the site. */
export const tier1Cities = cities.filter((c) => c.tier === 1);
/** Secondary service areas, indexed, shown after the priority markets. */
export const tier3Cities = cities.filter((c) => c.tier === 3);

export const getCity = (slug: string) => cities.find((c) => c.slug === slug);

/** Real, evidenced installs in this city. May legitimately be empty. */
export const projectsIn = (cityName: string): Project[] =>
  projects.filter((p) => p.city === cityName);
