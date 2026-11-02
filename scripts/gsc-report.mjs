// Prints a Search Console performance summary (last 28 days) to the log.
// Needs GSC_SERVICE_ACCOUNT_JSON; never prints the key itself.
import { createSign } from "node:crypto";
import { SITE_URL } from "./site-routes.mjs";

const PROPERTIES = [`${SITE_URL}/`, `sc-domain:${new URL(SITE_URL).host}`];
const b64url = (s) => Buffer.from(s).toString("base64url");

async function accessToken({ client_email, private_key }) {
  const now = Math.floor(Date.now() / 1000);
  const claims = {
    iss: client_email,
    scope: "https://www.googleapis.com/auth/webmasters.readonly",
    aud: "https://oauth2.googleapis.com/token",
    iat: now,
    exp: now + 3600,
  };
  const unsigned = `${b64url(JSON.stringify({ alg: "RS256", typ: "JWT" }))}.${b64url(JSON.stringify(claims))}`;
  const signature = createSign("RSA-SHA256").update(unsigned).sign(private_key, "base64url");
  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: `${unsigned}.${signature}`,
    }),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(`token request failed: ${res.status} ${json.error || ""}`);
  return json.access_token;
}

const raw = process.env.GSC_SERVICE_ACCOUNT_JSON;
if (!raw) {
  console.error("GSC_SERVICE_ACCOUNT_JSON is not set");
  process.exit(1);
}
const days = Number(process.env.GSC_DAYS || 28);
const day = (d) => d.toISOString().slice(0, 10);
const end = new Date(Date.now() - 2 * 864e5);
const start = new Date(end.getTime() - (days - 1) * 864e5);
const token = await accessToken(JSON.parse(raw));

async function query(property, body) {
  const res = await fetch(
    `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(property)}/searchAnalytics/query`,
    {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({ startDate: day(start), endDate: day(end), ...body }),
    },
  );
  const json = await res.json();
  if (!res.ok) throw new Error(`HTTP ${res.status} ${json.error?.message || ""}`);
  return json.rows || [];
}

const fmt = (r) =>
  `clicks=${r.clicks} impressions=${r.impressions} ctr=${(r.ctr * 100).toFixed(2)}% pos=${r.position.toFixed(1)}`;

for (const property of PROPERTIES) {
  try {
    const [total] = await query(property, {});
    console.log(`PROPERTY ${property}  RANGE ${day(start)}..${day(end)}`);
    console.log(`TOTAL ${total ? fmt(total) : "no data"}`);
    for (const dim of ["query", "page", "country", "device"]) {
      const rows = await query(property, { dimensions: [dim], rowLimit: 10 });
      console.log(`\nTOP ${dim.toUpperCase()}`);
      rows.forEach((r, i) => console.log(`${i + 1}. ${r.keys[0]} | ${fmt(r)}`));
    }
    process.exit(0);
  } catch (e) {
    console.log(`${property} -> ${e.message}`);
  }
}
process.exit(1);
