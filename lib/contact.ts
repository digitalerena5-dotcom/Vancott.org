// CONTACT — the one place the enquiry lines live.
//
// Two lines, given EQUAL weight everywhere they appear, in this order
// (client direction): the Director first, then the CEO. Change the order or a
// number here and every button, form, dock and structured-data block follows.
//
// Single-destination actions (the quote form, the dock's WhatsApp, a lone
// "Book a survey" button) go to PRIMARY, the first line.
//
// WhatsApp chats open with a pre-filled message naming the page the visitor
// was on, so every lead arrives with its source attached.

export type ContactLine = {
  role: "Director" | "CEO";
  display: string;   // as printed on the page
  tel: string;       // tel: href
  intl: string;      // schema.org / international format
  wa: string;        // wa.me number, digits only
};

export const CONTACTS: readonly ContactLine[] = [
  { role: "Director", display: "0320-4119900", tel: "tel:+923204119900", intl: "+92-320-4119900", wa: "923204119900" },
  { role: "CEO",      display: "0321-9458888", tel: "tel:+923219458888", intl: "+92-321-9458888", wa: "923219458888" },
];

export const PRIMARY = CONTACTS[0];

// kept for existing imports
export const PHONE_DISPLAY = PRIMARY.display;
export const PHONE_TEL = PRIMARY.tel;
export const WA_NUMBER = PRIMARY.wa;
export const WA_NUMBERS = CONTACTS.map((c) => c.wa);

/** "0320-4119900 (Director) or 0321-9458888 (CEO)", for running copy. */
export const PHONES_SENTENCE = CONTACTS.map((c) => `${c.display} (${c.role})`).join(" or ");

export function waMessage(): string {
  const page = document.title.split("|")[0].trim();
  const where = `${location.host}${location.pathname}`;
  return `Hi VANCOTT, I'd like a quote. (From: ${page}, ${where})`;
}

export const waLink = (text?: string, number: string = PRIMARY.wa) =>
  `https://wa.me/${number}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

/** Plain WhatsApp link to the primary line, for server-rendered anchors. */
export const WA_PRIMARY = waLink();

type Gtag = (...args: unknown[]) => void;

/** For buttons that open WhatsApp from script (not an <a>), which the
 *  delegated link tracker in Analytics.tsx cannot see. */
export function openWhatsApp() {
  const href = waLink(waMessage());
  const g = (window as Window & { gtag?: Gtag }).gtag;
  if (typeof g === "function") {
    const p = { number: PRIMARY.wa, page_path: location.pathname, placement: "button" };
    g("event", "whatsapp_click", p);
    g("event", "generate_lead", { ...p, method: "whatsapp" });
  }
  window.open(href, "_blank", "noopener");
}
