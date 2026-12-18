// Finale: the ending-note render (complete, fit-by-width), the LIGHT IT UP
// moment, then ONLY the social link grid, all other info removed (client
// direction). Full contact data stays in the page's JSON-LD for SEO.
import Image from "next/image";
import { Instagram } from "lucide-react";
import { ClipPathLinks } from "@/components/ui/clip-path-links";
import QuoteForm from "@/components/QuoteForm";
import { CONTACTS, CEO_LINE } from "@/lib/contact";
import { tier1Cities } from "@/lib/cities";

export default function Contact() {
  return (
    <section id="contact" data-fx className="relative">
      <div className="relative flex min-h-screen w-full items-center justify-center overflow-hidden">
        {/* portrait render on phones, landscape above 768px. <source media>
            downloads only the matching file. block w-full keeps it edge-to-edge
            (a bare <picture> is inline and collapses inside the flex). */}
        <picture className="block w-full">
          <source media="(max-width: 767px)" type="image/avif" srcSet="/bg/finale-portrait.avif" />
          <source media="(max-width: 767px)" type="image/webp" srcSet="/bg/finale-portrait.webp" />
          <source media="(max-width: 767px)" srcSet="/bg/finale-portrait.jpg" />
          <source type="image/avif" srcSet="/bg/finale-v3.avif" />
          <source type="image/webp" srcSet="/bg/finale-v3.webp" />
          <img
            src="/bg/finale-v3.jpg"
            alt="Building visibility that outlives advertising, every VANCOTT installation becomes part of a city's identity"
            width={7083}
            height={4500}
            loading="lazy"
            decoding="async"
            className="edge-fade h-auto w-full"
          />
        </picture>
      </div>

      <div className="relative overflow-hidden pt-[8vh]">
        <div className="led-dots pointer-events-none absolute inset-0 opacity-25" />

        <div className="relative flex flex-col items-center px-6 text-center md:px-12">
          {/* {" "} keeps it "LIGHT IT UP" for crawlers and screen readers;
              without it the text content was "LIGHTIT UP" */}
          <h2 className="h-display" style={{ fontSize: "clamp(3.5rem,12vw,12rem)", lineHeight: 0.92 }}>
            LIGHT{" "}
            <br />
            <span className="shimmer-text">IT UP</span>
          </h2>

          {/* CRO: the page ends on an action, not a full stop. Phone first, 
              it is the primary conversion channel for this market, then
              WhatsApp, then email. All tappable on mobile. */}
          <p className="mt-8 max-w-[46ch] text-sm font-light text-white/55">
            Tell us the wall. We&apos;ll tell you what it takes, pitch, size,
            brightness and a real number.
          </p>

          {/* THE TWO ENQUIRY LINES, set as a letterhead rather than as contact
              cards (client direction: it has to look prestigious, not like a
              clerk's details).

              No boxes, no buttons, no icons. The NUMBER is the design: large,
              in the brand face, and itself the tap-to-call link. The
              designation sits above it in small capitals, and the two ways to
              reach that person are quiet text links below. A hairline frames
              the pair and another divides it. One typeface throughout.

              The main number carries no designation (client direction, Dec
              2026); its label line is kept empty so the two numbers still
              sit level. This is the ONLY place the CEO's line appears. */}
          <div className="ct-sign">
            {[...CONTACTS, CEO_LINE].map((c) => (
              <div className="ct-sign__col" key={c.wa}>
                <p className="ct-sign__role" aria-hidden={c !== CEO_LINE || undefined}>
                  {c === CEO_LINE ? c.role : " "}
                </p>
                <a
                  href={c.tel}
                  className="ct-sign__num"
                  aria-label={c === CEO_LINE ? `Call the CEO on ${c.display}` : `Call ${c.display}`}
                  data-hover
                >
                  {c.display}
                </a>
                <p className="ct-sign__acts">
                  <a href={c.tel} data-hover>Call</a>
                  <span aria-hidden>·</span>
                  <a href={`https://wa.me/${c.wa}`} target="_blank" rel="noopener noreferrer" data-hover>
                    WhatsApp
                  </a>
                </p>
              </div>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-x-7 gap-y-3">
            <a
              href="mailto:vancott2@gmail.com"
              className="hud text-white/45 transition-colors hover:text-blue-300"
            >
              VANCOTT2@GMAIL.COM
            </a>
            <a
              href="https://www.instagram.com/vancottvisuals/"
              target="_blank"
              rel="noopener noreferrer"
              data-hover
              className="hud inline-flex items-center gap-2 text-white/45 transition-colors hover:text-blue-300"
            >
              <Instagram size={14} strokeWidth={1.75} />
              @VANCOTTVISUALS
            </a>
          </div>
          {/* COVERAGE line, where we work. Generated from the tier-1 list so it
              stays in sync with lib/cities. Deliberately NOT the evidenced-
              install list: delivery claims use `evidencedCityNames` (see the
              guardrail comment in lib/cities.ts). */}
          <p className="mt-5 text-xs font-light text-white/35">
            Nationwide across Pakistan · {tier1Cities.map((c) => c.name).join(" · ")}
          </p>
        </div>

        {/* the form path: same conversation, but the buyer who will not open a
            chat cold can hand over the brief in four answers */}
        <div className="rc-quote w-full">
          <QuoteForm />
        </div>

        {/* full-bleed link wall, flush with the bottom edge of the site */}
        <div className="relative mt-[9vh] w-full">
          <ClipPathLinks />
        </div>
      </div>
    </section>
  );
}
