// Runs before `next build`: records, for each static page, the date of the
// last commit that touched its source, so the sitemap's <lastmod> is real.
import { execFileSync } from "node:child_process";
import { writeFileSync } from "node:fs";
import { STATIC_ROUTES } from "./site-routes.mjs";

const out = {};
for (const { route, paths } of STATIC_ROUTES) {
  try {
    const date = execFileSync("git", ["log", "-1", "--format=%cI", "--", ...paths], {
      encoding: "utf8",
    }).trim();
    if (date) out[route] = date;
  } catch {
    // No git (e.g. a tarball build): the sitemap falls back to its default date.
  }
}
writeFileSync("lastmod.generated.json", JSON.stringify(out, null, 2) + "\n");
console.log(`lastmod.generated.json: ${Object.keys(out).length} routes`);
