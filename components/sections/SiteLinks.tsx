// INTERNAL LINKING, server component, zero client JS.
//
// SEO: the city and sector pages were otherwise orphaned. They were reachable
// via sitemap.xml, but no link equity flowed from the homepage (the strongest
// page on the site) and crawlers strongly prefer discovering pages by link.
// This block closes the loop: home -> every city + sector, and each of those
// already links back to home, to each other and to /process.
//
// It is also genuinely useful to a visitor scanning for their own city, which
// is why it renders as real readable navigation rather than a hidden link farm.
import Link from "next/link";
import { tier1Cities, tier3Cities } from "@/lib/cities";
import { sectors } from "@/lib/sectors";
import QuoteForm from "@/components/QuoteForm";

// `quote`: also render the quote form above the links. Used on the pages that
// had no way to enquire except the floating buttons (buying guide, FAQ, pixel
// pitch, warranty): a reader who has just finished one of those is the most
// likely person on the site to ask for a price.
export default function SiteLinks({ quote = false }: { quote?: boolean }) {
  return (
    <>
    {quote && (
      <section className="rc-quote">
        <QuoteForm />
      </section>
    )}
    <section
      aria-labelledby="sitelinks-heading"
      className="relative w-full border-t border-white/10 px-6 py-[9vh] md:px-12"
    >
      <div className="mx-auto w-full max-w-6xl">
        <h2 id="sitelinks-heading" className="hud mb-10">
          WHERE WE WORK
        </h2>

        <div className="grid gap-12 md:grid-cols-2">
          {/* These go to the INSTALLATION pages, the ones that are indexed and
              written to rank for "<city> SMD screen". They used to point at
              /led-screens/<city>/, which is noindex, so the strongest internal
              links on the site were being spent on pages Google is told to
              ignore. */}
          <nav aria-label="SMD screen installation by city">
            <h3 className="mb-4 text-xs uppercase tracking-[0.18em] text-white/45">By city</h3>
            <ul className="space-y-2">
              {tier1Cities.map((c) => (
                <li key={c.slug}>
                  <Link
                    href={`/smd-screen-installation/${c.slug}/`}
                    className="group inline-flex items-baseline gap-3 text-base font-light text-white/70 transition-colors hover:text-white"
                  >
                    <span className="text-white/25 transition-colors group-hover:text-blue-300">/</span>
                    SMD screen installation in {c.name}
                  </Link>
                </li>
              ))}
            </ul>
            {/* tier 3, genuine service areas, listed after the priority
                markets so the primary row stays focused */}
            <p className="mt-6 text-xs uppercase tracking-[0.18em] text-blue-300/70">Also serving</p>
            <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
              {tier3Cities.map((c) => (
                <li key={c.slug}>
                  <Link
                    href={`/smd-screen-installation/${c.slug}/`}
                    className="text-sm font-light text-white/70 underline underline-offset-4 transition-colors hover:text-white"
                  >
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="LED displays by sector">
            <h3 className="mb-4 text-xs uppercase tracking-[0.18em] text-white/45">By sector</h3>
            <ul className="space-y-2">
              {sectors.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/led-displays/${s.slug}/`}
                    className="group inline-flex items-baseline gap-3 text-base font-light text-white/70 transition-colors hover:text-white"
                  >
                    <span className="text-white/25 transition-colors group-hover:text-blue-300">/</span>
                    {s.name} displays
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <p className="mt-10 max-w-[60ch] text-sm font-light leading-relaxed text-white/45">
          Not sure which pixel pitch your space needs?{" "}
          <Link
            href="/process/"
            className="text-blue-300 underline underline-offset-4 transition-colors hover:text-blue-200"
          >
            Read the room
          </Link>{" "}
          walks through ten pitches from P0.9 to P10 and what each one is built for.{" "}
          Read the <Link href="/faq/" className="text-blue-300 underline underline-offset-4 transition-colors hover:text-blue-200">FAQ</Link>. For the finest indoor walls, see <Link href="/cob-led-display-pakistan/" className="text-blue-300 underline underline-offset-4 transition-colors hover:text-blue-200">COB LED displays</Link>. Asking about cost? <Link href="/smd-screen-price-pakistan/" className="text-blue-300 underline underline-offset-4 transition-colors hover:text-blue-200">SMD screen price in Pakistan</Link>. Renting for an event? <Link href="/led-screen-rental/" className="text-blue-300 underline underline-offset-4 transition-colors hover:text-blue-200">LED screen rental</Link>, or a single freestanding screen in Lahore: <Link href="/digital-standee-rental-lahore/" className="text-blue-300 underline underline-offset-4 transition-colors hover:text-blue-200">digital standee rental</Link>. Or read <Link href="/warranty-support/" className="text-blue-300 underline underline-offset-4 transition-colors hover:text-blue-200">what we cover after the install</Link>.
        </p>
      </div>
    </section>
    </>
  );
}
