// DIGITAL STANDEE RENTAL — one place for the facts and the copy.
//
// CLIENT-SUPPLIED FACTS (the only ones stated anywhere on the site):
//   • rented in LAHORE
//   • INDOOR unit
//   • GOB, pixel pitch P1.8
//   • display size 6 ft x 2 ft (tall, portrait)
//   • hired PER DAY at PKR 15,000 per day
//
// The price IS published here, on the client's instruction. This is the one
// exception to the site's "cost factors, never prices" rule, which still
// applies to installation: a standee is a single fixed unit at a fixed day
// rate, an installation is not. Change RATE_PKR and every mention follows.
//
// NOT stated, because not supplied: brightness, how many units exist, and
// what the hire includes (delivery, setup, collection).
// [CONFIRM WITH CLIENT] before adding any of them.
//
// "Uses" describe where a freestanding indoor screen is useful. They are not
// claims about jobs done.
const RATE_PKR = 15000;

export const STANDEE = {
  slug: "digital-standee-rental-lahore",
  city: "Lahore",
  pitch: "P1.8",
  tech: "GOB",
  ratePkr: RATE_PKR,
  /** "PKR 15,000" */
  rateLabel: `PKR ${RATE_PKR.toLocaleString("en-US")}`,
  size: "6 ft × 2 ft",
  facts: ["6 ft × 2 ft display", "GOB P1.8", "Indoor", "Lahore"],
};

export const STANDEE_USES: Array<{ k: string; v: string }> = [
  { k: "Events and product launches", v: "A freestanding screen at the entrance or beside the stage, carrying the welcome, the schedule or the brand film." },
  { k: "Weddings and receptions", v: "A portrait screen for the couple's welcome, the seating plan or a photo reel, where a printed banner would have stood." },
  { k: "Exhibitions and trade stands", v: "Moving content at the front of a stand, changed between days without reprinting anything." },
  { k: "Retail and showrooms", v: "A short-term promotion screen for a sale, a new arrival or a seasonal campaign." },
  { k: "Corporate events and conferences", v: "Visitor welcome, agenda, speaker line-up and wayfinding for a conference or an open day." },
  { k: "Mall activations and kiosks", v: "A screen beside a pop-up or a sampling counter, drawing the eye across a concourse." },
  { k: "Hotels and banquet halls", v: "Event listings and directions at the lobby or the hall door, updated per function." },
  { k: "Restaurants and cafes", v: "A menu or an offer shown at the door for a launch week or a festival period." },
  { k: "Campuses and open days", v: "Programme, schedule and directions for admissions days, convocations and student events." },
  { k: "Sponsor and brand presence", v: "A sponsor's reel or logo loop at a ceremony, a tournament or a press event." },
];

export const STANDEE_FAQ: Array<{ q: string; a: string }> = [
  {
    q: "How much does it cost to rent a digital standee in Lahore?",
    a: `${`PKR ${RATE_PKR.toLocaleString("en-US")}`} per day, per standee. The hire is charged by the day, so the total is the day rate multiplied by the number of days and the number of units you need.`,
  },
  {
    q: "How big is the digital standee?",
    a: "The display is 6 feet tall and 2 feet wide, in portrait format: roughly the footprint of a roll-up banner, at full standing height.",
  },
  {
    q: "What is a digital standee?",
    a: "A freestanding LED screen in portrait format that plays video and images instead of holding a printed sheet. It stands on its own base, so it needs floor space and a power socket rather than a wall or a structure.",
  },
  {
    q: "What does GOB P1.8 mean?",
    a: "P1.8 is the pixel pitch: the lamps are 1.8 millimetres apart, which is fine enough for text and faces to stay clean when someone is standing right in front of it. GOB stands for glue on board: the lamps are sealed under a clear protective layer, so the surface stands up to knocks, dust and fingers. That matters on a screen people walk past at arm's length.",
  },
  {
    q: "Can the digital standee be used outdoors?",
    a: "No. It is an indoor unit and is not built for weather or direct sun. For an outdoor event, ask about our outdoor rental screens instead.",
  },
  {
    q: "Where do you rent digital standees?",
    a: "Digital standee rental is offered in Lahore.",
  },
  {
    q: "Is the hire charged per day?",
    a: `Yes. The standee is rented on a per-day basis at ${`PKR ${RATE_PKR.toLocaleString("en-US")}`} per day.`,
  },
];
