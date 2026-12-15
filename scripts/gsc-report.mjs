// Diagnostic: Search Console performance by page/query + URL Inspection of sitemap URLs.
// Needs GSC_SERVICE_ACCOUNT_JSON; never prints the key itself.
import { createSign } from "node:crypto";
const PROP = "https://fantasyappdevelopment.com/";
const b64url = (s) => Buffer.from(s).toString("base64url");
async function accessToken({ client_email, private_key }) {
  const now = Math.floor(Date.now() / 1000);
  const claims = { iss: client_email, scope: "https://www.googleapis.com/auth/webmasters.readonly",
    aud: "https://oauth2.googleapis.com/token", iat: now, exp: now + 3600 };
  const unsigned = `${b64url(JSON.stringify({ alg: "RS256", typ: "JWT" }))}.${b64url(JSON.stringify(claims))}`;
  const sig = createSign("RSA-SHA256").update(unsigned).sign(private_key, "base64url");
  const res = await fetch("https://oauth2.googleapis.com/token", { method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion: `${unsigned}.${sig}` }) });
  const j = await res.json(); if (!res.ok) throw new Error(`token ${res.status}`); return j.access_token;
}
const token = await accessToken(JSON.parse(process.env.GSC_SERVICE_ACCOUNT_JSON));
const day = (d) => d.toISOString().slice(0, 10);
const DAY = 864e5;
const end = new Date(Date.now() - 2 * DAY), start = new Date(end.getTime() - 27 * DAY);
const pend = new Date(start.getTime() - DAY), pstart = new Date(pend.getTime() - 27 * DAY);
async function q(body, s = start, e = end) {
  const r = await fetch(`https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(PROP)}/searchAnalytics/query`,
    { method: "POST", headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({ startDate: day(s), endDate: day(e), ...body }) });
  const j = await r.json(); if (!r.ok) throw new Error(j.error?.message); return j.rows || [];
}
const f = (r) => `c=${r.clicks} i=${r.impressions} ctr=${(r.ctr * 100).toFixed(2)}% pos=${r.position.toFixed(1)}`;
const short = (u) => u.replace(PROP, "/");
console.log(`CUR ${day(start)}..${day(end)}  PREV ${day(pstart)}..${day(pend)}`);
console.log("TOTAL CUR  " + ((await q({}))[0] ? f((await q({}))[0]) : "none"));
const pt = (await q({}, pstart, pend))[0]; console.log("TOTAL PREV " + (pt ? f(pt) : "none"));
console.log("\n== WEEKLY (last 12 weeks) ==");
for (let w = 11; w >= 0; w--) {
  const e = new Date(end.getTime() - w * 7 * DAY), s = new Date(e.getTime() - 6 * DAY);
  const r = (await q({}, s, e))[0]; console.log(`${day(s)}..${day(e)} | ${r ? f(r) : "none"}`);
}
const prevPages = new Map((await q({ dimensions: ["page"], rowLimit: 500 }, pstart, pend)).map((r) => [r.keys[0], r]));
console.log("\n== PAGES CUR (all) | prev ==");
for (const r of await q({ dimensions: ["page"], rowLimit: 500 })) {
  const p = prevPages.get(r.keys[0]); console.log(`${short(r.keys[0])} | ${f(r)} | prev ${p ? f(p) : "new"}`);
}
const prevQ = new Map((await q({ dimensions: ["query"], rowLimit: 1000 }, pstart, pend)).map((r) => [r.keys[0], r]));
console.log("\n== QUERIES CUR (top 80 by impr) | prev ==");
for (const r of await q({ dimensions: ["query"], rowLimit: 80 })) {
  const p = prevQ.get(r.keys[0]); console.log(`${r.keys[0]} | ${f(r)} | prev ${p ? f(p) : "new"}`);
}
console.log("\n== QUERIES top-20 position (min 5 impr) ==");
for (const r of (await q({ dimensions: ["query", "page"], rowLimit: 2000 })).filter((r) => r.position <= 20 && r.impressions >= 5).slice(0, 60))
  console.log(`${r.keys[0]} | ${short(r.keys[1])} | ${f(r)}`);
console.log("\n== COUNTRIES ==");
for (const r of await q({ dimensions: ["country"], rowLimit: 12 })) console.log(`${r.keys[0]} | ${f(r)}`);
console.log("\n== DEVICES ==");
for (const r of await q({ dimensions: ["device"] })) console.log(`${r.keys[0]} | ${f(r)}`);
console.log("\n== INDEX STATUS (sitemap) ==");
const sm = await (await fetch(PROP + "sitemap.xml")).text();
const urls = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const tally = {};
for (const u of urls) {
  try {
    const r = await fetch("https://searchconsole.googleapis.com/v1/urlInspection/index:inspect",
      { method: "POST", headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
        body: JSON.stringify({ inspectionUrl: u, siteUrl: PROP }) });
    const j = await r.json(); const s = j.inspectionResult?.indexStatusResult || {};
    const k = s.coverageState || (j.error ? "ERR " + j.error.message : "?"); tally[k] = (tally[k] || 0) + 1;
    if (s.verdict !== "PASS") console.log(`NOT-PASS ${short(u)} | ${k} | crawl=${s.lastCrawlTime || "-"}`);
  } catch (e) { tally.ERR = (tally.ERR || 0) + 1; }
}
console.log(`SITEMAP URLS ${urls.length}`, JSON.stringify(tally));
