// Resubmits the sitemap to Google Search Console so Google re-reads it soon
// after new or updated pages. Google has no API to "Request indexing" normal
// pages; a fresh sitemap with accurate <lastmod> is the supported signal.
//
// Needs GSC_SERVICE_ACCOUNT_JSON (a service account key added as an Owner of
// the Search Console property). Without it the script logs and exits 0.
import { createSign } from "node:crypto";
import { SITE_URL } from "./site-routes.mjs";

const SITEMAP_URL = `${SITE_URL}/sitemap.xml`;
// Domain property first, then URL-prefix property: whichever one exists wins.
const PROPERTIES = [`sc-domain:${new URL(SITE_URL).host}`, `${SITE_URL}/`];

const b64url = (s) => Buffer.from(s).toString("base64url");

async function accessToken({ client_email, private_key }) {
  const now = Math.floor(Date.now() / 1000);
  const claims = {
    iss: client_email,
    scope: "https://www.googleapis.com/auth/webmasters",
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
  if (!res.ok) throw new Error(`token request failed: ${res.status} ${JSON.stringify(json)}`);
  return json.access_token;
}

const raw = process.env.GSC_SERVICE_ACCOUNT_JSON;
if (!raw) {
  console.log("GSC_SERVICE_ACCOUNT_JSON is not set, skipping Google sitemap submit");
  process.exit(0);
}

const token = await accessToken(JSON.parse(raw));
for (const property of PROPERTIES) {
  const res = await fetch(
    `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(property)}/sitemaps/${encodeURIComponent(SITEMAP_URL)}`,
    { method: "PUT", headers: { Authorization: `Bearer ${token}` } },
  );
  if (res.ok) {
    console.log(`Google: sitemap submitted for ${property}`);
    process.exit(0);
  }
  console.log(`Google: ${property} -> HTTP ${res.status} ${await res.text()}`);
}
console.error("Google: sitemap submit failed for every property. Is the service account an Owner in Search Console?");
process.exit(1);
