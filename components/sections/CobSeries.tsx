// PREMIUM INDOOR COB SERIES — the flagship product, shown rather than described.
//
// TYPOGRAPHY (the idea). "COB" is an initialism: Chip On Board. So the three
// letters ARE the layout. C, O and B are set enormous across the full width,
// each one completing its own word in small type (C-hip, O-n, B-oard), and
// they switch on one after another as the section scrolls in, outline first,
// then lit, the way a wall comes up lamp by lamp. It replaces a heading and a
// paragraph that read like any product page.
//
// SEMANTICS. The giant letters are decoration (aria-hidden). The real heading
// is the <h2> above them, "Premium indoor COB series", so crawlers and screen
// readers get a clean heading rather than "ChipOnBoard".
//
// MEDIA. Two pieces of real footage from a VANCOTT COB wall, at full
// resolution (client direction: never reduce these): the still first, then
// the same wall running video.
//
// CONTENT GUARDRAIL: no client, city or project is claimed. The captions
// describe the hardware, not a job. [CONFIRM WITH CLIENT] whether this wall
// can be named. Spec figures match the COB entry in lib/projects.ts.
import CobVideo from "@/components/CobVideo";
import Reveal from "@/components/Reveal";
import { WA_PRIMARY } from "@/lib/contact";
import PhonePair from "@/components/PhonePair";
import Link from "next/link";

const ACROSTIC = [
  { letter: "C", rest: "hip", note: "The LED itself, bare, with no plastic package around it." },
  { letter: "O", rest: "n", note: "Bonded straight to the panel, then sealed under one layer." },
  { letter: "B", rest: "oard", note: "A flat, continuous surface. Nothing stands proud of it." },
];

const SPECS = [
  { k: "P0.9 - P1.5", v: "Pixel pitch" },
  { k: "Sealed", v: "One protective surface" },
  { k: "Anti-glare", v: "Holds up in a lit room" },
  { k: "Seamless", v: "Cabinet joins that disappear" },
];

// `more`: on the homepage, a link through to the COB page. Off on that page
// itself, where it would link to where the reader already is.
export default function CobSeries({ more = false }: { more?: boolean }) {
  // No data-fx on this section: that scroll fade makes it a temporary stacking
  // context, which would drop the photo and video under the dot matrix for
  // the length of the fade.
  return (
    <section id="cob" className="cob">

      <header className="cob__head">
        <h2 className="cob__title">Premium indoor COB series</h2>
        <p className="cob__range" aria-hidden>P0.9 to P1.5</p>
      </header>

      {/* the acrostic: decoration, the heading above carries the meaning */}
      <div className="cob__acro" aria-hidden>
        {ACROSTIC.map((a, i) => (
          <div className="cob__col" key={a.letter}>
            <p className="cob__word">
              <span className="cob__letter">
                <span className="cob__letter-line">{a.letter}</span>
                <Reveal as="span" y={0} delay={i * 170} className="cob__letter-lit">{a.letter}</Reveal>
              </span>
              <span className="cob__rest">{a.rest}</span>
            </p>
            <p className="cob__note">{a.note}</p>
          </div>
        ))}
      </div>
      <p className="sr-only">
        COB stands for chip on board: the bare LED chip is bonded straight to
        the panel and sealed under one protective layer, giving a flat,
        continuous surface.
      </p>

      <Reveal>
        <p className="cob__say">
          It takes a knock, kills glare and holds its colour from{" "}
          <span className="cob__say-hl">a step away</span>, which is where a
          boardroom, a studio or a lobby actually stands.
        </p>
      </Reveal>

      {/* still first, then the same wall in motion. Full resolution. */}
      <figure className="cob__shot">
        <picture>
          <source type="image/avif" srcSet="/bg/cob-wall.avif" />
          <source type="image/webp" srcSet="/bg/cob-wall.webp" />
          <img
            src="/bg/cob-wall.jpg"
            width={2560}
            height={1403}
            loading="lazy"
            decoding="async"
            alt="VANCOTT COB fine-pitch indoor LED wall showing a close-up of cherries, photographed in a dark room"
          />
        </picture>
        <figcaption className="cob__cap">
          <span>Still frame</span>
          <span>No edit, no retouch</span>
        </figcaption>
      </figure>

      <figure className="cob__shot cob__shot--video">
        <CobVideo />
        <figcaption className="cob__cap">
          <span>The same wall</span>
          <span>Running video</span>
        </figcaption>
      </figure>

      <dl className="cob__specs">
        {SPECS.map((s) => (
          <div className="cob__spec" key={s.k}>
            <dt className="cob__spec-k">{s.k}</dt>
            <dd className="cob__spec-v">{s.v}</dd>
          </div>
        ))}
      </dl>

      <div className="cob__cta">
        <PhonePair />
        <a className="cb-btn cb-btn--solid" href={WA_PRIMARY} target="_blank" rel="noopener noreferrer">
          Ask about COB
        </a>
        {more && (
          <Link className="cb-btn" href="/cob-led-display-pakistan/">
            COB against SMD
          </Link>
        )}
      </div>
    </section>
  );
}
