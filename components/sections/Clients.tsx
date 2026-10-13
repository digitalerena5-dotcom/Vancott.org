// CLIENTS, proof, at the scale proof deserves.
//
// The previous version listed Pakistan Army, Pakistan Air Force and the PCB in
// small grey type inside a grouped list. That is the single strongest trust
// signal this company has and it was formatted like a footnote. The rewrite
// makes the defence and state clients the headline, because a buyer deciding
// between three suppliers reads that line and stops comparing.
//
// COPY RULE: no adjectives doing work that a name can do. "Trusted by leading
// organisations" is worth nothing; "Pakistan Army" is worth everything. Every
// claim here is a client name the owner confirmed, nothing inferred, nothing
// inflated.
import { clientGroups, clientsRowA, clientsRowB } from "@/lib/projects";

function Row({ items, dir }: { items: string[]; dir: "left" | "right" }) {
  const loop = [...items, ...items, ...items];
  return (
    <div className="ribbon-row" aria-hidden>
      <div
        className={`ribbon-track ribbon-track--${dir}`}
        style={{ ["--speed" as string]: dir === "left" ? "52s" : "64s" }}
      >
        {loop.map((name, i) => (
          <span
            key={`${name}-${i}`}
            className="h-display whitespace-nowrap px-7"
            style={{
              fontSize: "clamp(1.4rem,3vw,2.6rem)",
              color: "#FFFFFF",
              letterSpacing: "-0.01em",
            }}
          >
            {name}
            <span className="px-7 text-blue-300/30">/</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Clients() {
  return (
    <section
      id="clients"
      data-fx
      className="relative flex min-h-screen flex-col justify-center overflow-hidden py-[13vh]"
    >
      <div className="mx-auto mb-14 w-full max-w-[1600px] px-6 md:px-12 lg:px-20">
        <p className="hud mb-5">SELECTED CLIENTS</p>

        {/* THE LINE. Defence and state clients, stated flat, at size. No
            adjective added, the names are the argument. */}
        <h2
          className="h-display"
          style={{
            fontSize: "clamp(2.4rem,6.5vw,5.4rem)",   // same as the About statement
            maxWidth: "15ch",
            lineHeight: 0.98,
            textWrap: "balance",
          }}
        >
          {/* "box sellers", not "importers": our own FAQ says the equipment IS
              imported, through proper channels. The contrast that is true is
              with suppliers who ship a box and disappear. */}
          The Army doesn&apos;t buy from box sellers
        </h2>

        <p className="mt-9 max-w-[54ch] text-lg font-light leading-relaxed text-white">
          Neither does the Air Force, or the Pakistan Cricket Board. When a
          screen goes up somewhere that cannot afford it to fail, the questions
          asked are about traceability, structure and who answers the phone at
          midnight.
        </p>
        <p className="mt-5 max-w-[54ch] text-base font-light leading-relaxed text-white">
          We have answered those questions enough times to build the business
          around them.
        </p>
      </div>

      {/* marquee, names at scale, not as small grey chips */}
      <div className="space-y-4 border-y border-white/10 py-10">
        <Row items={clientsRowA} dir="left" />
        <Row items={clientsRowB} dir="right" />
      </div>

      {/* grouped breakdown, the accessible version of the marquee above, and
          the part that demonstrates RANGE: defence next to luxury retail next
          to national sport is a harder flex than any single logo. */}
      <div className="mx-auto mt-16 w-full max-w-[1600px] px-6 md:px-12 lg:px-20">
        <dl className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
          {clientGroups.map((g) => (
            <div key={g.label} className="border-t border-white/10 pt-5">
              <dt className="text-xs uppercase tracking-[0.2em] text-blue-300/70">{g.label}</dt>
              <dd className="mt-4 space-y-2">
                {g.names.map((n) => (
                  <p
                    key={n}
                    className="text-base font-light leading-snug text-white"
                  >
                    {n}
                  </p>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
