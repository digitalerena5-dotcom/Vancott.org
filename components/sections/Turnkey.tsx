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

        {/* four services, one row on desktop (rental moved out, Dec 2026) */}
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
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
