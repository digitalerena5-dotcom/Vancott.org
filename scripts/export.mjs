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
