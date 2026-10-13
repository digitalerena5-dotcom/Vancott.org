"use client";

// CONTACT TAB: one slim glass tab on the left edge, an arrow and nothing else
// (client direction: the visuals must not be interrupted).
//
//   closed:  [>]
//   open:    [<]  Director 0320-4119900
//                 CEO      0321-9458888
//                 Chat     WhatsApp
//
// The lines are wiped open to the right of the tab and fade in one after the
// other. Nothing on the page moves. Escape, a tap outside, or changing page
// closes it.
//
// On the homepage it waits until the hero (which has its own buttons) has
// scrolled away.
//
// It also tags EVERY wa.me link on the site at click time with a pre-filled
// message naming the page, so each WhatsApp lead arrives with its source.
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Phone, MessageCircle, ChevronRight } from "lucide-react";
import { CONTACTS, WA_NUMBERS, waLink, waMessage } from "@/lib/contact";

export default function ContactDock() {
  const pathname = usePathname();
  const home = pathname === "/";
  const [show, setShow] = useState(!home);
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!home) { setShow(true); return; }
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.7);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [home]);

  // a new page starts with the dock closed
  useEffect(() => { setOpen(false); }, [pathname]);

  // Escape or a tap outside closes it
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    const onDown = (e: PointerEvent) => {
      if (root.current && !root.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  useEffect(() => {
    // capture phase: runs before the browser follows the link, so the new
    // href is the one that opens
    const tag = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a");
      const href = a?.getAttribute("href") || "";
      if (!a || href.includes("text=")) return;
      // keep whichever line the link was for; only add the page-source message
      const num = WA_NUMBERS.find((n) => href.includes(`wa.me/${n}`));
      if (!num) return;
      a.setAttribute("href", waLink(waMessage(), num));
    };
    document.addEventListener("click", tag, true);
    return () => document.removeEventListener("click", tag, true);
  }, []);

  return (
    <div
      ref={root}
      className={`dock ${show ? "dock--show" : ""} ${open ? "dock--open" : ""}`}
      aria-label="Contact VANCOTT"
    >
      <button
        type="button"
        className="dock__tab"
        aria-expanded={open}
        aria-controls="dock-lines"
        aria-label={open ? "Hide contact numbers" : "Show contact numbers"}
        onClick={() => setOpen((v) => !v)}
        data-hover
      >
        <ChevronRight size={14} strokeWidth={1.5} aria-hidden />
      </button>

      {/* both lines, identical, Director first (lib/contact.ts), then WhatsApp */}
      <div id="dock-lines" className="dock__panel" aria-hidden={!open}>
        {CONTACTS.map((c, i) => (
          <a
            key={c.wa}
            href={c.tel}
            className="dock__line"
            style={{ transitionDelay: open ? `${100 + i * 80}ms` : "0ms" }}
            tabIndex={open ? 0 : -1}
            data-hover
          >
            <Phone size={14} strokeWidth={1.5} aria-hidden />
            <span className="dock__role">{c.role}</span>
            <span>{c.display}</span>
          </a>
        ))}
        <a
          href={waLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="dock__line"
          style={{ transitionDelay: open ? `${100 + CONTACTS.length * 80}ms` : "0ms" }}
          tabIndex={open ? 0 : -1}
          data-hover
        >
          <MessageCircle size={14} strokeWidth={1.5} aria-hidden />
          <span className="dock__role">Chat</span>
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
