/**
 * Post-build SEO prerender for the Vite SPA (rendering-model resolution, spec §11).
 *
 * Keeps the client-rendered SPA but writes a static HTML file per public route
 * with that route's <title>, description, canonical, Open Graph/Twitter tags and
 * JSON-LD baked into the initial markup, plus a text mirror of the rendered page
 * (headings, paragraphs, links) so crawlers that never run JS — AI-answer-engine
 * bots, Bing's fetcher, social unfurlers — see real content, not an empty root.
 * Also emits sitemap.xml, robots.txt and llms.txt.
 *
 * Rendering: a headless Chrome walks the built SPA from the routes below and
 * follows internal links, so new public pages (e.g. /intern/<role>) are picked
 * up without editing this file. If no browser can be launched the script falls
 * back to metadata-only output for the listed routes — the deploy never fails
 * because of SEO tooling.
 *
 * Browser: CHROME_PATH, else a local Chrome/Edge, else @sparticuz/chromium on Linux (Vercel).
 *
 * Route list mirrors src/App.tsx + src/content/routes.ts. The title/description
 * here win over runtime <Seo> values; pages not listed take them from the rendered page.
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync, statSync, createReadStream } from "node:fs";
import { createServer } from "node:http";
import { join, dirname, extname, normalize, basename } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const DIST = join(ROOT, "dist");

// Single source of truth for the canonical host is src/lib/site.ts.
const siteSrc = readFileSync(join(ROOT, "src/lib/site.ts"), "utf8");
const SITE = siteSrc.match(/DEFAULT_SITE_URL\s*=\s*['"]([^'"]+)['"]/)?.[1]?.replace(/\/+$/, "");
if (!SITE) throw new Error("prerender: could not read DEFAULT_SITE_URL from src/lib/site.ts");
const OG_IMAGE = `${SITE}/og/home.jpg`;
/** Per-route share image (public/og); everything else uses the home image. */
const OG_BY_PATH = { "/ventures": "ventures", "/team": "team", "/intern": "intern", "/fellowship": "fellowship", "/store": "store" };
const ogFor = (path) => (OG_BY_PATH[path] ? `${SITE}/og/${OG_BY_PATH[path]}.jpg` : OG_IMAGE);

const BRAND_SUFFIX = " · PlotArmour";
const SUFFIX_RE = / · PlotArmour( Studio| Store)?$/;
const MAX_PAGES = 60;

/** path → { title, description }. Descriptions 120–160 chars where practical. */
const ROUTES = [
  { path: "/", title: "Business Acceleration Ecosystem · PlotArmour", description: "PlotArmour is an India-based Business Acceleration Ecosystem bringing business advisory, technology, people, procurement and commerce together through scoped engagements." },
  { path: "/about", title: "About · PlotArmour", description: "PlotArmour started as a streetwear store and grew into a company that builds brands, products, technology and ventures. Its story, its work and who runs it." },
  { path: "/venture-building", title: "Venture building · PlotArmour Studio", description: "The seven-stage venture-building method, engagement paths, and what an early conversation with PlotArmour Studio commits to." },
  { path: "/ventures", title: "Ecosystem · PlotArmour", description: "The PlotArmour Business Acceleration Ecosystem: Keystone, Studio, Verity, Relay, Merch and Store, with distinct roles and readiness." },
  { path: "/ventures/convoke", title: "Convoke · PlotArmour", description: "Convoke is an exploratory talent and community concept, not a publicly available marketplace." },
  { path: "/ventures/keystone", title: "Keystone · PlotArmour", description: "Keystone is PlotArmour’s developing business advisory and managed operations practice. Discuss business diagnostics, workforce and procurement scope." },
  { path: "/ventures/verity", title: "Verity · PlotArmour", description: "Native Verity is in development; Verity Labs supports scoped operational demos and implementations." },
  { path: "/ventures/battalion", title: "Battalion · PlotArmour", description: "Battalion is an exploratory interactive entertainment initiative." },
  { path: "/ventures/relay", title: "Relay · PlotArmour", description: "Relay is PlotArmour's AI business acquisition venture, in research: conversational and WhatsApp-based customer journeys and automation." },
  { path: "/work", title: "Work · PlotArmour", description: "Selected client software and institutional merchandise work, separate from concepts and example scopes." },
  { path: "/work/pro1st", title: "PRO1ST Case Study · PlotArmour", description: "How PlotArmour Studio built PRO1ST Audio’s storefront, professional audio configurator and dealer application flow." },
  { path: "/work/veda", title: "VEDA Case Study · PlotArmour", description: "Case study for VEDA: a mobile-first factory quality and operations PWA built for Carxen, replacing paper QC for an automotive seat-cover manufacturer." },
  { path: "/engineering", title: "Engineering · PlotArmour Studio", description: "How PlotArmour Studio engineers software — the products we build, frontend and systems capability, our engineering method, and the standards every surface is held to." },
  { path: "/design-system", title: "Design system · PlotArmour Studio", description: "The PlotArmour Studio design system — foundation tokens, typography, spacing, and motion behind every surface." },
  { path: "/capabilities", title: "Capabilities · PlotArmour Studio", description: "The PlotArmour Studio capability catalogue, filterable by discipline and maturity — a browsable index of what the Studio does." },
  { path: "/solutions", title: "Solutions · PlotArmour Studio", description: "Problem-led PlotArmour Studio solutions — context, outcomes, included systems, and engagement phases." },
  { path: "/partnerships", title: "Partner programme: add a new revenue stream · PlotArmour", description: "Launch a paid offer under your own brand. Keep your sales revenue and pay a PlotArmour technology subscription based on active customer accounts." },
  ...[
    ["weddings-events", "Weddings, celebrations and events", "wedding planners, venues, photographers and exhibition organisers", "Wedding guest concierge, Personalised guest commerce, Family memory vault, Exhibition business exchange"],
    ["real-estate-interiors", "Real estate, construction and interiors", "builders, brokers, architects and interior designers", "Home possession concierge, Digital property passport, Remote property assurance, Interior aftercare membership"],
    ["manufacturing-industrial", "Manufacturing and industrial businesses", "machinery manufacturers, equipment makers and factories", "Industrial product passport, Connected equipment subscription, Spare parts commerce network, Physical AI data partnerships"],
    ["automotive-mobility", "Automotive and mobility", "car dealerships, workshops, rental companies, driving schools and fleet operators", "Verified vehicle history, Ownership concierge, Annual maintenance membership, Charger installation and management"],
    ["hospitality-travel", "Hotels, hospitality and tourism", "hotels, resorts, homestays, travel agencies and tour operators", "Private guest concierge, In-room product storefront, Guest photography and merchandise, Travel assistance membership"],
    ["restaurants-cafes", "Restaurants, cafes and cloud kitchens", "restaurants, cafes, bakeries, caterers and cloud kitchens", "Prepaid dining memberships, Coffee subscriptions and merchandise, Corporate meal plans, Celebration packages"],
    ["education-institutions", "Education, schools and coaching institutes", "schools, colleges, coaching institutes, training centres and study-abroad consultants", "Annual school merchandise and student kits, Student achievement portfolio, Campus merchandise storefronts, Remote practical labs"],
    ["healthcare-wellness", "Healthcare and wellness", "clinics, laboratories, hospitals, veterinary practices, gyms and elder-care providers", "Dental aftercare plans, Rehabilitation follow-up, Personal medical record vault, Discharge and home-care coordination"],
    ["retail-jewellery", "Retail, jewellery and consumer brands", "jewellers, boutiques, tailors and furniture and premium retailers", "Jewellery ownership passport, Luxury product aftercare, Personal wardrobe account, Furniture lifecycle membership"],
    ["professional-services", "Professional services and corporate businesses", "CA firms, law firms, recruiters, consultants, coworking spaces and gifting firms", "Client document and compliance workspace, Contract repository with obligation tracking, Credential and onboarding verification, Employee onboarding kits"],
    ["home-services", "Home services and local businesses", "electricians, plumbers, installers, cleaners, dealers and packers and movers", "Household electrical maintenance plan, Plumbing records and emergency membership, Multi-brand maintenance membership, Camera health monitoring"],
    ["agriculture-logistics", "Agriculture, logistics and other industries", "equipment dealers, cooperatives, logistics firms, exporters, academies and NGOs", "Machine maintenance subscription, Produce traceability and pooled selling, Digital chain of custody, Customer-facing inventory assurance"],
  ].map(([slug, name, partners, offers]) => ({ path: `/partnerships/${slug}`, title: `${name}: partner revenue programmes · PlotArmour`, description: `Partner programmes for ${partners}: ${offers} and more. Examples of paid offers you could test with your existing customers, supported by PlotArmour technology.` })),
  { path: "/industries", title: "Industries · PlotArmour", description: "Software, automation, design and commerce solutions PlotArmour can assemble for manufacturing, textiles, distribution, retail, real estate, healthcare, education, logistics and more." },
  ...["Engineering", "Enterprise", "Intelligence", "Automation", "Creative", "Commerce", "Growth", "Operations"].map((name) => ({ path: `/services/${name.toLowerCase()}`, title: `${name} services · PlotArmour`, description: `PlotArmour ${name.toLowerCase()} services: capabilities, delivery readiness and example blueprints.` })),
  { path: "/services", title: "Services · PlotArmour Studio", description: "Scoped PlotArmour Studio engagement offerings with audience, deliverables, collaboration model, and boundaries." },
  { path: "/experiments", title: "Experiments · PlotArmour Studio", description: "Time-boxed PlotArmour Studio experiments — hypothesis, intended learning, status, and outcomes." },
  { path: "/journal", title: "Journal & Buyer Guides · PlotArmour", description: "Practical guides on buying business software, websites and storefronts, plus notes on how PlotArmour Studio builds products and ventures." },
  { path: "/journal/factory-job-tracking-paper-excel", title: "Factory Job Tracking Beyond Paper and Excel · PlotArmour", description: "See which factory job records to digitise first, how workers, quality and dispatch share updates, and what to test before replacing spreadsheets.", lastmod: "2026-12-07", type: "article" },
  { path: "/journal/catalogue-website-vs-online-store", title: "Catalogue Website vs Online Store vs Dealer Portal · PlotArmour", description: "Choose a quote-led catalogue, an online store or a dealer portal based on how customers buy. Includes a practical test with three recent orders.", lastmod: "2026-12-07", type: "article" },
  { path: "/journal/how-we-structure-a-new-venture", title: "How we structure a new venture · PlotArmour", description: "The seven-stage method behind every PlotArmour Studio venture — the question each stage answers, its output, and the gate that decides whether it continues.", lastmod: "2026-08-13", type: "article" },
  { path: "/team", title: "Team · PlotArmour", description: "PlotArmour's Founders' Office and leadership: Divyom Sharma, Nakshatra Aggarwal, Shubhankar Rakshit, Ayushmaan Gaur and the people building the Store, Studio and ventures." },
  { path: "/intern", title: "Paid Internships · PlotArmour", description: "Apply to a PlotArmour internship: paid, remote roles on live builds across product, design, engineering and growth, working with the founders." },
  { path: "/fellowship", title: "Fellowship · PlotArmour", description: "The PlotArmour Fellowship: a work-first builder pathway where you learn by contributing to real ventures. Waitlist open." },
  { path: "/fellowship/tracks", title: "Fellowship tracks · PlotArmour", description: "PlotArmour Fellowship tracks: curricula, live projects, mentors and completion requirements." },
  { path: "/store", title: "Apparel & Bulk Merch · PlotArmour", description: "Custom apparel, merchandise and kits for brands, communities, institutions and teams, from artwork and sampling to production and dispatch." },
  { path: "/plotter", title: "Plotter by PlotArmour Studio", description: "Map how your business works and turn a guided ChatGPT conversation into a brief you can review and share." },
  { path: "/plotter/support", title: "Plotter support · PlotArmour", description: "Get help using Plotter, correcting a brief, or sharing requirements with PlotArmour Studio." },
  { path: "/launch-a-store", title: "Launch a Store · PlotArmour", description: "Plan and run an online store or merchandise drop with PlotArmour. For artists, communities and independent brands." },
  { path: "/plotter/privacy", title: "Plotter privacy policy · PlotArmour", description: "How Plotter handles discovery in ChatGPT and what PlotArmour receives only when you choose to share it." },
  { path: "/plotter/terms", title: "Plotter terms of service · PlotArmour", description: "Terms for using Plotter's AI-assisted business discovery and its draft requirements and reference materials." },
  { path: "/privacy", title: "Privacy notice · PlotArmour", description: "How to contact PlotArmour about information submitted through this site." },
  { path: "/contact", title: "Contact · PlotArmour", description: "Tell PlotArmour what you need: custom business software, a website or portal, a managed storefront, a new partner offer, or bulk merchandise." },
];
const TABLE = new Map(ROUTES.map((r) => [r.path, r]));

// Private/auth-gated paths: never crawled, listed, or indexed.
const PRIVATE_PATHS = ["/admin", "/dashboard", "/auth", "/handbook-outreach", "/handbook-pm", "/intern/agreement"];
const isPrivate = (p) => PRIVATE_PATHS.some((x) => p === x || p.startsWith(`${x}/`));

const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const urlFor = (path) => `${SITE}${path === "/" ? "" : path}`;

/** Replace/insert a tag matched by a regex; if absent, inject before </head>. */
function upsert(html, regex, replacement) {
  return regex.test(html) ? html.replace(regex, replacement) : html.replace("</head>", `  ${replacement}\n</head>`);
}

function breadcrumbs(path, titleFor) {
  const parts = path.split("/").filter(Boolean);
  if (parts.length === 0) return null;
  const items = [{ name: "Home", path: "/" }];
  for (let i = 1; i <= parts.length; i++) {
    const p = `/${parts.slice(0, i).join("/")}`;
    const name = titleFor(p);
    if (name) items.push({ name, path: p });
  }
  if (items.length < 2) return null;
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: urlFor(it.path) })),
  };
}

function pageHtml(template, { path, title, description, body = "", schemas = [], crumbs = null, type = "website" }) {
  const url = urlFor(path);
  const t = esc(title);
  const d = esc(description);
  let html = template;
  html = upsert(html, /<title>[\s\S]*?<\/title>/, `<title>${t}</title>`);
  html = upsert(html, /<meta name="description"[^>]*>/, `<meta name="description" content="${d}" />`);
  html = upsert(html, /<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${url}" />`);
  html = upsert(html, /<meta property="og:title"[^>]*>/, `<meta property="og:title" content="${t}" />`);
  html = upsert(html, /<meta property="og:description"[^>]*>/, `<meta property="og:description" content="${d}" />`);
  html = upsert(html, /<meta property="og:type"[^>]*>/, `<meta property="og:type" content="${type}" />`);
  html = upsert(html, /<meta property="og:url"[^>]*>/, `<meta property="og:url" content="${url}" />`);
  html = upsert(html, /<meta property="og:image"[^>]*>/, `<meta property="og:image" content="${ogFor(path)}" />`);
  html = upsert(html, /<meta name="twitter:title"[^>]*>/, `<meta name="twitter:title" content="${t}" />`);
  html = upsert(html, /<meta name="twitter:description"[^>]*>/, `<meta name="twitter:description" content="${d}" />`);
  html = upsert(html, /<meta name="twitter:image"[^>]*>/, `<meta name="twitter:image" content="${ogFor(path)}" />`);

  const graph = [
    {
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: title,
      description,
      isPartOf: { "@id": `${SITE}/#website` },
      about: { "@id": `${SITE}/#org` },
    },
    ...(crumbs ? [crumbs] : []),
  ];
  const ld = (obj, kind = "page") => `<script type="application/ld+json" data-prerender-schema="true" data-prerender-kind="${kind}">${JSON.stringify(obj).replace(/</g, "\\u003c")}</script>`;
  html = html.replace("</head>", `  ${ld({ "@context": "https://schema.org", "@graph": graph })}\n${schemas.map((s) => `  ${ld(s, "content")}\n`).join("")}</head>`);

  // Text mirror for crawlers that don't run JS. Hidden from users and removed by
  // src/main.tsx once the app mounts, so it never duplicates the live page.
  if (body) {
    const mirror = `<div id="prerender" inert aria-hidden="true" style="position:absolute;left:-9999px;top:auto;width:1px;height:1px;overflow:hidden">${body}</div>`;
    html = html.replace('<div id="root"></div>', `<div id="root"></div>\n  ${mirror}`);
  }
  return html;
}

// ---------------------------------------------------------------- rendering

const MIME = {
  ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css", ".json": "application/json",
  ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp",
  ".woff2": "font/woff2", ".woff": "font/woff", ".ico": "image/x-icon", ".txt": "text/plain", ".xml": "application/xml",
};

/** Static server over dist/ that answers every non-file URL with the pristine SPA shell. */
function serve(shell) {
  const server = createServer((req, res) => {
    const pathname = new URL(req.url, "http://localhost").pathname;
    let file = null;
    try {
      file = join(DIST, normalize(decodeURIComponent(pathname)));
    } catch {
      /* malformed URL → treated as a route */
    }
    if (file && file.startsWith(DIST) && extname(file) && basename(file) !== "index.html" && existsSync(file) && statSync(file).isFile()) {
      res.writeHead(200, { "content-type": MIME[extname(file)] ?? "application/octet-stream" });
      createReadStream(file).pipe(res);
      return;
    }
    res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
    res.end(shell);
  });
  return new Promise((resolve) =>
    server.listen(0, "127.0.0.1", () => resolve({ server, origin: `http://127.0.0.1:${server.address().port}` }))
  );
}

async function launchBrowser() {
  const puppeteer = (await import("puppeteer-core")).default;
  let executablePath = process.env.CHROME_PATH;
  let args = ["--no-sandbox"];
  if (!executablePath) {
    if (process.platform === "linux") {
      const chromium = (await import("@sparticuz/chromium")).default;
      executablePath = await chromium.executablePath();
      args = chromium.args;
    } else {
      executablePath = [
        "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
        "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
        "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
        "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
      ].find(existsSync);
      if (!executablePath) throw new Error("no local Chrome/Edge found; set CHROME_PATH");
    }
  }
  return puppeteer.launch({ executablePath, args, headless: process.platform === "linux" ? "shell" : true });
}

/** Runs inside the page: pull metadata, a text mirror of the content, and internal links. */
function extractPage() {
  const root = document.getElementById("root");
  const BLOCK = "h1,h2,h3,h4,h5,h6,p,li,blockquote,figcaption,dt,dd,th,td,summary";
  const SAFE_HREF = /^(\/(?!\/)|https?:\/\/|mailto:|tel:)/;

  const mirror = (el, tag) => {
    const clone = el.cloneNode(true);
    clone.querySelectorAll("svg,script,style,button,input,select,textarea,canvas,video,iframe,img").forEach((n) => n.remove());
    const text = clone.textContent.replace(/\s+/g, " ").trim();
    if (!text) return null;
    for (const n of [clone, ...clone.querySelectorAll("*")]) {
      for (const a of [...n.attributes]) {
        if (!(n.tagName === "A" && a.name === "href" && SAFE_HREF.test(a.value))) n.removeAttribute(a.name);
      }
    }
    // Keep standalone anchors and the destination of linked card headings.
    // The Journal index wraps each heading, summary and date inside one card link.
    if (clone.tagName === "A" && clone.hasAttribute("href")) return `<${tag}>${clone.outerHTML}</${tag}>`;
    const cardHref = /^h[1-6]$/.test(tag) ? el.closest("a[href]")?.getAttribute("href") : null;
    if (cardHref && SAFE_HREF.test(cardHref) && !clone.querySelector("a[href]")) {
      const link = document.createElement("a");
      link.setAttribute("href", cardHref);
      link.append(...clone.childNodes);
      return `<${tag}>${link.outerHTML}</${tag}>`;
    }
    return `<${tag}>${clone.innerHTML.trim()}</${tag}>`;
  };

  const out = [];
  let last = "";
  for (const el of root.querySelectorAll(`${BLOCK},a[href]`)) {
    if (el.closest('[aria-label^="Notifications"]') || !el.checkVisibility()) continue;
    const isAnchor = el.tagName === "A";
    if (isAnchor ? el.closest(BLOCK) : el.querySelector(BLOCK)) continue; // leaf blocks + stray anchors only
    const tag = /^H[1-6]$/.test(el.tagName) ? el.tagName.toLowerCase() : "p";
    const html = mirror(el, tag);
    if (html && html !== last) out.push((last = html));
  }

  const meta = (sel) => document.querySelector(sel)?.getAttribute("content") ?? "";
  return {
    title: document.title,
    description: meta('meta[name="description"]'),
    robots: meta('meta[name="robots"]'),
    type: meta('meta[property="og:type"]'),
    h1: document.querySelector("h1")?.textContent.trim() ?? "",
    schemas: [...document.querySelectorAll('script[data-seo-schema="true"]')].map((s) => s.text),
    links: [...root.querySelectorAll("a[href]")].map((a) => a.getAttribute("href")),
    body: out.join("\n"),
  };
}

async function renderPage(browser, origin, path) {
  const page = await browser.newPage();
  try {
    await page.setViewport({ width: 1280, height: 900 });
    // SEO mirrors are about text and links, not GPU previews; use the accessible static state.
    await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);
    await page.setRequestInterception(true);
    page.on("request", (req) => {
      const heavy = ["image", "media", "font"].includes(req.resourceType()) || /spline\.design/.test(req.url());
      heavy ? req.abort() : req.continue();
    });
    await page.goto(`${origin}${path}`, { waitUntil: "domcontentloaded", timeout: 30000 });
    await page.waitForSelector("h1", { timeout: 20000 });
    await page.waitForNetworkIdle({ idleTime: 500, timeout: 10000 }).catch(() => {});
    // Scroll through the page so in-view-gated sections mount before extraction.
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 600) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 50));
      }
      window.scrollTo(0, 0);
    });
    await new Promise((r) => setTimeout(r, 300));
    return await page.evaluate(extractPage);
  } finally {
    await page.close();
  }
}

function normalizeLink(href) {
  const path = href.split(/[?#]/)[0].replace(/\/+$/, "") || "/";
  if (!path.startsWith("/") || path.startsWith("//") || extname(path) || isPrivate(path)) return null;
  return path;
}

// -------------------------------------------------------------------- main

const shell = readFileSync(join(DIST, "index.html"), "utf8");
if (shell.includes('id="prerender"')) throw new Error("prerender: dist/index.html is already prerendered — run vite build first");
const shellTitle = shell.match(/<title>([\s\S]*?)<\/title>/)?.[1];

/** Title/description for a page that isn't in ROUTES, taken from what it rendered. */
function metaFromRender(path, data) {
  const hasOwnSeo = data.title && data.title !== shellTitle;
  const title = hasOwnSeo ? data.title : `${data.h1 || path}${BRAND_SUFFIX}`;
  const description = data.description || `${data.h1 || title} — PlotArmour.`;
  return { title, description };
}

const rendered = new Map(); // path -> extractPage() result
let browser;
let server;
try {
  let origin;
  ({ server, origin } = await serve(shell));
  browser = await launchBrowser();
  const queue = ROUTES.map((r) => r.path);
  const seen = new Set(queue);
  while (queue.length && rendered.size < MAX_PAGES) {
    const path = queue.shift();
    try {
      const data = await renderPage(browser, origin, path);
      if (data.body.length < 200) console.warn(`prerender: ${path} rendered almost no text (${data.body.length} bytes) — page may have crashed`);
      rendered.set(path, data);
      for (const href of data.links) {
        const next = normalizeLink(href);
        if (next && !seen.has(next)) {
          seen.add(next);
          queue.push(next);
        }
      }
    } catch (err) {
      console.warn(`prerender: render failed for ${path} (${err.message.split("\n")[0]}); using metadata only`);
    }
  }
} catch (err) {
  console.warn(`prerender: headless render unavailable (${err.message.split("\n")[0]}); writing metadata-only pages`);
} finally {
  await browser?.close();
  server?.close();
}

// Final page set: listed routes + rendered discoveries, minus noindex pages (404, unknown roles).
const pages = [];
for (const path of new Set([...ROUTES.map((r) => r.path), ...rendered.keys()])) {
  const data = rendered.get(path);
  if (data?.robots.includes("noindex") || ["/ventures/candor", "/ventures/neki"].includes(path)) continue;
  const { title, description, lastmod, type } = TABLE.get(path) ?? metaFromRender(path, data);
  pages.push({ path, title, description, lastmod, type: type ?? (data?.type || "website"), body: data?.body ?? "", schemas: (data?.schemas ?? []).map((s) => JSON.parse(s)) });
}
const crumbTitle = new Map(pages.map((p) => [p.path, p.title.replace(SUFFIX_RE, "").replace(/ \| .*$/, "")]));

for (const p of pages) {
  const html = pageHtml(shell, { ...p, crumbs: breadcrumbs(p.path, (x) => crumbTitle.get(x)) });
  const outDir = p.path === "/" ? DIST : join(DIST, p.path);
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "index.html"), html);
}

// sitemap.xml — only canonical, indexable URLs. changefreq/priority are ignored by
// Google. Only use dates declared by the published record, never the build date.
const urls = pages.map((p) => `  <url><loc>${esc(urlFor(p.path))}</loc>${p.lastmod ? `<lastmod>${p.lastmod}</lastmod>` : ""}</url>`).join("\n");
writeFileSync(
  join(DIST, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
);

// Separate answer/search access from training directives. Match the four
// training denies already served by Cloudflare to avoid contradictory rules.
const disallow = PRIVATE_PATHS.map((p) => "Disallow: " + p).join("\n");
const SEARCH_BOTS = ["ChatGPT-User", "OAI-SearchBot", "Claude-SearchBot", "Claude-User", "PerplexityBot", "Perplexity-User", "Bingbot"];
const TRAINING_BOTS = ["GPTBot", "ClaudeBot", "Google-Extended", "Applebot-Extended"];
const groups = [
  "User-agent: *\nAllow: /\n" + disallow,
  ...SEARCH_BOTS.map((bot) => "User-agent: " + bot + "\nAllow: /\n" + disallow),
  ...TRAINING_BOTS.map((bot) => "User-agent: " + bot + "\nDisallow: /"),
];
writeFileSync(join(DIST, "robots.txt"), groups.join("\n\n") + "\n\nSitemap: " + SITE + "/sitemap.xml\n");

// llms.txt — plain-language index for LLM/AI-answer-engine crawlers that
// don't render JS or parse sitemaps the way search engines do.
const llmsLines = [
  "# PlotArmour",
  "",
  "> PlotArmour is an India-based Business Acceleration Ecosystem bringing business advisory, technology, people, procurement and commerce together through scoped engagements.",
  "",
  "## What PlotArmour offers",
  "- Keystone: developing business advisory, workforce, procurement and managed operations practice. Site: https://keystone.plotarmour.in/ ; scope and delivery arrangements are agreed case by case.",
  "- Studio: operating project-based digital design, creative and engineering work, including Plotter as guided discovery. Verity: native platform in development; Labs supports scoped demonstrations and implementations. Relay: internal-first exploration of commercial action, no commercial launch. Convoke and Battalion are exploratory.",
  "- Apparel & Merch: custom garments and bulk merchandise. Request a quote through https://merch.plotarmour.in/order.",
  "- Store: separate consumer shopping hub at https://store.plotarmour.in/ and managed storefront enquiries at /launch-a-store. Scope, rights, pricing, stock and fulfilment are agreed before launch.",
  "- Services: eight departments (engineering, enterprise systems, intelligence, automation, creative, commerce, growth, operations), each labelled with how ready it is to deliver: core, project-based, emerging, with partners, with specialists.",
  "- Partner programme: start with what an existing customer would pay for, then build only the technology needed for that offer. The partner keeps its brand, domain, pricing, customers and all sales revenue. PlotArmour charges a subscription based on active customer accounts, with maintenance, support, hosting and integrations scoped separately. Eligible trials last 15 days on one software workflow. Industry programmes are examples, not finished services.",
  "- Work: selected projects (VEDA, PRO1ST and institutional merchandise). Solutions contains example blueprints, not past client projects.",
  "- Contact: WhatsApp +91 87440 69597, or the contact form.",
  "- Buyer guides: learn what factory job records to digitise first and when to use a catalogue, online store or dealer portal. See the Journal.",
  "",
  "## Pages",
  ...pages.map((p) => `- [${p.title}](${urlFor(p.path)}): ${p.description}`),
];
writeFileSync(join(DIST, "llms.txt"), llmsLines.join("\n") + "\n");

console.log(
  `prerender: ${pages.length} routes (${rendered.size} rendered, ${pages.length - rendered.size} metadata-only) + sitemap.xml + robots.txt + llms.txt written to dist/`
);

