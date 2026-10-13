// SERVER COMPONENT, no hooks, no handlers, no browser APIs here, so this
// section ships zero client JS. Its animated children (Kinetic / CountUp /
// ExpandableGallery) stay client components and are unaffected.
// PROOF, real installs. Typography leads at the top; below it an expandable
// gallery of real VANCOTT walls (hover to widen, click for lightbox).
import Kinetic from "@/components/Kinetic";
import ExpandableGallery from "@/components/ui/gallery-animation";

// [CONFIRM WITH CLIENT] final selection/order of install photos
const IMAGES = [
  "/projects/ambiance-purple.jpg",
  "/projects/beaconhouse-blue.jpg",
  "/projects/ambiance-lobby.jpg",
  "/projects/paf-3d.jpg",
  "/projects/bank-alfalah.jpg",
  "/projects/ambiance-orange.jpg",
  "/projects/vancott-facade.jpg",
  "/projects/dolce-portrait.jpg",
];

export default function ProjectsGallery() {
  return (
    <section id="work" className="relative py-28 md:py-36">
      {/* typography leads at the top */}
      <div className="mx-auto max-w-6xl px-6 text-center md:px-12">
        <Kinetic text="Walls we already own" className="h-display h-xl mx-auto" />
      </div>

      {/* expandable gallery of real installs */}
      <div className="mx-auto mt-16 w-full max-w-7xl px-6 md:mt-20 md:px-12">
        <ExpandableGallery images={IMAGES} className="w-full" />
      </div>
    </section>
  );
}
