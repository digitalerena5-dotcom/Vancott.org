"use client";

// ERROR BOUNDARY, the site runs a lot of canvas/WebGL/GSAP code, and a single
// throw in any client component would otherwise white-screen the whole page.
// This catches it, shows a branded recovery screen, and reports the error to
// GA4 (the only error "log" available to a static site with no server).
import { useEffect } from "react";
import PhonePair from "@/components/PhonePair";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Report to GA4 as an exception event so failures are visible in analytics
    // rather than silent. No-ops when analytics is disabled.
    const w = window as unknown as { gtag?: (...a: unknown[]) => void };
    if (typeof w.gtag === "function") {
      w.gtag("event", "exception", {
        description: `${error.name}: ${error.message}`.slice(0, 150),
        fatal: true,
        digest: error.digest ?? "",
      });
    }
    // keep it in the console too, for anyone debugging on-device
    console.error("[vancott] unhandled error:", error);
  }, [error]);

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <p className="hud mb-4">SOMETHING BROKE</p>
      <h1
        className="h-display"
        style={{ fontSize: "clamp(2rem,5vw,3.5rem)", maxWidth: "18ch", lineHeight: 1.05 }}
      >
        This page didn&apos;t load properly
      </h1>
      <p className="mt-6 max-w-[46ch] text-sm font-light leading-relaxed text-white/60">
        A visual component failed on this device. The rest of the site still
        works, try again, or call us directly.
      </p>
      <div className="cb-cta__row mt-9 justify-center">
        <button onClick={reset} className="cb-btn cb-btn--solid">
          Try again
        </button>
        <PhonePair />
      </div>
    </main>
  );
}
