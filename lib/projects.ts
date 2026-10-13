// All facts below trace to VANCOTT_MASTER_BUILD_SPEC.md §5, real installs only.
// Real install photography lives in ProjectsGallery (public/projects/*.jpg).
// The old `image: "proc-N"` field was never read by any component and has been
// removed rather than carried as dead data.
export type Project = {
  title: string;
  client: string;
  city: string;
  product: string;
  pitch: string;
  size: string;
};

export const projects: Project[] = [
  {
    title: "Curved Indoor SMD",
    client: "UBL Head Office",
    city: "Karachi",
    product: "Indoor SMD",
    pitch: "P2",
    size: "Curved wall", // [CONFIRM WITH CLIENT] exact dimensions
  },
  {
    title: "Outdoor Facade SMD",
    client: "Sapphire, Gulberg",
    city: "Lahore",
    product: "Outdoor SMD",
    pitch: "P10",
    size: "Storefront", // [CONFIRM WITH CLIENT]
  },
  {
    title: "Giant Outdoor SMD",
    client: "RJ Mall",
    city: "Karachi",
    product: "Outdoor SMD",
    pitch: "P10",
    size: "60ft × 22ft",
  },
  {
    title: "Curved Studio SMD",
    client: "GNN News Studio",
    city: "Lahore",
    product: "Broadcast LED",
    pitch: "Curved", // [CONFIRM WITH CLIENT] pitch
    size: "Studio backdrop",
  },
  {
    title: "Rental Event LED",
    client: "FIFA World Cup 2018 Viewing. LuckyOne Mall",
    city: "Karachi",
    product: "Rental SMD",
    pitch: "Event", // [CONFIRM WITH CLIENT]
    size: "Public viewing",
  },
];

export const cities = ["Lahore", "Karachi", "Islamabad", "Hyderabad", "Sialkot"];

// Real client names from spec §5. TEXT WORDMARKS ONLY, logos require client
// permission before display (spec §7.2).
// CLIENTS, names the client personally confirmed. The previous arrays here
// listed accounts whose history could not be verified; they were never rendered
// and have been removed rather than carried forward on trust.
//
// TEXT WORDMARKS ONLY. Logos are trademarks and copyrighted images, they need
// written permission before display, and several names below (Army, Air Force,
// PCB, PHA, Quaid-e-Azam Power Plant) are military/government marks where
// unauthorised use carries real consequence. Naming a client factually is a
// different thing from reproducing their mark; keep it that way until
// permissions are in hand.
export type ClientGroup = { label: string; names: string[] };

export const clientGroups: ClientGroup[] = [
  {
    label: "Government & defence",
    names: ["Pakistan Army", "Pakistan Air Force", "Parks & Horticulture Authority", "Quaid-e-Azam Power Plant"],
  },
  {
    label: "Sport & clubs",
    names: ["Pakistan Cricket Board", "Islamabad Club", "Lahore Gun Club"],
  },
  {
    label: "Retail & fashion",
    names: ["Dolce & Gabbana", "Edenrobe", "Malaak"],
  },
  {
    label: "Corporate & banking",
    names: ["Bank Alfalah Premier", "Jazz"],
  },
  {
    label: "Hospitality & education",
    names: ["Ambiance Hotel", "Beaconhouse"],
  },
];

// flat list for the marquee, split into two counter-scrolling rows
export const clientsAll: string[] = clientGroups.flatMap((g) => g.names);
export const clientsRowA = clientsAll.filter((_, i) => i % 2 === 0);
export const clientsRowB = clientsAll.filter((_, i) => i % 2 === 1);

// Products: real solution lines (spec §5/§7.4); specs are industry-typical
// until client confirms.
export const products = [
  {
    name: "Outdoor SMD",
    spec: "P4-P10 · 5,000-8,000 nits · IP65",
    desc: "Sun-readable, weatherproof screens for billboards, facades and malls. Built for Pakistani summers.",
  },
  {
    name: "Indoor SMD",
    spec: "P1.5-P3 · 800-1,200 nits",
    desc: "Fine-pitch walls for lobbies, retail and control rooms, seamless at handshake distance.",
  },
  {
    name: "Flexible SMD",
    spec: "P2-P8 · curves, columns, wraps",
    desc: "Soft modules that bend around architecture. Curved, cylindrical, ribbon, if it exists, we can skin it.",
  },
  {
    name: "COB Fine-Pitch",
    spec: "P0.9-P1.5 · anti-glare · no dead pixels",
    desc: "The flagship. Chip-on-board surfaces for boardrooms and studios where flawless is the only spec.",
  },
];
