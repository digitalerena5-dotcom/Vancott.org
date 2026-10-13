// INSTALLATION — the commercial side. This is where the revenue is.
//
// WHY THIS EXISTS: the site had a rental page and no installation equivalent,
// so installation intent had nowhere to land. Rental converted; installation
// produced nothing. You only convert the intent you build a page for.
//
// PRICING (client direction): cost FACTORS are published, rates are NOT. This
// is what lets the page compete for "SMD screen price Pakistan" — the highest
// commercial-intent term in the market — without publishing a number.
//
// CONTENT GUARDRAIL (CLAUDE.md): no invented projects, counts, testimonials or
// awards. VANCOTT specifies, supplies, installs and supports — never "we build"
// or "in-house" about the panels themselves.
import { cities, type City } from "@/lib/cities";

/* ---------- what actually drives the number on a quotation ---------- */
export const COST_FACTORS = [
  {
    k: "Pixel pitch",
    v: "The single largest driver. Halving the pitch roughly quadruples the number of LEDs in the same square foot, so two screens of identical size can differ several times over in cost. Specify pitch from viewing distance, not from a spec sheet.",
  },
  {
    k: "Screen area",
    v: "Mid-range installations are priced per square foot, so area moves the total more than any other single dimension. A wall two feet taller is not a small change, and it is worth sizing the screen to the viewing distance rather than to the wall.",
  },
  {
    k: "Indoor or outdoor",
    v: "Outdoor cabinets are sealed to IP65, run several times brighter and carry heavier power and heat handling. The same pitch costs more outdoors, and an indoor panel put outside fails quickly.",
  },
  {
    k: "Structure",
    v: "Wall-mounted, ground-supported, cantilevered off a facade or rigged from a roof. Steel, fabrication and access frequently cost more than people expect relative to the screen.",
  },
  {
    k: "Processing and control",
    v: "Sending and receiving cards, the processor tier, and whether the installation needs redundancy or a backup path for a screen that cannot go dark.",
  },
  {
    k: "Power and protection",
    v: "Distribution, surge protection and stabilisation. In Pakistani conditions this is what decides whether the screen survives its first year, and it is the first thing a cheap quotation removes.",
  },
  {
    k: "Site access",
    v: "Height, crane or hoist requirements, road or lane closure, and whether the work has to happen at night. Access can change the schedule and the cost of the same screen.",
  },
  {
    k: "Service and warranty",
    v: "Spare module holding, response time and who actually attends when a module fails. A warranty is only worth the engineer behind it.",
  },
];

/* ---------- how a quotation is structured ----------
   Two models, stated plainly. This answers "how is it priced" — the question
   behind most price searches — without publishing a rate, which is the client
   direction. Note: square FEET, not metres. That is both the actual pricing
   unit and the unit Pakistani buyers search in. */
export const PRICING_MODEL = [
  {
    k: "Mid-range installations",
    v: "Quoted per square foot of screen, with structure, power protection and commissioning itemised separately so you can see what is screen and what is everything else. It makes two quotations genuinely comparable.",
  },
  {
    k: "High-end installations",
    v: "Quoted as a single price for the whole solution rather than a rate per foot. At this level the screen is the smaller part of the engineering, structure, redundancy, processing and integration are specified as one system, and pricing them per foot would misrepresent the job.",
  },
  {
    k: "What is always separate",
    v: "Travel, access and any civil or steel work are priced up front rather than appearing later. A quotation that hides them is not cheaper, it is just later.",
  },
];

/* ---------- how an installation actually runs ---------- */
export const INSTALL_PROCESS = [
  { k: "Site survey", v: "We measure the wall, the viewing distances and the ambient light, and check what the structure can carry." },
  { k: "Specification", v: "Pitch, brightness, cabinet type and structure are chosen from the survey, then written down so the quotation is comparable." },
  { k: "Supply", v: "Cabinets, processing, power and structure sourced through authorised channels rather than the grey market." },
  { k: "Installation", v: "Fabrication, mounting, cabling, commissioning and calibration, handed over working rather than working-ish." },
  { k: "Handover", v: "Content workflow, control access and training for whoever runs the screen day to day." },
  { k: "Support", v: "Warranty, spares and a number that a person answers." },
];

/* ---------- product families ---------- */
export const INSTALL_PRODUCTS = [
  { title: "Outdoor SMD", body: "Facade and roadside screens, IP65 sealed, specified for daylight readability and Pakistani weather.", span: "wide" as const },
  { title: "Indoor SMD", body: "Lobby, retail and auditorium walls where pitch is chosen from how close people actually stand." },
  { title: "COB fine-pitch", body: "Boardrooms, studios and control rooms where the surface has to survive contact and hold up close." },
  { title: "Video walls", body: "Multi-cabinet arrays with seamless joints and a processing path built for live sources." },
  { title: "Flexible LED", body: "Curved facades, columns and creative architectural forms." },
  { title: "Digital signage", body: "Networked screens across multiple sites, scheduled and managed centrally." },
];

export type InstallCity = { city: City; demand: string };

const DEMAND: Record<string, string> = {
  lahore: "Facade screens on commercial buildings, retail and showroom walls, and broadcast-grade indoor installations. Our base market, which means the shortest route to a survey and to a service call.",
  karachi: "The largest-format outdoor work, where coastal humidity and salt air make sealed cabinets, protected power and honest structural engineering a requirement rather than an upsell.",
  islamabad: "Corporate, diplomatic and institutional installations. Reception walls, conference and briefing rooms, where fine pitch and clean cable management matter more than raw brightness.",
  rawalpindi: "Commercial frontage and institutional work, frequently surveyed on the same run as Islamabad.",
  faisalabad: "Industrial and commercial frontage, showroom walls and factory-scale installations with long viewing distances.",
  multan: "Commercial facades and retail installations specified for high ambient heat and strong daylight.",
  gujranwala: "Retail and commercial frontage, generally outdoor and structure-led.",
  sheikhupura: "Commercial and industrial frontage, surveyed and serviced from Lahore.",
  sialkot: "Export-industry corporate installations and commercial frontage.",
  hyderabad: "Commercial frontage where heat and dust drive the sealing and cooling specification.",
  peshawar: "Institutional and commercial installations where outdoor brightness leads the specification.",
  bahawalpur: "Commercial frontage and institutional work across the southern Punjab belt.",
  sargodha: "Commercial frontage and institutional installations on regional service runs.",
  quetta: "Institutional and commercial work, where transport and structural planning lead the schedule.",
};

export const installCities: InstallCity[] = cities.map((city) => ({
  city,
  demand: DEMAND[city.slug] ?? "Commercial frontage and indoor installations, specified from the site rather than from a catalogue.",
}));

export const getInstallCity = (slug: string) => installCities.find((i) => i.city.slug === slug);

export const installIntent = (name: string) => [
  `SMD screen installation ${name}`,
  `SMD screen price in ${name}`,
  `LED screen installation ${name}`,
  `LED display supplier ${name}`,
  `video wall installation ${name}`,
  `outdoor LED screen ${name}`,
  `digital billboard ${name}`,
];
