// Branded 404. Next's default is an unstyled white page, which on a dark
// cinematic site reads as a broken deploy. This keeps a wrong URL on-brand and,
// more usefully, routes the visitor somewhere they can actually convert from.
// Server component, zero client JS.
import type { Metadata } from "next";
import Link from "next/link";
import { cities } from "@/lib/cities";
import { WA_PRIMARY } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Page not found | VANCOTT",
  // keep 404s out of the index
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center px-6 py-[14vh] text-center">
      <p className="hud mb-4">404</p>
      <h1
        className="h-display"
        style={{ fontSize: "clamp(2.2rem,6vw,4rem)", maxWidth: "16ch", lineHeight: 1.02 }}
      >
        That page isn&apos;t here
      </h1>
      <p className="mt-6 max-w-[48ch] text-sm font-light leading-relaxed text-white/60">
        The link may be old or mistyped. Everything on the site is still one click
        away.
      </p>

      <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
        <Link
          href="/"
          className="rounded-md bg-[#2769B3] px-6 py-3 text-sm tracking-wide text-white transition-shadow hover:shadow-[0_0_32px_rgba(39,105,179,.5)]"
        >
          Back to home
        </Link>
        <a
          href={WA_PRIMARY}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-md border border-white/20 px-6 py-3 text-sm tracking-wide text-white/85 transition-colors hover:border-white/50"
        >
          WhatsApp us
        </a>
      </div>

      {/* internal links so a 404 still passes crawl equity onward */}
      <nav aria-label="LED screens by city" className="mt-14">
        <h2 className="mb-4 text-xs uppercase tracking-[0.18em] text-white/40">
          LED screens by city
        </h2>
        <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2">
          {cities.map((c) => (
            <li key={c.slug}>
              <Link
                href={`/smd-screen-installation/${c.slug}/`}
                className="text-sm text-white/65 underline underline-offset-4 transition-colors hover:text-white"
              >
                {c.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </main>
  );
}
