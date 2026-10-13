// TURNKEY, what VANCOTT delivers beyond the panel, and what an indoor wall is
// actually used for once it is in.
//
// This section exists because two genuine differentiators were invisible on the
// site: (1) audio + software are supplied in the same contract as the display,
// so a buyer is not coordinating three vendors; (2) an indoor LED wall is a
// working tool, video calls, presentations, 3D, not just signage. Buyers who
// think "screen" price it against a projector; buyers who understand the use
// cases price it against the meeting room.
//
// Dolby Vision HDR and 3D are CONFIRMED capabilities of the premium and
// flagship product range (client-confirmed). They are labelled as such rather
// than implied across the whole range, so the claim stays accurate.
import Link from "next/link";
import { WA_PRIMARY } from "@/lib/contact";

type Scope = { k: string; d: string; tint: string; feature?: boolean };

const SCOPE: Scope[] = [
  {
    tint: "from-[#8FC7DE]/25 to-[#2769B3]/10",
    k: "Display",
    d: "SMD and COB fine-pitch walls, indoor and outdoor. Surveyed, specified and installed by us.",
  },
  {
    tint: "from-[#7FB6E8]/25 to-[#3553A4]/10",
    k: "Audio",
    d: "Sound systems designed for the room and commissioned with the screen. One contract, one team, no finger-pointing between vendors.",
  },
  {
    tint: "from-[#60A5C2]/25 to-[#064C7C]/10",
    k: "Structure",
    d: "Mounting frame and fabrication, engineered for the wall it goes on rather than sized by eye.",
  },
  {
    // /20 not /18: Tailwind's opacity scale is multiples of 5, so /18 was
    // silently dropped and this gradient faded to transparent instead of to
    // brand blue, leaving the feature card flatter than the four beside it.
    tint: "from-[#A9C6F7]/35 to-[#1E4DFF]/20",
    feature: true,
    k: "Rental",
    d: "Event screens for hire. Delivered, rigged, operated and struck, with spares on the truck.",
  },
  {
    tint: "from-[#B0C2F0]/25 to-[#34415D]/10",
    k: "Software",
    d: "In-house scheduling and control software, operational on indoor screens. Content changes are yours to make, not a service call.",
  },
];

type Use = { t: string; d: string; flagship?: boolean };
const USES: Use[] = [
  { t: "Video conferencing", d: "Full-wall presence for calls, at a size a screen cannot reach." },
  { t: "Board meetings", d: "Documents and dashboards legible from every seat at the table." },
  { t: "Presentations", d: "No projector, no lamp, no dimming the room to be able to see." },
  { t: "3D visuals", d: "Depth-capable content for product and architectural work.", flagship: true },
  { t: "Dolby Vision HDR", d: "Wider dynamic range, highlights hold instead of clipping flat.", flagship: true },
  { t: "Casual gaming", d: "High refresh rate handles motion without smearing." },
];

export default function Turnkey() {
  return (
    <section
      id="turnkey"
      data-fx
      className="relative flex min-h-screen flex-col justify-center px-6 py-[14vh] md:px-12 lg:px-20"
    >
      <div className="mx-auto w-full max-w-[1600px]">
        <p className="hud mb-4">ONE WINDOW</p>
        <h2
          className="h-display"
          style={{ fontSize: "clamp(2.2rem,5.5vw,4.5rem)", maxWidth: "17ch", lineHeight: 1, textWrap: "balance" }}
        >
          The screen is one part of it
        </h2>
        <p className="mt-7 max-w-[60ch] text-base font-light leading-relaxed text-white">
          Most display problems are not display problems. They are a structure
          fabricated by someone who never saw the panel, audio commissioned by a
          third party, and software nobody owns. We supply all of it under one
          contract, so there is one number to call when something needs fixing.
        </p>

        {/* 6 columns, not 5: Rental takes two of them so it is physically the
            largest card in the row. Tint and glow alone were not enough to make
            it read as the highlighted service. */}
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {SCOPE.map((sc) => (
            <div
              key={sc.k}
              className={`group relative overflow-hidden rounded-2xl border p-6 backdrop-blur-md transition-all duration-500 hover:-translate-y-1 ${
                sc.feature ? "sm:col-span-2 lg:col-span-2 " : ""
              }${
                // The feature card needs its own hover border, not just the
                // resting glow. Without it every other card brightened on
                // hover and Rental sat flat, which read as a broken card.
                sc.feature
                  ? "border-blue-300/35 shadow-[0_0_44px_rgba(30,77,255,0.18)] hover:border-blue-300/70 hover:shadow-[0_0_60px_rgba(30,77,255,0.30)]"
                  : "border-white/10 hover:border-white/25"
              }`}
              style={{ background: "rgba(255,255,255,0.045)" }}
            >
              {/* tinted wash, gives each card its own body instead of a bare outline */}
              <span
                aria-hidden
                className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${sc.tint} transition-opacity duration-500 group-hover:opacity-100`}
                style={{ opacity: 0.85 }}
              />
              {/* top edge highlight, reads as a lit surface, not a flat panel */}
              <span
                aria-hidden
                className="pointer-events-none absolute inset-x-0 top-0 h-px"
                style={{ background: "linear-gradient(90deg,transparent,rgba(255,255,255,0.45),transparent)" }}
              />
              <div className="relative">
                {sc.feature && (
                  <span className="hud mb-2 block text-blue-200">FOR EVENTS</span>
                )}
                <h3 className="h-display text-xl text-white">{sc.k}</h3>
                <p className="mt-3 text-sm font-light leading-relaxed text-white">{sc.d}</p>
              </div>
            </div>
          ))}
        </div>

        {/* RENTAL BAND, rental was a single card in a row of five and read as
            an afterthought. It is a distinct service with its own buyers
            (event managers, planners, promoters), so it gets its own moment
            and its own route to the rental page. */}
        {/* Stronger border, deeper glow, larger type and a second contact route.
            Rental is a separate revenue line with its own buyers, so it gets
            weight closer to a section than to a card. */}
        <div
          className="relative mt-16 overflow-hidden rounded-3xl border-2 border-blue-300/45 p-8 backdrop-blur-md md:p-14"
          style={{
            background:
              "linear-gradient(135deg, rgba(30,77,255,0.30), rgba(169,198,247,0.10) 45%, rgba(3,3,10,0.40))",
            boxShadow:
              "inset 0 1px 0 rgba(255,255,255,0.30), 0 0 110px rgba(30,77,255,0.28)",
          }}
        >
          {/* lit top edge, same language as the cards above but brighter */}
          <span
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 h-px"
            style={{ background: "linear-gradient(90deg,transparent,rgba(169,198,247,0.85),transparent)" }}
          />
          <div className="relative flex flex-col gap-9 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="hud mb-4 text-blue-200">RENTAL. NOT JUST INSTALLS</p>
              <h3
                className="h-display text-white"
                style={{ fontSize: "clamp(2.1rem,5vw,4rem)", maxWidth: "20ch", lineHeight: 1.0 }}
              >
                Screens for one night, run by people who stay
              </h3>
              <p className="mt-6 max-w-[62ch] text-lg font-light leading-relaxed text-white">
                Concerts, weddings, conferences, sport and launches. Delivered,
                rigged, operated and struck, with an on-site technician and
                spares on the truck. An event gets one attempt.
              </p>
            </div>
            <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <Link
                href="/led-screen-rental/"
                className="inline-flex items-center justify-center rounded-[10px] bg-white px-9 py-4 text-sm font-medium tracking-wide text-[#03030A] transition-all duration-300 hover:shadow-[0_0_44px_rgba(255,255,255,0.45)]"
              >
                See rental &rarr;
              </Link>
              <a
                href={WA_PRIMARY}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-[10px] border border-white/30 px-9 py-4 text-sm font-light tracking-wide text-white transition-all duration-300 hover:border-white/60 hover:bg-white/10"
              >
                Book a screen
              </a>
            </div>
          </div>
        </div>

        <div className="mt-20">
          <p className="hud mb-4">AN INDOOR WALL IS A TOOL</p>
          <h3
            className="h-display mb-3"
            style={{ fontSize: "clamp(1.5rem,3vw,2.4rem)", maxWidth: "22ch", lineHeight: 1.05 }}
          >
            Not just something to look at
          </h3>
          <p className="mb-10 max-w-[58ch] text-sm font-light leading-relaxed text-white">
            A fine-pitch wall in a boardroom earns its cost the day it replaces
            the projector, the conference display and the signage screen with one
            surface that does all three.
          </p>

          {/* Elevated from a bordered list to cards. The two flagship
              capabilities (3D, Dolby Vision HDR) get a lit gradient body, a
              brighter border, a corner glow and a FLAGSHIP tag, so the premium
              end of the range reads as premium instead of as one more row. */}
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {USES.map((u) => (
              <li
                key={u.t}
                className={`group relative overflow-hidden rounded-2xl border p-6 transition-all duration-500 hover:-translate-y-1 ${
                  u.flagship
                    ? "border-blue-300/40 shadow-[0_0_50px_rgba(30,77,255,0.20)] hover:border-blue-300/70 hover:shadow-[0_0_70px_rgba(30,77,255,0.34)]"
                    : "border-white/10 hover:border-white/25"
                }`}
                style={{
                  background: u.flagship
                    ? "linear-gradient(150deg, rgba(30,77,255,0.24), rgba(169,198,247,0.08) 55%, rgba(3,3,10,0.30))"
                    : "rgba(255,255,255,0.045)",
                }}
              >
                {/* lit top edge */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 top-0 h-px"
                  style={{
                    background: u.flagship
                      ? "linear-gradient(90deg,transparent,rgba(169,198,247,0.85),transparent)"
                      : "linear-gradient(90deg,transparent,rgba(255,255,255,0.35),transparent)",
                  }}
                />
                {u.flagship && (
                  <span className="hud mb-2 block text-blue-200">FLAGSHIP</span>
                )}
                <h4 className="h-display text-lg text-white">{u.t}</h4>
                <p className="mt-2 text-sm font-light leading-relaxed text-white/90">{u.d}</p>
              </li>
            ))}
          </ul>

          <p className="mt-10 max-w-[60ch] text-sm font-light leading-relaxed text-white">
            Which pitch a room needs depends on how close the nearest person
            sits.{" "}
            <Link
              href="/process/"
              className="text-blue-300 underline underline-offset-4 transition-colors hover:text-blue-200"
            >
              Work it out here
            </Link>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
