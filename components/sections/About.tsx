// WHO WE ARE, server component, zero client JS.
//
// EVERY claim here is documented: founded 2001 (outdoor advertising), digital
// signage firm registered 2014, CEO CH Waseem Manzoor, Lahore offices. The
// second-generation angle is deliberate: a family business where the owner
// answers the phone is a stronger trust signal for a large B2B purchase than a
// vague corporate "about us", and it is true.
//
// DELIBERATELY ABSENT: project counts, years-of-experience figures, team size,
// or any number that cannot be evidenced. An honest gap beats a soft claim, 
// a buyer who catches one inflated number stops believing the rest of the page.
import Link from "next/link";

export default function About() {
  return (
    <section
      id="about"
      data-fx
      className="relative flex min-h-screen flex-col justify-center px-6 py-[14vh] md:px-12 lg:px-20"
    >
      <div className="mx-auto w-full max-w-[1600px]">
        <p className="hud mb-5">WHO WE ARE</p>

        {/* THE INSIGHT AS THE HEADLINE. This idea, that we came from structures
            and added the screen, while everyone else starts at the panel, was
            previously buried in the second paragraph. It is the single most
            persuasive thing this company can say, so it leads. */}
        <h2
          className="h-display"
          style={{ fontSize: "clamp(2.4rem,6.5vw,5.4rem)", maxWidth: "15ch", lineHeight: 0.98, textWrap: "balance" }}
        >
          We started with the wall. The screen came later
        </h2>

        <p className="mt-9 max-w-[56ch] text-lg font-light leading-relaxed text-white">
          Twenty-four years ago this was a billboard company. Steel, wind load,
          wiring, permissions, the unglamorous half of the job that decides
          whether anything you hang on a building is still there next monsoon.
        </p>

        <div className="mt-12 grid gap-10 md:grid-cols-2">
          <div className="space-y-5">
            <p className="text-base font-light leading-relaxed text-white">
              In 2014 we registered as a digital-signage firm and moved the same
              work to LED. Most display suppliers travel the other direction:
              they start with a panel and work outwards, and discover the
              structure on site.
            </p>
            <p className="text-base font-light leading-relaxed text-white">
              It is why our first questions are about your wall and your
              electricity, not your budget. The failures we get called to fix on
              other people&apos;s screens are almost never the panels.
            </p>
          </div>

          <div className="space-y-5">
            <p className="text-base font-light leading-relaxed text-white">
              The company is led by{" "}
              <span className="text-white">Ch Waseem Manzoor</span>, who founded
              it and still runs it. The second generation now leads the LED and
              digital side, so the person specifying your screen is an owner,
              not a salesperson working to a monthly target.
            </p>
            <p className="text-base font-light leading-relaxed text-white">
              We work nationwide, and we travel. If something goes wrong at two
              in the morning on a facade in Karachi, you are calling the people
              whose name is on the company.
            </p>

            <div className="pt-3">
              <Link
                href="/warranty-support/"
                className="text-sm text-blue-300 underline underline-offset-4 transition-colors hover:text-blue-200"
              >
                What we cover after the install →
              </Link>
            </div>
          </div>
        </div>

        {/* AUTHORISATION, the strongest trust signal on the site, because it is
            third-party validated rather than self-declared. Nominative use of
            the Hikvision name: a factual statement of dealership, no implied
            endorsement beyond it. [CONFIRM WITH CLIENT] exact contractual
            wording before print/legal use. */}
        {/* GOLD is a DELIBERATE one-off here — the single sanctioned departure
            from the all-blue palette. This credential is the strongest trust
            signal on the site, so it gets a gold certification-seal treatment
            that reads as "authorised", not as a self-declared claim. Gold is
            used nowhere else, which is what makes it register as special. */}
        {/* CREDENTIAL — SWISS BAND.
            White ground, flush-left grid, hairline rules, hierarchy carried by
            scale and position rather than decoration. Same grammar as the
            Sectors module: a flat white field with one solid blue block, which
            is where the white type lives.
            The marquee is gone — it filled the width but said nothing, and two
            passes at different sizes framed a small floating cluster. */}
        <div className="cred">
          <div className="cred__inner">

            {/* row 1 — label, statement, deliberate empty column */}
            <div className="cred__row cred__row--head">
              <p className="cred__label">Authorised dealer</p>
              <h3 className="cred__h">
                Hikvision
                <br />
                authorised.
              </h3>
              <p className="cred__sub">
                Dealer &amp; System Integrator for Hikvision&rsquo;s SMD segment
                in Pakistan.
              </p>
            </div>

            {/* row 2 — the seal against the argument */}
            <div className="cred__row cred__row--body">
              <div className="cred__seal">
              <svg viewBox="0 0 200 200" width="152" height="152" aria-label="Authorised Hikvision SMD dealer seal" role="img" className="mx-auto">
                <defs>
                  <linearGradient id="sealFace" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#FCEEB6" />
                    <stop offset="0.34" stopColor="#E9C06A" />
                    <stop offset="0.63" stopColor="#C7963B" />
                    <stop offset="1" stopColor="#9A6C1D" />
                  </linearGradient>
                  <radialGradient id="sealCenter" cx="0.38" cy="0.30" r="0.8">
                    <stop offset="0" stopColor="#FDF1C4" />
                    <stop offset="0.5" stopColor="#DCA84A" />
                    <stop offset="1" stopColor="#A5741C" />
                  </radialGradient>
                  <path id="sealRing" d="M100,100 m-72,0 a72,72 0 1,1 144,0 a72,72 0 1,1 -144,0" />
                </defs>

                {/* coin body */}
                <circle cx="100" cy="100" r="95" fill="url(#sealFace)" />
                {/* milled edge */}
                <circle cx="100" cy="100" r="95" fill="none" stroke="#7c5714" strokeWidth="4" strokeDasharray="1.6 3.4" />
                {/* rim bevel: bright top-left ring + dark inner ring */}
                <circle cx="100" cy="100" r="89" fill="none" stroke="rgba(255,242,205,0.6)" strokeWidth="1.6" />
                <circle cx="100" cy="100" r="85" fill="none" stroke="rgba(88,58,10,0.4)" strokeWidth="1" />

                {/* curved credential text */}
                <text fill="#5a3d0c" fontSize="10.6" letterSpacing="2.3" fontWeight="600" style={{ fontFamily: "var(--font-celias), sans-serif" }}>
                  <textPath href="#sealRing" startOffset="2%">
                    AUTHORISED DEALER · HIKVISION SMD SEGMENT · PAKISTAN ·
                  </textPath>
                </text>

                {/* recessed inner disc */}
                <circle cx="100" cy="100" r="60" fill="url(#sealCenter)" />
                <circle cx="100" cy="100" r="60" fill="none" stroke="rgba(88,58,10,0.5)" strokeWidth="1.6" />
                <circle cx="100" cy="100" r="55.5" fill="none" stroke="rgba(255,246,214,0.5)" strokeWidth="1" />

                {/* engraved check: dark cut + offset light highlight = pressed metal */}
                <path d="M79 101 l13 14 l29 -33" fill="none" stroke="#3a2708" strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M79 99.4 l13 14 l29 -33" fill="none" stroke="#FCEFC0" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" opacity="0.55" />
              </svg>
              </div>
              <p className="cred__copy">
                It matters because it makes the supply chain traceable. The
                modules in your wall have a named manufacturer, a datasheet and a
                bin grade behind them, not a container of unbranded panels bought
                on price. When something needs replacing in year three, it
                matches.
              </p>
            </div>
          </div>

          {/* the blue field — the three artifacts the authorisation actually
              buys, which is the part a buyer can check */}
          <div className="cred__proof">
            <div className="cred__proof-in">
              {[
                ["Named manufacturer", "Not an unbranded container purchase"],
                ["Datasheet", "Published specs behind every module"],
                ["Bin grade", "So year-three replacements still match"],
              ].map(([k, v]) => (
                <div className="cred__cell" key={k}>
                  <p className="cred__k">{k}</p>
                  <p className="cred__v">{v}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* verifiable facts only, no counts, no invented figures */}
        <dl className="mt-8 grid gap-6 border-t border-white/10 pt-8 sm:grid-cols-4">
          <div>
            <dt className="text-xs uppercase tracking-[0.18em] text-blue-300/80">Since</dt>
            <dd className="h-display mt-2 text-2xl text-white">2001</dd>
            <dd className="mt-1 text-xs font-light text-white/80">outdoor advertising</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-[0.18em] text-blue-300/80">Digital signage</dt>
            <dd className="h-display mt-2 text-2xl text-white">2014</dd>
            <dd className="mt-1 text-xs font-light text-white/80">registered firm</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-[0.18em] text-blue-300/80">Scope</dt>
            <dd className="h-display mt-2 text-2xl text-white">One window</dd>
            <dd className="mt-1 text-xs font-light text-white/80">
              display, audio, structure, software
            </dd>
          </div>
          <div>
            {/* "Our own teams", not "Built in-house", the latter reads as
                manufacturing the panels, which VANCOTT does not do. This is
                about the survey/structure/install/software being ours. */}
            <dt className="text-xs uppercase tracking-[0.18em] text-blue-300/80">Our own teams</dt>
            <dd className="h-display mt-2 text-2xl text-white">End to end</dd>
            <dd className="mt-1 text-xs font-light text-white/80">
              survey, structure, install, software
            </dd>
          </div>
        </dl>

        <p className="mt-8 max-w-[62ch] text-sm font-light leading-relaxed text-white">
          Not sure how to tell a properly built wall from an imported one?{" "}
          <Link
            href="/buying-guide/"
            className="text-blue-300 underline underline-offset-4 transition-colors hover:text-blue-200"
          >
            Read the eight questions we would ask
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
