// The enquiry line(s) from lib/contact.ts as call buttons, number only, no
// role label (client direction, Dec 2026). Renders a fragment so it drops
// into any existing button row.
import { CONTACTS } from "@/lib/contact";

export default function PhonePair({ className = "" }: { className?: string }) {
  return (
    <>
      {CONTACTS.map((c) => (
        <a key={c.wa} className={`cb-btn cb-btn--call ${className}`} href={c.tel}>
          <span>{c.display}</span>
        </a>
      ))}
    </>
  );
}
