/**
 * Google Search Console CLI (service account, no dependencies).
 *
 *   node scripts/gsc.mjs sites                 properties the service account can see
 *   node scripts/gsc.mjs queries [days=28]     top queries (clicks, impressions, ctr, position)
 *   node scripts/gsc.mjs pages [days=28]       top pages
 *   node scripts/gsc.mjs inspect <url>         index status, Google-chosen canonical, rich results
 *   node scripts/gsc.mjs sitemaps              submitted sitemaps and their errors
 *   node scripts/gsc.mjs submit [sitemapUrl]   (re)submit the sitemap
 *
 * Key: GSC_KEY, else ~/.claude/secrets/gsc.json (never commit it).
 * Property: GSC_SITE, else the Domain property sc-domain:plotarmour.in.
 * The service account's client_email must be added under Search Console →
 * Settings → Users and permissions (Full for inspect/submit).
 */
import { readFileSync } from "node:fs";
import { createSign } from "node:crypto";
import { homedir } from "node:os";
import { join } from "node:path";

const KEY_PATH = process.env.GSC_KEY ?? join(homedir(), ".claude", "secrets", "gsc.json");
const SITE = process.env.GSC_SITE ?? "sc-domain:plotarmour.in";
const SITEMAP = "https://www.plotarmour.in/sitemap.xml";
const b64 = (x) => Buffer.from(x).toString("base64url");

async function accessToken() {
  const { client_email, private_key, token_uri } = JSON.parse(readFileSync(KEY_PATH, "utf8"));
  const now = Math.floor(Date.now() / 1000);
  const unsigned = `${b64(JSON.stringify({ alg: "RS256", typ: "JWT" }))}.${b64(
    JSON.stringify({ iss: client_email, scope: "https://www.googleapis.com/auth/webmasters", aud: token_uri, iat: now, exp: now + 3600 })
  )}`;
  const jwt = `${unsigned}.${createSign("RSA-SHA256").update(unsigned).sign(private_key, "base64url")}`;
  const res = await fetch(token_uri, {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion: jwt }),
  });
  const json = await res.json();
  if (!json.access_token) throw new Error(`token request failed: ${JSON.stringify(json)}`);
  return json.access_token;
}

async function api(token, url, init = {}) {
  const res = await fetch(url, { ...init, headers: { authorization: `Bearer ${token}`, "content-type": "application/json" } });
  const text = await res.text();
  if (!res.ok) throw new Error(`${res.status} ${url}\n${text}`);
  return text ? JSON.parse(text) : {};
}

const WM = "https://www.googleapis.com/webmasters/v3";
const siteUrl = `${WM}/sites/${encodeURIComponent(SITE)}`;
const date = (daysAgo) => new Date(Date.now() - daysAgo * 864e5).toISOString().slice(0, 10);

async function report(token, dimension, days) {
  const { rows = [] } = await api(token, `${siteUrl}/searchAnalytics/query`, {
    method: "POST",
    body: JSON.stringify({ startDate: date(days), endDate: date(1), dimensions: [dimension], rowLimit: 25 }),
  });
  if (!rows.length) return console.log(`no ${dimension} data for the last ${days} days (new properties can take days to populate)`);
  console.table(rows.map((r) => ({ [dimension]: r.keys[0], clicks: r.clicks, impressions: r.impressions, ctr: `${(r.ctr * 100).toFixed(1)}%`, position: r.position.toFixed(1) })));
}

const [cmd = "sites", arg] = process.argv.slice(2);
const token = await accessToken();

if (cmd === "sites") console.log(JSON.stringify(await api(token, `${WM}/sites`), null, 2));
else if (cmd === "queries") await report(token, "query", Number(arg ?? 28));
else if (cmd === "pages") await report(token, "page", Number(arg ?? 28));
else if (cmd === "sitemaps") console.log(JSON.stringify(await api(token, `${siteUrl}/sitemaps`), null, 2));
else if (cmd === "submit") {
  await api(token, `${siteUrl}/sitemaps/${encodeURIComponent(arg ?? SITEMAP)}`, { method: "PUT" });
  console.log(`submitted ${arg ?? SITEMAP}`);
} else if (cmd === "inspect") {
  if (!arg) throw new Error("usage: inspect <url>");
  const { inspectionResult: r } = await api(token, "https://searchconsole.googleapis.com/v1/urlInspection/index:inspect", {
    method: "POST",
    body: JSON.stringify({ inspectionUrl: arg, siteUrl: SITE }),
  });
  const i = r.indexStatusResult ?? {};
  console.log(JSON.stringify({ verdict: i.verdict, coverage: i.coverageState, indexing: i.indexingState, robots: i.robotsTxtState, lastCrawl: i.lastCrawlTime, googleCanonical: i.googleCanonical, userCanonical: i.userCanonical, richResults: r.richResultsResult?.verdict }, null, 2));
} else throw new Error(`unknown command: ${cmd}`);
