"use client";

// Top bar. Apple-style. Logo left, a minimal frosted-glass menu icon top
// right that opens a simple nav dropdown. The whole bar hides when scrolling
// DOWN and reappears when scrolling UP (and always at the very top).
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { createPortal } from "react-dom";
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
  { label: "FAQ", href: "/faq/" },
  { label: "Buying guide", href: "/buying-guide/" },
  { label: "Warranty", href: "/warranty-support/" },
  { label: "Contact", href: "#contact" },
];
// a hairline separates the homepage sections above from the separate pages below
const GROUP_BREAK = LINKS.findIndex((l) => !l.href.startsWith("#"));

export default function Nav() {
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const lastY = useRef(0);
  const openRef = useRef(false);
  const menuWrap = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLElement>(null);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  openRef.current = open;
  const router = useRouter();

  // While the menu is open the page behind it is frozen. Otherwise a phone's
  // address bar resizing or a stray drag fired a scroll, the bar hid itself and
  // took the menu with it: the "tapped it and nothing showed" bug.
  useEffect(() => {
    if (!open) return;
    const l = (window as Window & { __lenis?: Lenis }).__lenis;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    l?.stop();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    // a tap anywhere outside closes it. The old full-screen scrim could not do
    // this: the bar's backdrop-filter traps fixed children inside the bar.
    const onDown = (e: PointerEvent) => {
      const t = e.target as Node;
      if (!menuWrap.current?.contains(t) && !menuRef.current?.contains(t)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown, true);
    return () => {
      document.body.style.overflow = prev;
      l?.start();
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown, true);
    };
  }, [open]);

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
      if (openRef.current) {
        lastY.current = y;
        return;
      }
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
    <>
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

      {/* right: menu. Three bare lines, no box (client direction). */}
      <div className="relative" ref={menuWrap}>
        <button
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="site-menu"
          data-hover
          className="nav__icon"
        >
          <span className={`nav__bar ${open ? "nav__bar--t" : ""}`} />
          <span className={`nav__bar ${open ? "nav__bar--m" : ""}`} />
          <span className={`nav__bar ${open ? "nav__bar--b" : ""}`} />
        </button>
      </div>
    </header>

    {/* The panel is portalled to <body>, out of the bar. The bar is itself
        frosted, and a frosted panel inside a frosted bar is a nested
        backdrop-filter: iOS Safari paints the inner one as nothing, which is
        both the "menu opens empty" bug and why the glass never showed.
        data-lenis-prevent: on a short phone the list scrolls by itself. */}
    {mounted &&
      createPortal(
        <nav
          id="site-menu"
          ref={menuRef}
          aria-label="Site"
          className={`nav__menu ${open ? "nav__menu--open" : ""}`}
        >
          {/* the shell holds the lit glass rim; this inner list is what scrolls */}
          <div className="nav__list" data-lenis-prevent>
          {LINKS.map((l, i) => (
            <button
              key={l.href}
              onClick={() => go(l.href)}
              tabIndex={open ? 0 : -1}
              className={`nav__link ${l.href === "#contact" ? "nav__link--cta" : ""} ${
                i === GROUP_BREAK || l.href === "#contact" ? "nav__link--rule" : ""
              }`}
              style={{ transitionDelay: open ? `${i * 28 + 40}ms` : "0ms" }}
              data-hover
            >
              {l.label}
            </button>
          ))}
          </div>
        </nav>,
        document.body
      )}
    </>
  );
}
