"use client";

// Gates all global site chrome. Any route listed in BARE_ROUTES renders in a
// bare matte-black void with none of the nav / cursor / ambient / grain overlay.
import { usePathname } from "next/navigation";
import Preloader from "@/components/Preloader";
import Cursor from "@/components/Cursor";
import Progress from "@/components/Progress";
import Nav from "@/components/Nav";
import Ambient from "@/components/Ambient";
import BackToTop from "@/components/BackToTop";
import ContactDock from "@/components/ContactDock";
import AnimGate from "@/components/AnimGate";

const BARE_ROUTES: string[] = [];

export default function SiteChrome() {
  const pathname = usePathname();
  if (pathname && BARE_ROUTES.some((r) => pathname.startsWith(r))) return null;
  return (
    <>
      {/* intro plays on the homepage only; a visitor landing on an inner page
          from search must see the content, not 5s of black */}
      {pathname === "/" && <Preloader />}
      <ContactDock />
      <Nav />
      <Cursor />
      <Progress />
      <Ambient />
      <BackToTop />
      {/* pauses every looping animation while it is off screen */}
      <AnimGate />
      {/* the one dot matrix for the whole site (see .fx-dots in globals.css) */}
      <div className="fx-dots" aria-hidden>
        {/* third scatter of lit pixels; the other two are ::before / ::after */}
        <span className="fx-dots__c" />
      </div>
      <div className="fx-grain" aria-hidden />
    </>
  );
}
