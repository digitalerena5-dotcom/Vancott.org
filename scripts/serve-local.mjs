// Local preview server for the built site (out/), reachable from phones on the LAN.
// usage: node scripts/serve-local.mjs <folder> <port>   (dev tool, not deployed)
import http from "node:http";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(process.argv[2]);
const port = Number(process.argv[3] || 5600);
const types = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".webp": "image/webp", ".avif": "image/avif", ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg", ".png": "image/png", ".svg": "image/svg+xml", ".mp4": "video/mp4",
  ".woff2": "font/woff2", ".otf": "font/otf", ".ttf": "font/ttf", ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml", ".webmanifest": "application/manifest+json", ".ico": "image/x-icon",
};
http.createServer((req, res) => {
  const p = decodeURIComponent(new URL(req.url, "http://x").pathname);
  let f = path.join(root, p);
  if (!f.startsWith(root)) { res.writeHead(403).end(); return; }
  try { if (fs.statSync(f).isDirectory()) f = path.join(f, "index.html"); } catch {}
  let status = 200;
  if (!fs.existsSync(f)) { f = path.join(root, "404.html"); status = 404; }
  if (!fs.existsSync(f)) { res.writeHead(404, { "Content-Type": "text/plain" }).end("Not found"); return; }
  const ext = path.extname(f).toLowerCase();
  res.writeHead(status, {
    "Content-Type": types[ext] || "application/octet-stream",
    "Cache-Control": ext === ".html" ? "no-cache" : "public, max-age=3600",
  });
  fs.createReadStream(f).on("error", () => res.end()).pipe(res);
}).listen(port, "0.0.0.0", () => console.log(`serving ${root} on :${port}`));
