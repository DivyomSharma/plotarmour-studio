/**
 * Post-build SEO prerender for the Vite SPA (rendering-model resolution, spec §11).
 *
 * Keeps the client-rendered SPA but writes a static HTML file per public route
 * with that route's <title>, description, canonical, and Open Graph/Twitter tags
 * baked into the initial markup — so crawlers and social unfurlers get correct,
 * unique metadata without a meta-framework migration. Also emits sitemap.xml and
 * robots.txt. Browser-free and deterministic, so it runs anywhere (incl. Vercel).
 *
 * Route list mirrors src/App.tsx + src/content/routes.ts. Keep in sync when
 * adding public routes.
 */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const DIST = join(ROOT, "dist");
const SITE = "https://studio.theplotarmour.xyz";
const OG_IMAGE = `${SITE}/banner.png`;
const NOW = new Date().toISOString().slice(0, 10);

/** path → { title, description }. Descriptions 120–160 chars where practical. */
const ROUTES = [
  { path: "/", title: "PlotArmour Studio", description: "PlotArmour Studio is a venture-building engine — designing, engineering, and launching category-defining operating companies through research and systems.", priority: "1.0" },
  { path: "/about", title: "About · PlotArmour Studio", description: "How PlotArmour Studio works — a research-led, systems-first venture-building engine building real operating companies." },
  { path: "/venture-building", title: "Venture building · PlotArmour Studio", description: "The seven-stage venture-building method, engagement paths, and what an early conversation with PlotArmour Studio commits to." },
  { path: "/ventures", title: "Ventures · PlotArmour Studio", description: "The connected index of PlotArmour Studio operating ventures — Keystone, VEDA, Verity, Convoke — with domain and stage.", priority: "0.9" },
  { path: "/ventures/keystone", title: "Keystone · PlotArmour Studio", description: "Keystone is PlotArmour Studio's enterprise workforce infrastructure: recruitment, deployment, payroll, compliance, EOR, and facility management." },
  { path: "/ventures/veda", title: "VEDA · PlotArmour Studio", description: "VEDA is PlotArmour Studio's production-first manufacturing operating system: planning, quality, inventory, attendance, and dispatch." },
  { path: "/ventures/verity", title: "Verity · PlotArmour Studio", description: "Verity is PlotArmour Studio's operating system for service businesses: field operations, CRM, inspections, dashboards, and reporting." },
  { path: "/ventures/convoke", title: "Convoke · PlotArmour Studio", description: "Convoke is PlotArmour Studio's talent and community infrastructure: events, fellowships, internships, and living portfolios." },
  { path: "/research", title: "Research · PlotArmour Studio", description: "PlotArmour Studio research — evidence-backed papers, field notes, and validation reports with named owners and sources." },
  { path: "/blueprints", title: "Blueprints · PlotArmour Studio", description: "The PlotArmour Studio blueprint library — reusable, implementation-grade systems with architecture, flows, and downloads." },
  { path: "/knowledge", title: "Knowledge · PlotArmour Studio", description: "The PlotArmour Studio knowledge base — playbooks, SOPs, standards, and operating manuals organized by task." },
  { path: "/engineering", title: "Engineering · PlotArmour Studio", description: "A curated doorway into PlotArmour Studio engineering — architecture, platform, standards, and AI systems." },
  { path: "/design-system", title: "Design system · PlotArmour Studio", description: "The PlotArmour Studio design system — foundation tokens, typography, spacing, and motion behind every surface." },
  { path: "/capabilities", title: "Capabilities · PlotArmour Studio", description: "The PlotArmour Studio capability catalogue, filterable by discipline and maturity — a browsable index of what the Studio does." },
  { path: "/solutions", title: "Solutions · PlotArmour Studio", description: "Problem-led PlotArmour Studio solutions — context, outcomes, included systems, and engagement phases." },
  { path: "/services", title: "Services · PlotArmour Studio", description: "Scoped PlotArmour Studio engagement offerings with audience, deliverables, collaboration model, and boundaries." },
  { path: "/experiments", title: "Experiments · PlotArmour Studio", description: "Time-boxed PlotArmour Studio experiments — hypothesis, intended learning, status, and outcomes." },
  { path: "/journal", title: "Journal · PlotArmour Studio", description: "The PlotArmour Studio journal — studio notes, venture updates, and perspectives on building operating companies." },
  { path: "/team", title: "Team · PlotArmour Studio", description: "The operators, designers, and engineers building PlotArmour Studio's operating companies." },
  { path: "/intern", title: "Internship · PlotArmour Studio", description: "Apply to the PlotArmour Studio internship — structured tracks into active builds across AI, product, design, and brand." },
  { path: "/fellowship", title: "Fellowship · PlotArmour Studio", description: "The PlotArmour Studio Fellowship — a work-first builder pathway where you learn by contributing to real ventures." },
  { path: "/fellowship/tracks", title: "Fellowship tracks · PlotArmour Studio", description: "PlotArmour Studio Fellowship tracks — curricula, live projects, mentors, and completion requirements." },
  { path: "/academy", title: "Academy · PlotArmour Studio", description: "The PlotArmour Studio Academy — structured learning pathways, assignments, and progression toward builder work." },
  { path: "/community", title: "Community · PlotArmour Studio", description: "The PlotArmour Studio community — events, office hours, and the wider builder network." },
  { path: "/contact", title: "Contact · PlotArmour Studio", description: "Start a venture or partnership conversation with PlotArmour Studio, or find the talent and program path." },
];

const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Replace/insert a tag matched by a regex; if absent, inject before </head>. */
function upsert(html, regex, replacement) {
  return regex.test(html) ? html.replace(regex, replacement) : html.replace("</head>", `  ${replacement}\n</head>`);
}

function pageHtml(template, { path, title, description }) {
  const url = `${SITE}${path === "/" ? "" : path}`;
  const t = esc(title);
  const d = esc(description);
  let html = template;
  html = upsert(html, /<title>[\s\S]*?<\/title>/, `<title>${t}</title>`);
  html = upsert(html, /<meta name="description"[^>]*>/, `<meta name="description" content="${d}" />`);
  html = upsert(html, /<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${url}" />`);
  html = upsert(html, /<meta property="og:title"[^>]*>/, `<meta property="og:title" content="${t}" />`);
  html = upsert(html, /<meta property="og:description"[^>]*>/, `<meta property="og:description" content="${d}" />`);
  html = upsert(html, /<meta property="og:url"[^>]*>/, `<meta property="og:url" content="${url}" />`);
  html = upsert(html, /<meta property="og:image"[^>]*>/, `<meta property="og:image" content="${OG_IMAGE}" />`);
  html = upsert(html, /<meta name="twitter:title"[^>]*>/, `<meta name="twitter:title" content="${t}" />`);
  html = upsert(html, /<meta name="twitter:description"[^>]*>/, `<meta name="twitter:description" content="${d}" />`);
  html = upsert(html, /<meta name="twitter:image"[^>]*>/, `<meta name="twitter:image" content="${OG_IMAGE}" />`);
  return html;
}

const template = readFileSync(join(DIST, "index.html"), "utf8");

let written = 0;
for (const route of ROUTES) {
  const html = pageHtml(template, route);
  const outDir = route.path === "/" ? DIST : join(DIST, route.path);
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "index.html"), html);
  written++;
}

// sitemap.xml
const urls = ROUTES.map(
  (r) =>
    `  <url><loc>${SITE}${r.path === "/" ? "" : r.path}</loc><lastmod>${NOW}</lastmod><priority>${r.priority ?? "0.7"}</priority></url>`
).join("\n");
writeFileSync(
  join(DIST, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
);

// robots.txt
writeFileSync(join(DIST, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);

console.log(`prerender: ${written} routes + sitemap.xml + robots.txt written to dist/`);
