// Runs on the server after a successful deploy. Pings IndexNow (Bing, Yandex,
// Seznam, Naver, ...) with the static pages whose source changed between two
// commits, so they get recrawled without anyone clicking "Request indexing".
// Blogs are pinged by the backend when they are saved in the admin panel.
//
//   node scripts/indexnow-ping.mjs <old-commit> <new-commit>
//
// Never fails the deploy: errors are logged and the exit code is 0.
import { execFileSync } from "node:child_process";
import { readFileSync, readdirSync } from "node:fs";
import { SITE_URL, STATIC_ROUTES } from "./site-routes.mjs";

const [from, to = "HEAD"] = process.argv.slice(2);

function changedFiles() {
  if (!from || from === to) return [];
  return execFileSync("git", ["diff", "--name-only", from, to], { encoding: "utf8" })
    .split("\n")
    .filter(Boolean);
}

function indexNowKey() {
  // The key file is public/<key>.txt and holds the key itself.
  const file = readdirSync("public").find((f) => /^[a-f0-9]{32}\.txt$/.test(f));
  return file && readFileSync(`public/${file}`, "utf8").trim();
}

try {
  const files = changedFiles();
  const urls = STATIC_ROUTES.filter(({ paths }) =>
    files.some((f) => paths.some((p) => f === p || f.startsWith(`${p}/`))),
  ).map(({ route }) => `${SITE_URL}${route}`);

  if (urls.length === 0) {
    console.log("IndexNow: no page content changed, nothing to submit");
  } else {
    const key = indexNowKey();
    if (!key) throw new Error("IndexNow key file not found in public/");
    const res = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({
        host: new URL(SITE_URL).host,
        key,
        keyLocation: `${SITE_URL}/${key}.txt`,
        urlList: urls,
      }),
      signal: AbortSignal.timeout(15000),
    });
    console.log(`IndexNow: HTTP ${res.status} for ${urls.length} URL(s):\n  ${urls.join("\n  ")}`);
  }
} catch (error) {
  console.error("IndexNow ping failed (deploy is not affected):", error.message);
}
