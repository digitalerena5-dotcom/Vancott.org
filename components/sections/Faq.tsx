// FAQ, homepage section.
//
// WHY ON THE HOMEPAGE: /faq exists, but it was only reachable from the nav
// (behind the hamburger) and one footer link, so a scrolling visitor never met
// it. FAQs are not just an SEO artefact, they answer the objections that stop
// a buyer from calling. Put them in the scroll path and they do CRO work too.
//
// This shows only the objection-answering subset (HOME_FAQ, flagged `home` in
// lib/faq.ts), price, power, weather, fake modules, lifespan, rental. The
// definitional questions ("what does SMD stand for") stay on /faq, where the
// informational searcher lands.
//
// Built on native <details>/<summary>: no JS, no hydration cost, keyboard and
// screen-reader accessible for free, and it still works if scripts fail.
// Schema is NOT repeated here, the same questions already carry FAQPage
// markup on /faq, and duplicating it across two URLs is a Google violation.
import Link from "next/link";
// ALL_FAQ only for the count on the CTA, so it can never say "23" once the
// list changes length.
import { HOME_FAQ, ALL_FAQ } from "@/lib/faq";
import { WA_PRIMARY } from "@/lib/contact";

export default function Faq() {
  return (
    <section
      id="faq"
      data-fx
      className="relative flex min-h-screen flex-col justify-center px-6 py-[14vh] md:px-12 lg:px-20"
    >
      <div className="mx-auto w-full max-w-[1600px]">
        <p className="hud mb-4">BEFORE YOU ASK</p>
        <h2
          className="h-display"
          style={{
            fontSize: "clamp(2.2rem,5.5vw,4.5rem)",
            maxWidth: "18ch",
            lineHeight: 1,
            textWrap: "balance",
          }}
        >
          The questions worth asking first
        </h2>
        <p className="mt-7 max-w-[62ch] text-base font-light leading-relaxed text-white">
          Most screens that fail in Pakistan do not fail because of the panel.
          They fail because of power, sealing or a supplier who could not name
          the manufacturer. These are the answers we give before anyone signs.
        </p>

        <div className="mt-12 grid gap-3 lg:grid-cols-2">
          {HOME_FAQ.map((f) => (
            <details
              key={f.q}
              className="faq-item group rounded-2xl border border-white/10 backdrop-blur-md transition-colors duration-300 hover:border-white/30"
              style={{ background: "rgba(255,255,255,0.045)" }}
            >
              <summary className="flex cursor-pointer list-none items-start gap-4 p-6 text-white">
                <span
                  className="flex-1 text-[1.05rem] font-medium leading-snug"
                  style={{ textWrap: "balance" }}
                >
                  {f.q}
                </span>
                {/* Plus → minus, drawn as two 1px bars so only `transform`
                    animates. Both bars are centred with offsets rather than
                    Tailwind's translate utilities: those utilities own the
                    `transform` shorthand and compose it from --tw-* variables,
                    which stops .faq-item[open] from rotating the bar. Keeping
                    transform unused here leaves it free for the rotation. */}
                <span
                  aria-hidden
                  className="relative mt-1 block h-4 w-4 shrink-0 text-white"
                >
                  <span className="absolute left-0 top-[7px] h-px w-4 bg-current" />
                  <span className="faq-tick absolute left-[7px] top-0 h-4 w-px bg-current" />
                </span>
              </summary>
              <p className="px-6 pb-6 pr-12 text-[0.95rem] font-light leading-relaxed text-white/90">
                {f.a}
              </p>
            </details>
          ))}
        </div>

        <div className="mt-11 flex flex-wrap items-center gap-x-6 gap-y-4">
          <Link
            href="/faq/"
            className="inline-flex shrink-0 items-center justify-center rounded-[10px] bg-white px-8 py-4 text-sm font-medium tracking-wide text-[#03030A] transition-all duration-300 hover:shadow-[0_0_36px_rgba(255,255,255,0.35)]"
          >
            Read all {ALL_FAQ.length} questions &rarr;
          </Link>
          <Link
            href="/buying-guide/"
            className="text-sm text-white underline underline-offset-4 transition-opacity duration-300 hover:opacity-75"
          >
            Eight questions to ask any supplier
          </Link>
          <a
            href={WA_PRIMARY}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-white underline underline-offset-4 transition-opacity duration-300 hover:opacity-75"
          >
            Ask us yours on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
