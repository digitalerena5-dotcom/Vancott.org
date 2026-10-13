// CINEMATIC BLOCKS — reusable section primitives.
//
// Built generic on purpose: rental city pages use them now, and the
// installation pages (the higher-value side) will reuse the identical
// components so the whole site shares one register.
//
// Server components with zero JS except the Reveal wrapper, which is
// SEO-safe (renders visible, JS applies the hidden-then-revealed state).
import Reveal from "@/components/Reveal";
import LedField from "@/components/ui/led-field";
import KineticHeading from "@/components/ui/kinetic-heading";
import PhonePair from "@/components/PhonePair";
import { WA_PRIMARY } from "@/lib/contact";

/* ---------- STAT BAND ---------- */
export type Stat = { value: string; unit?: string; label: string };

export function StatBand({ stats }: { stats: Stat[] }) {
  return (
    <section className="cb-stats" aria-label="Key figures">
      {stats.map((s, i) => (
        <Reveal key={s.label} delay={i * 90} className="cb-stat">
          <p className="cb-stat__fig">
            <span className="cb-stat__num">{s.value}</span>
            {s.unit && <span className="cb-stat__unit">{s.unit}</span>}
          </p>
          <p className="cb-stat__lab">{s.label}</p>
        </Reveal>
      ))}
    </section>
  );
}

/* ---------- BENTO ---------- */
export type BentoItem = { title: string; body?: string; span?: "wide" | "tall" | "normal"; kicker?: string };

// `variant="swiss"` is the white, typographic, sharp-cornered treatment: each
// item becomes a full-width horizontal band, title left / body right, separated
// by hairline rules. No index numbers, no LED field, no sheen — the decoration
// IS the grid. The dark bento is unchanged and still used by the rental pages.
export function Bento({
  items, heading, kicker, variant = "dark",
}: { items: BentoItem[]; heading?: string; kicker?: string; variant?: "dark" | "swiss" }) {
  const swiss = variant === "swiss";
  return (
    <section className={`cb-bento-wrap${swiss ? " cb-bento-wrap--swiss" : ""}`}>
      {(kicker || heading) && (
        <Reveal className="cb-bento__head">
          {kicker && <p className="cb-kicker">{kicker}</p>}
          {heading && <KineticHeading as="h2" className="cb-h2" text={heading} />}
        </Reveal>
      )}
      <div className={`cb-bento${swiss ? " cb-bento--swiss" : ""}`}>
        {items.map((it, i) => (
          <Reveal
            key={it.title}
            delay={i * 70}
            className={
              swiss
                ? "cb-sw"
                : `cb-cell${it.span === "wide" ? " cb-cell--wide" : it.span === "tall" ? " cb-cell--tall" : ""}`
            }
          >
            {swiss ? (
              <>
                <div className="cb-sw__k">
                  <h3 className="cb-sw__title">{it.title}</h3>
                  {it.kicker && <p className="cb-sw__kick">{it.kicker}</p>}
                </div>
                {it.body && <p className="cb-sw__body">{it.body}</p>}
              </>
            ) : (
              <>
                <span className="cb-cell__idx" aria-hidden>{String(i + 1).padStart(2, "0")}</span>
                {it.kicker && <p className="cb-cell__kick">{it.kicker}</p>}
                <h3 className="cb-cell__title">{it.title}</h3>
                {it.body && <p className="cb-cell__body">{it.body}</p>}
                <LedField variant="cell" count={10} seed={i * 13 + 3} />
                <span className="cb-cell__sheen" aria-hidden />
              </>
            )}
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------- SPEC LIST (what's included) ---------- */
export function SpecList({ items, heading, kicker }: { items: { k: string; v: string }[]; heading?: string; kicker?: string }) {
  return (
    <section className="cb-list-wrap">
      {(kicker || heading) && (
        <Reveal className="cb-bento__head">
          {kicker && <p className="cb-kicker">{kicker}</p>}
          {heading && <KineticHeading as="h2" className="cb-h2" text={heading} />}
        </Reveal>
      )}
      <dl className="cb-list">
        {items.map((it, i) => (
          <Reveal key={it.k} delay={i * 60} className="cb-row">
            <dt className="cb-row__k">{it.k}</dt>
            <dd className="cb-row__v">{it.v}</dd>
          </Reveal>
        ))}
      </dl>
    </section>
  );
}

/* ---------- BIG CTA ---------- */
export function CtaBand({
  line1, line2, note,
}: { line1: string; line2?: string; note?: string }) {
  return (
    <section className="cb-cta">
      <Reveal>
        <h2 className="cb-cta__h cb-cta__h--k">
          {line1}
          {/* the {" "} is for the text, not the layout: without it the heading
              reads "Send us the wallwe will send an engineer" to a crawler or
              a screen reader. The <br /> still does the visual break. */}
          {line2 && (<>{" "}<br /><span className="cb-cta__hl">{line2}</span></>)}
        </h2>
        {note && <p className="cb-cta__note">{note}</p>}
        <div className="cb-cta__row">
          {/* both enquiry lines, equal weight, Director first (lib/contact.ts) */}
          <PhonePair />
          <a className="cb-btn cb-btn--solid" href={WA_PRIMARY} target="_blank" rel="noopener">
            WhatsApp us
          </a>
        </div>
      </Reveal>
    </section>
  );
}
