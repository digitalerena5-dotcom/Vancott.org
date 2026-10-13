// The two enquiry lines as a matched pair of buttons, Director first, CEO
// second (lib/contact.ts). Both carry the same weight on purpose: neither is
// "secondary". Renders a fragment so it drops into any existing button row.
import { CONTACTS } from "@/lib/contact";

export default function PhonePair({ className = "" }: { className?: string }) {
  return (
    <>
      {CONTACTS.map((c) => (
        <a key={c.wa} className={`cb-btn cb-btn--call ${className}`} href={c.tel}>
          <span className="cb-btn__role">{c.role}</span>{" "}
          <span>{c.display}</span>
        </a>
      ))}
    </>
  );
}
