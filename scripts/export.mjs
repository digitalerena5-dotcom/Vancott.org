// Static-export build for Hostinger (Apache, no Node runtime).
// Sets BUILD_TARGET so next.config.mjs switches on `output: "export"`.
// Written as a script rather than an inline env var so it works identically in
// cmd, PowerShell and bash without pulling in a cross-env dependency.
//
// Invokes the Next CLI directly through node (no shell), so there is no command
// string to interpolate into and no dependence on the .cmd shim on Windows.
import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";
import { rmSync } from "node:fs";

const require = createRequire(import.meta.url);
const nextBin = require.resolve("next/dist/bin/next");

execFileSync(process.execPath, [nextBin, "build"], {
  stdio: "inherit",
  env: { ...process.env, BUILD_TARGET: "static" },
});

// Internal design-review routes are noindex but would still be public once
// uploaded. They stay available in `next dev`; they are not shipped.
for (const internal of ["out/tech", "out/tech-lab"]) {
  rmSync(internal, { recursive: true, force: true });
}

// NEXT.JS 16 PREFETCH FILES. The export writes route-data files as nested
// folders (`__next.smd-screen-installation/$d$city/__PAGE__.txt`), but the
// browser requests them under ONE flat name
// (`__next.smd-screen-installation.$d$city.__PAGE__.txt`). On a plain file
// host that is a 404 for every prefetch. Write a flat-named copy of each.
import { readdirSync, statSync, copyFileSync, existsSync } from "node:fs";
import { join } from "node:path";
let flattened = 0;
const flatten = (dir) => {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (!statSync(p).isDirectory()) continue;
    if (name.startsWith("__next.")) {
      const walk = (d, parts) => {
        for (const n of readdirSync(d)) {
          const q = join(d, n);
          if (statSync(q).isDirectory()) walk(q, [...parts, n]);
          else {
            const flat = join(dir, [...parts, n].join("."));
            if (!existsSync(flat)) { copyFileSync(q, flat); flattened++; }
          }
        }
      };
      walk(p, [name]);
    } else flatten(p);
  }
};
flatten("out");
console.log(`flattened ${flattened} Next.js prefetch files`);
