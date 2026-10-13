"use client";

// Top bar. Apple-style. Logo left, a minimal frosted-glass menu icon top
// right that opens a simple nav dropdown. The whole bar hides when scrolling
// DOWN and reappears when scrolling UP (and always at the very top).
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import vmark from "../public/brand/v-mark.png";
import type Lenis from "lenis";

const LINKS = [
  { label: "Work", href: "#work" },
  { label: "Products", href: "#products" },
  { label: "COB series", href: "#cob" },
  { label: "Sectors", href: "#sectors" },
  { label: "About", href: "#about" },
  { label: "Clients", href: "#clients" },
  { label: "Impact", href: "#impact" },
  // the pitch explainer is now an inline homepage section (also at /process)
  { label: "Pixel pitch", href: "#pitch" },
  { label: "Price guide", href: "/smd-screen-price-pakistan/" },
  { label: "Installation", href: "/smd-screen-installation/" },
  { label: "Rentals", href: "/led-screen-rental/" },
  { label: "Digital standee", href: "/digital-standee-rental-lahore/" },
  { label: "FAQ", href: "/faq/" },
  { label: "Buying guide", href: "/buying-guide/" },
  { label: "Warranty", href: "/warranty-support/" },
  { label: "Contact", href: "#contact" },
];

export default function Nav() {
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const lastY = useRef(0);
  const router = useRouter();

  // the moment the menu opens, fetch every page it links to, so the tap that
  // follows has nothing left to wait for
  useEffect(() => {
    if (!open) return;
    for (const l of LINKS) if (!l.href.startsWith("#")) router.prefetch(l.href);
  }, [open, router]);

  useEffect(() => {
    lastY.current = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      const goingDown = y > lastY.current;
      // hide when scrolling down past the hero; show on any upward scroll / top
      if (y < 80) setHidden(false);
      else if (goingDown && y - lastY.current > 6) {
        setHidden(true);
        setOpen(false);
      } else if (!goingDown && lastY.current - y > 6) setHidden(false);
      lastY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Homepage sections only exist on "/". On any other page an anchor like
  // "#work" matches nothing, so those links (and the logo) go to "/#work".
  const isHome = () => window.location.pathname === "/";

  // arriving on "/#section" from another page: scroll there once layout settles
  useEffect(() => {
    if (!isHome() || !window.location.hash) return;
    const t = window.setTimeout(() => {
      const el = document.querySelector(window.location.hash);
      const l = (window as Window & { __lenis?: Lenis }).__lenis;
      if (l && el) l.scrollTo(el as HTMLElement, { immediate: true });
      else el?.scrollIntoView();
    }, 700);
    return () => window.clearTimeout(t);
  }, []);

  const toHomeTop = (e: React.MouseEvent) => {
    if (!isHome()) return; // real link to "/"
    e.preventDefault();
    const l = (window as Window & { __lenis?: Lenis }).__lenis;
    if (l) l.scrollTo(0);
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const go = (href: string) => {
    setOpen(false);
    // route links leave the page; anchors scroll within it
    if (!href.startsWith("#")) {
      // SPEED: client-side navigation. This used to be a full page reload
      // (window.location), which threw away everything already loaded and
      // started again. The router swaps only the page content, and the pages
      // are prefetched the moment the menu opens (see the effect below).
      router.push(href);
      return;
    }
    if (!isHome()) {
      window.location.href = `/${href}`;
      return;
    }
    const l = (window as Window & { __lenis?: Lenis }).__lenis;
    const el = document.querySelector(href);
    if (l && el) l.scrollTo(el as HTMLElement);
    else el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className={`nav ${hidden ? "nav--hidden" : ""}`}>
      {/* left: logo */}
      <a href="/" onClick={toHomeTop} className="flex items-center" aria-label="VANCOTT, home">
        <Image src={vmark} alt="VANCOTT V mark" priority className="h-9 w-auto" />
      </a>

      {/* centre: wordmark, absolutely centred on the bar.
          DESKTOP: exactly 2x size (0.875rem -> 1.75rem) and 2x letter-spacing
          (0.34em -> 0.68em). MOBILE: scaled to 1.2rem / 0.5em because full 2x
          is ~220px wide and overlaps the menu icon on a phone.
          The `!` important is required because .h-display (letter-spacing
          -0.01em) is declared after Tailwind's utilities and would otherwise
          win. The negative right margin cancels the trailing letter-spacing so
          the glyphs sit optically centred, not shifted left by one gap. */}
      <a href="/" onClick={toHomeTop} className="nav__wordmark" aria-label="VANCOTT, home">
        <span className="h-display pt-0.5 leading-none !text-[1.2rem] !tracking-[0.5em] mr-[-0.5em] md:!text-[1.75rem] md:!tracking-[0.68em] md:mr-[-0.68em]">
          VANCOTT
        </span>
      </a>

      {/* right: menu */}
      <div className="relative">
        <button
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          data-hover
          className="nav__icon"
        >
          <span className={`nav__bar ${open ? "nav__bar--t" : ""}`} />
          <span className={`nav__bar ${open ? "nav__bar--m" : ""}`} />
          <span className={`nav__bar ${open ? "nav__bar--b" : ""}`} />
        </button>

        <div className={`nav__menu ${open ? "nav__menu--open" : ""}`}>
          {LINKS.map((l, i) => (
            <button
              key={l.href}
              onClick={() => go(l.href)}
              className="nav__link"
              style={{ transitionDelay: open ? `${i * 45 + 60}ms` : "0ms" }}
              data-hover
            >
              {l.label}
            </button>
          ))}
        </div>
      </div>

      {open && <button className="nav__scrim" aria-hidden onClick={() => setOpen(false)} tabIndex={-1} />}
    </header>
  );
}
