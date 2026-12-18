// CONTACT — the one place the enquiry lines live.
//
// ONE enquiry number across the whole site, shown WITHOUT a role label
// (client direction, Dec 2026): 0320-4119900. Every button, form, dock, FAQ
// answer and structured-data block reads CONTACTS, which now holds that line
// only.
//
// The CEO's line (CEO_LINE) appears in ONE place: the Contact section at the
// foot of the homepage (components/sections/Contact.tsx). Do not add it back
// to CONTACTS.
//
// WhatsApp chats open with a pre-filled message naming the page the visitor
// was on, so every lead arrives with its source attached.

export type ContactLine = {
  role: string;      // internal only; not printed next to the main number
  display: string;   // as printed on the page
  tel: string;       // tel: href
  intl: string;      // schema.org / international format
  wa: string;        // wa.me number, digits only
};

export const CONTACTS: readonly ContactLine[] = [
  { role: "Enquiries", display: "0320-4119900", tel: "tel:+923204119900", intl: "+92-320-4119900", wa: "923204119900" },
];

/** Contact section only (see note above). */
export const CEO_LINE: ContactLine =
  { role: "CEO", display: "0321-9458888", tel: "tel:+923219458888", intl: "+92-321-9458888", wa: "923219458888" };

export const PRIMARY = CONTACTS[0];

// kept for existing imports
export const PHONE_DISPLAY = PRIMARY.display;
export const PHONE_TEL = PRIMARY.tel;
export const WA_NUMBER = PRIMARY.wa;
export const WA_NUMBERS = CONTACTS.map((c) => c.wa);

/** "0320-4119900", for running copy (FAQ answers, page text). */
export const PHONES_SENTENCE = PRIMARY.display;

export function waMessage(): string {
  const page = document.title.split("|")[0].trim();
  const where = `${location.host}${location.pathname}`;
  return `Hi VANCOTT, I'd like a quote. (From: ${page}, ${where})`;
}

export const waLink = (text?: string, number: string = PRIMARY.wa) =>
  `https://wa.me/${number}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

/** Plain WhatsApp link to the primary line, for server-rendered anchors. */
export const WA_PRIMARY = waLink();

type VcLead = (method: string, detail?: Record<string, unknown>) => void;

/** For buttons that open WhatsApp from script (not an <a>), which the
 *  delegated link tracker in Analytics.tsx cannot see. Goes through the same
 *  window.vcLead as every link, so it gets the beacon backup too. */
export function openWhatsApp(placement?: unknown) {
  const href = waLink(waMessage());
  const lead = (window as Window & { vcLead?: VcLead }).vcLead;
  try {
    // used directly as onClick={openWhatsApp}, so `placement` may be the click event
    lead?.("whatsapp", { number: PRIMARY.wa, placement: typeof placement === "string" ? placement : "button" });
  } catch {
    /* tracking must never stop the chat opening */
  }
  window.open(href, "_blank", "noopener");
}
