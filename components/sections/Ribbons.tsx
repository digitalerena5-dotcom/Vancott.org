// Kinetic spec ribbons, two counter-drifting lines, ALWAYS moving (pure CSS
// marquee, contained paint). White type; the load-bearing specs glow in the
// brand gradient. Zero JS.
type Seg = { t: string; g?: boolean };

const ROW_A: Seg[] = [
  { t: "OUTDOOR SMD" }, { t: "P4-P10", g: true }, { t: "·" },
  { t: "SUN-READABLE" }, { t: "8,000 NITS", g: true }, { t: "·" },
  { t: "WEATHERPROOF" }, { t: "IP65", g: true }, { t: "·" },
  { t: "FACADES · BILLBOARDS · MALLS" }, { t: "·" },
  { t: "LAHORE · KARACHI · ISLAMABAD · HYDERABAD · SIALKOT" }, { t: "·" },
];
const ROW_B: Seg[] = [
  { t: "INDOOR SMD" }, { t: "P1.5-P3", g: true }, { t: "·" },
  { t: "COB FINE-PITCH" }, { t: "P0.9", g: true }, { t: "·" },
  { t: "VIDEO WALLS" }, { t: "1×2, 4×3", g: true }, { t: "·" },
  { t: "CURVED & FLEXIBLE" }, { t: "·" },
  { t: "SUPPLY · INSTALL · MAINTAIN" }, { t: "24×7", g: true }, { t: "·" },
  { t: "IN-HOUSE SOFTWARE" }, { t: "SINCE 2001", g: true }, { t: "·" },
];

function Row({ segs, dir, speed }: { segs: Seg[]; dir: "left" | "right"; speed: string }) {
  return (
    <div className="ribbon-row">
      <div
        className={`ribbon-track ${dir === "left" ? "ribbon-track--left" : "ribbon-track--right"}`}
        style={{ ["--speed" as string]: speed }}
      >
        {[0, 1].map((k) => (
          <span key={k} className="ribbon-line" aria-hidden={k === 1}>
            {[...segs, ...segs].map((s, i) => (
              <span key={i} className={s.g ? "txt-gradient" : "text-white"}>
                {s.t}{" "}
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Ribbons() {
  return (
    <section
      data-fx
      className="relative flex flex-col justify-center gap-5 overflow-hidden border-y border-white/5 py-16 md:py-20"
    >
      <Row segs={ROW_A} dir="left" speed="70s" />
      <Row segs={ROW_B} dir="right" speed="85s" />
    </section>
  );
}
