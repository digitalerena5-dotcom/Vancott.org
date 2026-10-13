// FAQ DATA, single source of truth.
//
// Both the /faq page and the homepage FAQ section read from here, so the two
// can never drift apart. (Earlier in this project a keyword array was defined
// and never rendered; keeping one source avoids that class of dead data.)
//
// `home: true` marks the questions that also appear in the homepage section, 
// the ones that answer a buying objection rather than a definition.
import { tier1Cities } from "@/lib/cities";
import { PHONES_SENTENCE } from "@/lib/contact";

export type QA = { q: string; a: string; home?: boolean };

// ---- THE TECHNOLOGY (international / informational intent) ----
export const GENERAL_FAQ: QA[] = [
  {
    q: "What does SMD stand for?",
    a: "SMD stands for Surface-Mounted Device. It describes how the LED is packaged: the red, green and blue chips are mounted together in a single tiny package that is soldered flat onto the board, rather than each colour being a separate lamp. It is the standard construction for modern LED screens, which is why in Pakistan people say \"SMD screen\" when they mean an LED display.",
    home: true,
  },
  {
    q: "What is the difference between an SMD screen and an LED screen?",
    a: "There is no difference, they are the same thing. \"LED screen\" describes the technology and \"SMD\" describes how the LEDs are packaged. In Pakistan the term SMD became the common name for the product; internationally the same product is usually called an LED display or LED video wall.",
  },
  {
    q: "What is pixel pitch, and why does it matter more than resolution?",
    a: "Pixel pitch is the distance between the centre of one LED and the next, in millimetres. P2.5 means 2.5 mm apart. It matters more than total resolution because it sets the minimum distance from which the image looks solid rather than dotted. As a rule of thumb, the pitch number in metres is the closest comfortable viewing distance. A P10 screen looks perfect from 15 metres and like a grid of dots from two.",
    home: true,
  },
  {
    q: "What is the difference between SMD and COB?",
    a: "COB stands for Chip-on-Board. Instead of packaging each LED separately and mounting it, the chips are bonded directly to the board and sealed under a protective resin layer. That gives a flatter, more durable surface with better contrast and no individual lamps to knock off, which is why COB dominates the very fine pitches (P0.9-P1.5) and anywhere people touch the screen. SMD remains the right choice for most indoor and all outdoor work on cost grounds.",
  },
  {
    q: "What are nits, and how many do I need?",
    a: "A nit (cd/m²) measures brightness. Indoor screens generally sit between 600 and 1,000 nits; screens facing direct sunlight need 5,000, 6,500. Brightness should match ambient light rather than be maximised, an indoor wall run at outdoor brightness is uncomfortable to sit near, ages faster and wastes power.",
  },
  {
    q: "How long does an LED screen last?",
    a: "LED lamps are typically rated at around 100,000 hours to half brightness, roughly 11 years running continuously. In practice, lifespan is decided by heat, power quality and sealing rather than by the LEDs, which is why cabinet construction and surge protection matter more than the headline lamp rating.",
    home: true,
  },
  {
    q: "Is an LED video wall better than an LCD video wall?",
    a: "For anything large, yes. LCD video walls are built from separate panels, so there is always a visible bezel line between them no matter how thin. An LED wall is one continuous surface with no seams, scales to any size or shape, and goes far brighter. LCD is only preferable at small sizes and short viewing distances where cost dominates.",
  },
  {
    q: "Can LED screens be curved or made in custom shapes?",
    a: "Yes. Flexible modules and curved cabinets allow concave, convex and cylindrical builds, and screens can be made in non-rectangular shapes for architectural work. Curvature has to be designed at cabinet stage, not improvised on site.",
  },
  {
    // Migrated from the site-wide FAQPage schema in app/layout.tsx, which
    // repeated the same five questions on all 27 URLs. Google discounts (and
    // can penalise) identical FAQ markup duplicated across a site, so the
    // questions were moved here, one FAQPage, on one URL, with real page copy
    // behind it instead of schema pointing at nothing.
    q: "What is the difference between indoor and outdoor SMD screens?",
    a: "Brightness, sealing and pitch. Outdoor screens run 5,000-6,500 nits to stay readable against sunlight, are sealed to IP65 against rain and dust, and use a coarser pitch (typically P4-P10) because they are viewed from further away. Indoor screens are dimmer by design, need no weather sealing, and use a finer pitch (P1.5-P3, or COB down to P0.9) for close viewing. An indoor panel put outside fails quickly; an outdoor panel put inside is uncomfortably bright and needlessly expensive.",
  },
  {
    q: "What is refresh rate and does it matter?",
    a: "It matters if a camera will ever point at the screen. A low refresh rate produces visible scan lines and flicker on video, even though it looks fine to the eye. Anything being filmed, a studio, a stage, a press event, should be specified at 3,840 Hz or higher.",
  },
];

// ---- PAKISTAN-SPECIFIC (local intent) ----
export const PAKISTAN_FAQ: QA[] = [
  {
    q: "How much does an SMD screen cost in Pakistan?",
    a: "There is no single rate, because cost is driven by pixel pitch, total area, indoor versus outdoor construction and the structure needed to mount it. A finer pitch multiplies the number of LEDs per square metre, so two screens of the same size can differ several times over in price. We quote against your actual site, send the wall size and viewing distance on " + PHONES_SENTENCE + ".",
    home: true,
  },
  {
    q: "Will load shedding or unstable voltage damage the screen?",
    a: "Unstable supply is the most common cause of LED screen failure in Pakistan, more than heat, and far more than the panels themselves. Surges kill power supplies and receiving cards. Proper earthing and surge protection cost very little next to the screen and prevent the most expensive class of failure. Specify them at the start; retrofitting after a failure is more expensive.",
    home: true,
  },
  {
    q: "Can an outdoor screen survive Pakistani summers and monsoon?",
    a: "Yes, if it is built for it. Outdoor screens are IP65-rated on the front face with sealed cabinets and managed heat dissipation. The failures we are called to repair are usually water ingress through a seal that was opened for servicing and not re-sealed, or power damage, rarely the temperature itself.",
    home: true,
  },
  {
    q: "How do I know the modules are genuine and not low-grade imports?",
    a: "Ask for the manufacturer name, the datasheet and the bin grade in writing, on the quotation and not just in the proposal. A traceable module has all three; an unbranded container purchase has none, which means replacements in year two will not match the wall. We are an authorised dealer and System Integrator for Hikvision's SMD segment in Pakistan, so the supply chain behind our modules is documented.",
    home: true,
  },
  {
    // Also migrated out of the site-wide schema block in app/layout.tsx.
    q: "Is VANCOTT an authorised Hikvision dealer in Pakistan?",
    a: "Yes, an authorised dealer and System Integrator for Hikvision's SMD segment in Pakistan. In practice that means the modules we supply have a named manufacturer, a datasheet and a bin grade behind them, rather than untraceable panels bought by the container. It also means replacements in year three still match the wall.",
  },
  {
    q: "Do you supply sound systems and installation as well as screens?",
    a: "Yes. Display, audio, mounting structure and control software come under one contract. Most display problems are not display problems, they are a structure fabricated by someone who never saw the panel, or audio commissioned by a third party. One scope means one number to call when something needs fixing.",
  },
  {
    q: "Do you handle customs, import and duties?",
    a: "Yes. Equipment is imported through proper channels and the paperwork is part of the supply, not something handed to the client. This also matters for warranty: grey-market stock usually has no manufacturer support behind it.",
  },
  {
    q: "Who services the screen after installation, and how quickly?",
    a: "We do. We hold spares for the systems we install, and modules are swapped as units rather than repaired in place so the wall returns to uniform brightness. Our teams travel nationwide for installation and service.",
  },
  {
    q: "Do I need permission to install an outdoor screen?",
    a: "Usually yes, outdoor advertising displays are regulated by the local authority, and requirements vary by city and by location. Having come from the outdoor advertising side since 2001, permissions and structure are familiar ground for us rather than an afterthought discovered mid-project.",
  },
  {
    q: "Which cities do you cover?",
    a: `We work nationwide across Pakistan. Our priority markets are ${tier1Cities
      .map((c) => c.name)
      .join(", ")}, and we travel elsewhere for installation and service.`,
  },
  {
    q: "Can I rent a screen instead of buying one?",
    a: "Yes. We rent screens for concerts, weddings, conferences, sport and exhibitions, delivered and rigged with an on-site operator and spares on the truck. If a screen is needed for a single event, renting is almost always the correct answer.",
    home: true,
  },
];

export const ALL_FAQ: QA[] = [...GENERAL_FAQ, ...PAKISTAN_FAQ];
/** The objection-answering subset shown on the homepage. */
export const HOME_FAQ: QA[] = ALL_FAQ.filter((f) => f.home);
