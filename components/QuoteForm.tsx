"use client";

// QUOTE FORM — the qualified-lead path for buyers who will not open a chat
// with a blank message (procurement, corporate, first-time buyers).
//
// There is no server: the site is a static export. The form composes the
// answers into a WhatsApp message and opens the chat with it filled in, so
// VANCOTT receives a structured brief instead of "Hi", and the visitor never
// leaves a form waiting for a reply that no backend would send.
//
// Nothing is stored, sent or tracked beyond the existing whatsapp_click event.
import { useState } from "react";
import { haptic } from "@/lib/haptics";
import { MessageCircle } from "lucide-react";
import { waLink, CONTACTS } from "@/lib/contact";
// EVERY city we publish a page for, priority markets first. This list must
// stay the full one: it was tier-1 only, so on a Quetta or Sialkot page the
// city could not be selected and the prefill silently came back empty.
import { tier1Cities, tier3Cities } from "@/lib/cities";

const NEEDS = [
  "Outdoor SMD screen",
  "Indoor SMD screen",
  "Video wall",
  "COB fine-pitch",
  "Not sure yet",
];
const WHEN = ["As soon as possible", "Within 1-3 months", "Later this year", "Still planning"];

export default function QuoteForm({
  city,
  cities: only,
  need,
  heading = "Tell us about the wall",
}: {
  /** Pre-selects "what you need", e.g. on the digital standee page. */
  need?: string;
  /** Pre-selects the city on a city page. */
  city?: string;
  /** Restricts the city list, e.g. to the rental markets on rental pages. */
  cities?: readonly string[];
  heading?: string;
}) {
  const cities = only ? [...only] : [...tier1Cities, ...tier3Cities].map((c) => c.name);
  const [form, setForm] = useState({
    name: "",
    city: city && cities.includes(city) ? city : "",
    need: need && NEEDS.includes(need) ? need : "",
    size: "",
    when: "",
  });
  const [touched, setTouched] = useState(false);

  const missing = !form.name.trim() || !form.city || !form.need;

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    if (missing) {
      setTouched(true); // inline errors, no alert, no silent no-op
      haptic("error");
      return;
    }
    const lines = [
      `Hi VANCOTT, I'd like a quote.`,
      `Name: ${form.name.trim()}`,
      `City: ${form.city}`,
      `Need: ${form.need}`,
      form.size.trim() ? `Approx. size: ${form.size.trim()}` : "",
      form.when ? `Timing: ${form.when}` : "",
      `(Sent from ${location.host}${location.pathname})`,
    ].filter(Boolean);
    // Count it. This is a button, not a link, so the site-wide click tracker
    // in Analytics.tsx never sees it; without this the form's leads would be
    // invisible in GA4. No personal data is sent, only what was asked for.
    const w = window as Window & {
      gtag?: (...a: unknown[]) => void;
      vcLead?: (method: string, detail?: Record<string, unknown>) => void;
    };
    const p = { city: form.city, need: form.need, page_path: location.pathname, placement: "quote_form" };
    if (typeof w.gtag === "function") w.gtag("event", "quote_form_submit", p);
    // through the shared lead handler (Analytics.tsx), so the form's leads get
    // generate_lead, the Ads conversion and the server-side backup log, the
    // same as a call or WhatsApp tap
    if (typeof w.vcLead === "function") w.vcLead("quote_form", { city: form.city, need: form.need, placement: "quote_form" });
    else if (typeof w.gtag === "function") w.gtag("event", "generate_lead", { ...p, method: "quote_form" });
    haptic("confirm");
    window.open(waLink(lines.join("\n")), "_blank", "noopener");
  };

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));
  const err = (k: "name" | "city" | "need") =>
    touched && !String(form[k]).trim() ? "qf__field--err" : "";

  return (
    <form className="qf" onSubmit={send} noValidate>
      <h3 className="qf__h h-display">{heading}</h3>
      <p className="qf__sub">
        Four answers and we can quote properly. It opens WhatsApp with your
        details written out, so nothing is typed twice.
      </p>

      <div className="qf__grid">
        <label className={`qf__field ${err("name")}`}>
          <span className="qf__label">Your name</span>
          <input
            className="qf__input"
            value={form.name}
            onChange={set("name")}
            autoComplete="name"
            placeholder="e.g. Bilal Ahmed"
          />
          {touched && !form.name.trim() && <span className="qf__err">Please add your name</span>}
        </label>

        <label className={`qf__field ${err("city")}`}>
          <span className="qf__label">City</span>
          <select className="qf__input" value={form.city} onChange={set("city")}>
            <option value="">Select a city</option>
            {cities.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
            {/* rental forms list only the markets rentals are offered in */}
            {!only && <option value="Elsewhere in Pakistan">Elsewhere in Pakistan</option>}
          </select>
          {touched && !form.city && <span className="qf__err">Please pick a city</span>}
        </label>

        <label className={`qf__field ${err("need")}`}>
          <span className="qf__label">What you need</span>
          <select className="qf__input" value={form.need} onChange={set("need")}>
            <option value="">Select</option>
            {NEEDS.map((o) => (
              <option key={o} value={o}>{o}</option>
            ))}
          </select>
          {touched && !form.need && <span className="qf__err">Please pick one</span>}
        </label>

        <label className="qf__field">
          <span className="qf__label">
            Approximate size <span className="qf__opt">optional</span>
          </span>
          <input
            className="qf__input"
            value={form.size}
            onChange={set("size")}
            placeholder="e.g. 20 ft x 10 ft, or not sure"
          />
        </label>

        <label className="qf__field qf__field--wide">
          <span className="qf__label">
            When you need it <span className="qf__opt">optional</span>
          </span>
          <select className="qf__input" value={form.when} onChange={set("when")}>
            <option value="">Select</option>
            {WHEN.map((o) => (
              <option key={o} value={o}>{o}</option>
            ))}
          </select>
        </label>
      </div>

      <div className="qf__actions">
        <button type="submit" className="qf__send" data-hover data-haptic="none">
          <MessageCircle size={17} strokeWidth={1.75} aria-hidden />
          Send on WhatsApp
        </button>
        {/* the enquiry line (lib/contact.ts) */}
        {CONTACTS.map((c) => (
          <a key={c.wa} href={c.tel} className="qf__call" data-hover>
            {c.display}
          </a>
        ))}
      </div>
    </form>
  );
}
