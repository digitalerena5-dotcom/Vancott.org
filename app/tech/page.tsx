import type { Metadata } from "next";
import SpecLight from "@/components/tech/SpecLight";

export const metadata: Metadata = {
  title: "VANCOTT, technical specifications",
  robots: { index: false, follow: false },
};

export default function TechPage() {
  return (
    <main>
      <SpecLight />
    </main>
  );
}
