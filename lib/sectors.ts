// SECTOR LANDING PAGES, /led-displays/<sector>
//
// Application-intent counterpart to the city pages. CONTENT GUARDRAIL: the
// copy here describes what a given environment *requires* (viewing distance,
// ambient light, duty cycle), engineering reasoning that is true regardless of
// client. It never claims a client, an install count, or a case study we
// cannot evidence. Where a real install exists it is pulled from projects.ts.
export type Sector = {
  slug: string;
  name: string;
  /** H1-friendly noun phrase. */
  headline: string;
  /** What this environment demands, technically. */
  brief: string;
  /** Typical spec guidance, framed as typical, never as a promise. */
  typical: { pitch: string; brightness: string; note: string };
  /** Concrete places within this sector a screen usually goes. */
  placements: string[];
  intent: string[];
};

export const sectors: Sector[] = [
  {
    slug: "retail",
    name: "Retail",
    headline: "LED displays for retail.",
    brief:
      "Retail screens compete with shopfront glass and daylight. The failure mode is a screen that looks brilliant at night and washes out at 2pm, so brightness and the ability to dim on a schedule matter more than raw pixel count.",
    typical: { pitch: "P2.5-P4 indoor · P6-P10 storefront", brightness: "800-1,200 nits indoor · 5,000+ outdoor", note: "Auto-brightness is worth specifying: it stops the screen glaring at night and dying at midday." },
    placements: ["Storefront window", "Above-till feature wall", "Mall atrium", "Queue-line displays"],
    intent: ["retail LED display", "shop LED screen Pakistan", "storefront digital signage", "mall LED screen"],
  },
  {
    slug: "corporate",
    name: "Corporate",
    headline: "LED walls for corporate spaces.",
    brief:
      "Reception and boardroom walls are viewed from two or three metres, so the pixel grid must be invisible at close range. This is where fine-pitch and COB packaging earn their cost, a coarse screen that looks fine outdoors reads as a dot matrix in a lobby.",
    typical: { pitch: "P1.2-P2.5", brightness: "600-800 nits", note: "Lower brightness is correct indoors, an over-bright wall is fatiguing in a meeting room." },
    placements: ["Reception feature wall", "Boardroom / briefing room", "Auditorium backdrop", "Lift lobby"],
    intent: ["corporate LED wall", "reception LED display", "boardroom video wall", "office digital signage Pakistan"],
  },
  {
    slug: "hospitality",
    name: "Hospitality",
    headline: "LED displays for hotels and restaurants.",
    brief:
      "Hospitality screens run long hours in warm, humid, often greasy air. Duty cycle and serviceability matter as much as image quality, a screen behind a counter needs front-access modules, because nobody is dismantling a feature wall to swap one panel.",
    typical: { pitch: "P1.5-P3 indoor · P4-P8 facade", brightness: "600-1,000 nits indoor", note: "Specify front-serviceable cabinets wherever the back of the wall is inaccessible." },
    placements: ["Menu boards", "Lobby feature wall", "Banquet / event backdrop", "Building facade"],
    intent: ["restaurant LED screen", "hotel LED display", "digital menu board Pakistan", "banquet LED wall"],
  },
  {
    slug: "healthcare",
    name: "Healthcare",
    headline: "LED displays for hospitals and clinics.",
    brief:
      "Hospital displays are read by people who are anxious, tired, or unwell, legibility beats spectacle. Wayfinding and queue displays need high contrast, generous type and no aggressive motion, and they typically run continuously.",
    typical: { pitch: "P1.8-P3", brightness: "500-800 nits", note: "Keep brightness modest and motion calm; these screens are on 24/7 in occupied space." },
    placements: ["Reception and wayfinding", "Queue / token displays", "Waiting-area information", "Auditorium"],
    intent: ["hospital LED display", "clinic digital signage", "queue display system Pakistan", "wayfinding LED screen"],
  },
  {
    slug: "education",
    name: "Education",
    headline: "LED displays for schools and universities.",
    brief:
      "Lecture halls and school foyers need a screen readable from the back row without the front row squinting. Ambient light from windows is usually the limiting factor, not the projector-versus-LED debate. LED wins because it does not wash out.",
    typical: { pitch: "P1.8-P3 hall · P4-P6 outdoor", brightness: "700-1,000 nits indoor", note: "Sizing follows the back row: readable text height is roughly 1/200th of the furthest viewing distance." },
    placements: ["Lecture theatre", "Assembly hall", "Campus entrance", "Sports ground"],
    intent: ["school LED screen", "university LED display", "lecture hall video wall", "campus digital signage"],
  },
  {
    slug: "outdoor-advertising",
    name: "Outdoor Advertising",
    headline: "Digital billboards and DOOH.",
    brief:
      "This is where VANCOTT started, outdoor advertising since 2001. A digital billboard is a structural and electrical job as much as a display one: wind loading, IP-rated cabinets, sealed power and lightning protection are what determine whether it survives a Pakistani summer and monsoon.",
    typical: { pitch: "P6-P10", brightness: "5,000-8,000 nits · IP65", note: "Viewing distance is long, so coarse pitch is correct and cheaper, spend the budget on brightness and weatherproofing." },
    placements: ["Roadside billboard", "Building facade", "Mall exterior", "Roundabout / gantry"],
    intent: ["digital billboard Pakistan", "DOOH advertising Pakistan", "outdoor LED screen", "LED billboard price"],
  },
];

export const getSector = (slug: string) => sectors.find((s) => s.slug === slug);
