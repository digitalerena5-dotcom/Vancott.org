"use client";
// Site-wide haptics (phones only), from lib/haptics. One listener for the whole
// page decides the feel of a touch by what was touched, so every button and
// link gets the same, consistent feedback without each component wiring it.
//
//   data-haptic="…"         the element's own choice (or "none" to stay silent)
//   tel: / WhatsApp links   press   (the commitment the site exists for)
//   .cb-btn buttons/links   press   (the main calls to action)
//   <summary>               tap     (FAQ answers open and close)
//   other <button>          tap
//   links in the menu       tick
//   checkbox / radio        tick
//   any other link          nothing: reading the site stays silent
//
// The quote form fires its own confirm / error (components/QuoteForm.tsx).
import { useEffect } from "react";
import { haptic, isHapticPattern, type HapticPattern } from "@/lib/haptics";

function patternFor(target: Element): HapticPattern | null {
  const own = target.closest<HTMLElement>("[data-haptic]");
  if (own) {
    const v = own.dataset.haptic;
    return isHapticPattern(v) ? v : null; // "none" and unknown values: silent
  }
  const link = target.closest<HTMLAnchorElement>("a[href]");
  if (link) {
    const href = link.getAttribute("href") || "";
    if (href.startsWith("tel:") || /wa\.me|whatsapp\.com/.test(href)) return "press";
    if (link.classList.contains("cb-btn")) return "press";
    if (link.closest("nav, [role='dialog'], .nav__menu")) return "tick";
    return null;
  }
  if (target.closest("summary")) return "tap";
  const btn = target.closest<HTMLButtonElement>("button, [role='button']");
  if (btn) {
    if ((btn as HTMLButtonElement).disabled) return null;
    return btn.classList.contains("cb-btn") ? "press" : "tap";
  }
  const input = target.closest<HTMLInputElement>("input[type='checkbox'], input[type='radio']");
  if (input) return "tick";
  return null;
}

export default function HapticsLayer() {
  useEffect(() => {
    if (!window.matchMedia("(pointer: coarse)").matches) return; // phones and tablets only
    // capture phase, so it fires before a link navigates or a handler unmounts it
    const onClick = (e: MouseEvent) => {
      if (!(e.target instanceof Element)) return;
      const p = patternFor(e.target);
      if (p) haptic(p);
    };
    // a select menu commits on change, not on click
    const onChange = (e: Event) => {
      if (e.target instanceof HTMLSelectElement && !e.target.closest("[data-haptic='none']")) haptic("tick");
    };
    document.addEventListener("click", onClick, true);
    document.addEventListener("change", onChange, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("change", onChange, true);
    };
  }, []);
  return null;
}
