import type { Metadata } from "next";
import PocA from "@/components/techlab/PocA";
import PocB from "@/components/techlab/PocB";
import PocC from "@/components/techlab/PocC";

// Proof-of-concept only: three visual directions for the 7,680 Hz section.
// Not linked from the site and explicitly noindex — this is a decision surface,
// not a page. Once a direction is chosen it becomes the system for the rest.
export const metadata: Metadata = {
  title: "Tech lab, 7,680 Hz directions",
  robots: { index: false, follow: false },
};

export default function TechLab() {
  return (
    <main className="tl-root">
      <header className="tl-head">
        <h1 className="tl-h1">
          Refresh rate
          <br />
          three directions
        </h1>
        <p className="tl-hsub">
          Same information, same colour system, three different visual languages.
          Scroll each one, B is scrubbed, so its frequency climbs as you move
        </p>
      </header>
      <PocA />
      <PocC />
      <PocB />
    </main>
  );
}
