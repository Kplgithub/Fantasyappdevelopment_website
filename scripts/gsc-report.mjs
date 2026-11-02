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
const end = new Date(Date.now() - 2 * 864e5), start = new Date(end.getTime() - 89 * 864e5);
async function q(body) {
  const r = await fetch(`https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(PROP)}/searchAnalytics/query`,
    { method: "POST", headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({ startDate: day(start), endDate: day(end), ...body }) });
  const j = await r.json(); if (!r.ok) throw new Error(j.error?.message); return j.rows || [];
}
const f = (r) => `c=${r.clicks} i=${r.impressions} pos=${r.position.toFixed(1)}`;
console.log(`RANGE ${day(start)}..${day(end)}`);
console.log("\n== PAGES ==");
for (const r of await q({ dimensions: ["page"], rowLimit: 200 })) console.log(`${r.keys[0]} | ${f(r)}`);
console.log("\n== PAGE+QUERY (top 150 by impressions) ==");
for (const r of await q({ dimensions: ["page", "query"], rowLimit: 150 })) console.log(`${r.keys[0].replace(PROP, "/")} | ${r.keys[1]} | ${f(r)}`);
console.log("\n== QUERIES ==");
for (const r of await q({ dimensions: ["query"], rowLimit: 60 })) console.log(`${r.keys[0]} | ${f(r)}`);
console.log("\n== INSPECTION ==");
const sm = await (await fetch(PROP + "sitemap.xml")).text();
const urls = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
for (const u of urls) {
  try {
    const r = await fetch("https://searchconsole.googleapis.com/v1/urlInspection/index:inspect",
      { method: "POST", headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
        body: JSON.stringify({ inspectionUrl: u, siteUrl: PROP }) });
    const j = await r.json(); const s = j.inspectionResult?.indexStatusResult || {};
    console.log(`${u.replace(PROP, "/")} | ${s.verdict} | ${s.coverageState} | crawl=${s.lastCrawlTime || "-"} | canon=${s.googleCanonical || "-"}${j.error ? " ERR " + j.error.message : ""}`);
  } catch (e) { console.log(`${u} ERR ${e.message}`); }
}
