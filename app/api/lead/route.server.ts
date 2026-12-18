// LEAD BACKUP ENDPOINT (Vercel only).
//
// Every call / WhatsApp / email tap on the site is beaconed here as well as to
// Google (see Analytics.tsx). Two jobs:
//   1. LOG every lead. Vercel > Project > Logs, search "LEAD". This is a count
//      that does not depend on Google at all: ad blockers and iOS tracking
//      protection block Google's domains, never the site's own.
//   2. FORWARD to GA4 when the visitor's browser could not reach Google
//      (`forward: true`), through the Measurement Protocol, so the lead still
//      appears in Analytics. Needs GA_API_SECRET set in Vercel (GA4 > Admin >
//      Data streams > the stream > Measurement Protocol API secrets > Create).
//      Without it, step 1 still works.
//
// The `.server.ts` extension keeps this out of the static (Hostinger) export,
// which has no server to run it: next.config.mjs only lists that extension
// when it is NOT building the static export.

const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "G-6VKX8HLHX8";
const SECRET = process.env.GA_API_SECRET;

const clean = (v: unknown, n = 100) => (typeof v === "string" ? v.slice(0, n) : typeof v === "number" ? v : undefined);

export async function POST(req: Request) {
  let body: { name?: unknown; params?: Record<string, unknown>; cid?: unknown; forward?: unknown };
  try {
    body = JSON.parse(await req.text());
  } catch {
    return new Response(null, { status: 400 });
  }
  if (body.name !== "generate_lead") return new Response(null, { status: 400 });

  const p = body.params ?? {};
  const params = {
    method: clean(p.method, 20),
    number: clean(p.number, 20),
    placement: clean(p.placement, 40),
    page_path: clean(p.page_path, 100),
  };
  const country = req.headers.get("x-vercel-ip-country") ?? "";
  const city = decodeURIComponent(req.headers.get("x-vercel-ip-city") ?? "");
  console.log("LEAD", JSON.stringify({ ...params, forwarded: !!body.forward, country, city, ua: (req.headers.get("user-agent") ?? "").slice(0, 120) }));

  const cid = typeof body.cid === "string" && /^[\d.]{3,40}$/.test(body.cid) ? body.cid : `${Date.now()}.1`;
  if (body.forward && SECRET) {
    const url = `https://www.google-analytics.com/mp/collect?measurement_id=${GA_ID}&api_secret=${SECRET}`;
    const event = { ...params, engagement_time_msec: 1, via: "backup" };
    await fetch(url, {
      method: "POST",
      body: JSON.stringify({
        client_id: cid,
        events: [
          { name: `${params.method ?? "other"}_click`, params: event },
          { name: "generate_lead", params: event },
        ],
      }),
    }).catch(() => {});
  }
  return new Response(null, { status: 204 });
}
