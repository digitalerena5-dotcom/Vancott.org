// IndexNow: tells Bing, Yandex, Seznam and other IndexNow engines that pages
// changed, so they re-crawl within hours instead of weeks. (Google does not use
// IndexNow; for Google, resubmit the sitemap in Search Console.)
//
// RUN AFTER EACH DEPLOY, once the new version is live:
//   node scripts/indexnow.mjs              every URL in the live sitemap
//   node scripts/indexnow.mjs /faq/ /      only these paths
//
// The key file public/6d4dc0de94114ce5315ad96c5a83ef83.txt must be live at the
// site root for engines to accept the submission.
import { readFileSync } from "node:fs";

const KEY = "6d4dc0de94114ce5315ad96c5a83ef83";
// the production origin, read from the one place it is defined
const SITE = readFileSync(new URL("../lib/site.ts", import.meta.url), "utf8")
  .match(/export const SITE = "([^"]+)"/)[1];
const host = new URL(SITE).host;

const args = process.argv.slice(2);
let urls;
if (args.length) {
  urls = args.map((p) => new URL(p, SITE).href);
} else {
  const xml = await (await fetch(`${SITE}/sitemap.xml`)).text();
  urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
}
if (!urls.length) { console.error("No URLs found."); process.exit(1); }

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList: urls }),
});
// 200/202 = accepted; 403 = key file not live yet; 422 = URLs not on this host
console.log(`IndexNow: ${res.status} ${res.statusText} for ${urls.length} URL(s)`);
