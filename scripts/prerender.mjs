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
const SITE = "https://studio.plotarmour.in";
const OG_IMAGE = `${SITE}/banner.png`;
const NOW = new Date().toISOString().slice(0, 10);

/** path → { title, description }. Descriptions 120–160 chars where practical. */
const ROUTES = [
  { path: "/", title: "PlotArmour Studio", description: "PlotArmour Studio is a venture-building engine — designing, engineering, and launching category-defining operating companies through research and systems.", priority: "1.0" },
  { path: "/about", title: "About · PlotArmour Studio", description: "How PlotArmour Studio works — a research-led, systems-first venture-building engine building real operating companies." },
  { path: "/venture-building", title: "Venture building · PlotArmour Studio", description: "The seven-stage venture-building method, engagement paths, and what an early conversation with PlotArmour Studio commits to." },
  { path: "/ventures", title: "Ventures · PlotArmour Studio", description: "The connected index of PlotArmour Studio operating ventures — Convoke, Keystone, Verity, Candor, Battalion — with domain and stage.", priority: "0.9" },
  { path: "/ventures/convoke", title: "Convoke · PlotArmour Studio", description: "Convoke is PlotArmour Studio's talent and community infrastructure: events, hackathons, internships, fellowships, and an opportunity marketplace." },
  { path: "/ventures/keystone", title: "Keystone · PlotArmour Studio", description: "Keystone is PlotArmour Studio's enterprise workforce infrastructure: acquisition, deployment, payroll, compliance, EOR, and facility management." },
  { path: "/ventures/verity", title: "Verity · PlotArmour Studio", description: "Verity is PlotArmour Studio's enterprise operations platform: CRM, workforce, workflows, inventory, quality, and analytics, configured per industry." },
  { path: "/ventures/candor", title: "Candor · PlotArmour Studio", description: "Candor is PlotArmour Studio's conversation-first AI product — natural interaction and personalization over traditional productivity interfaces." },
  { path: "/ventures/battalion", title: "Battalion · PlotArmour Studio", description: "Battalion is PlotArmour Studio's gaming venture — original interactive IP across multiplayer, competitive, and story-driven experiences." },
  { path: "/work", title: "Work · PlotArmour Studio", description: "Selected client work and built ventures of PlotArmour Studio — brand, design, engineering, growth, and AI automation.", priority: "0.9" },
  { path: "/work/pro1st", title: "PRO1ST · PlotArmour Studio", description: "PRO1ST case study — a physical-digital streetwear experience with custom brand identity, e-commerce, QR verification tags, and marketing systems by PlotArmour Studio." },
  { path: "/work/veda", title: "VEDA Case Study · PlotArmour Studio", description: "PlotArmour Studio's case study for VEDA — a mobile-first factory quality and operations PWA built for Carxen, replacing paper QC for an automotive seat-cover manufacturer." },
  { path: "/engineering", title: "Engineering · PlotArmour Studio", description: "How PlotArmour Studio engineers software — the products we build, frontend and systems capability, our engineering method, and the standards every surface is held to." },
  { path: "/design-system", title: "Design system · PlotArmour Studio", description: "The PlotArmour Studio design system — foundation tokens, typography, spacing, and motion behind every surface." },
  { path: "/capabilities", title: "Capabilities · PlotArmour Studio", description: "The PlotArmour Studio capability catalogue, filterable by discipline and maturity — a browsable index of what the Studio does." },
  { path: "/solutions", title: "Solutions · PlotArmour Studio", description: "Problem-led PlotArmour Studio solutions — context, outcomes, included systems, and engagement phases." },
  { path: "/services", title: "Services · PlotArmour Studio", description: "Scoped PlotArmour Studio engagement offerings with audience, deliverables, collaboration model, and boundaries." },
  { path: "/experiments", title: "Experiments · PlotArmour Studio", description: "Time-boxed PlotArmour Studio experiments — hypothesis, intended learning, status, and outcomes." },
  { path: "/journal", title: "Journal · PlotArmour Studio", description: "The PlotArmour Studio journal — studio notes, venture updates, and perspectives on building operating companies." },
  { path: "/journal/how-we-structure-a-new-venture", title: "How we structure a new venture · PlotArmour Studio", description: "The seven-stage method behind every PlotArmour Studio venture — the question each stage answers, its output, and the gate that decides whether it continues." },
  { path: "/team", title: "Team · PlotArmour Studio", description: "The operators, designers, and engineers building PlotArmour Studio's operating companies." },
  { path: "/intern", title: "Internship · PlotArmour Studio", description: "Apply to the PlotArmour Studio internship — structured tracks into active builds across AI, product, design, and brand." },
  { path: "/fellowship", title: "Fellowship · PlotArmour Studio", description: "The PlotArmour Studio Fellowship — a work-first builder pathway where you learn by contributing to real ventures. Waitlist open.", priority: "0.9" },
  { path: "/fellowship/tracks", title: "Fellowship tracks · PlotArmour Studio", description: "PlotArmour Studio Fellowship tracks — curricula, live projects, mentors, and completion requirements." },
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

  const pageSchema = `<script type="application/ld+json" data-prerender-schema="true">${JSON.stringify({
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: title,
    description,
    isPartOf: { "@id": `${SITE}/#website` },
    about: { "@id": `${SITE}/#org` },
  })}</script>`;
  html = html.replace(/<script type="application\/ld\+json" data-prerender-schema="true">[\s\S]*?<\/script>/, "");
  html = html.replace("</head>", `  ${pageSchema}\n</head>`);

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
    `  <url><loc>${SITE}${r.path === "/" ? "" : r.path}</loc><lastmod>${NOW}</lastmod><changefreq>weekly</changefreq><priority>${r.priority ?? "0.7"}</priority></url>`
).join("\n");
writeFileSync(
  join(DIST, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
);

// robots.txt — private/auth-gated paths blocked; general crawlers and the
// major AI-answer-engine bots explicitly allowed so the site is sourceable.
const PRIVATE_PATHS = ["/admin", "/dashboard", "/auth", "/handbook-outreach", "/handbook-pm", "/intern/agreement"];
const disallow = PRIVATE_PATHS.map((p) => `Disallow: ${p}`).join("\n");
const AI_BOTS = ["GPTBot", "ChatGPT-User", "OAI-SearchBot", "ClaudeBot", "anthropic-ai", "PerplexityBot", "Google-Extended", "Applebot-Extended"];
const aiBotBlocks = AI_BOTS.map((bot) => `User-agent: ${bot}\nAllow: /\n${disallow}\n`).join("\n");
writeFileSync(
  join(DIST, "robots.txt"),
  `User-agent: *\nAllow: /\n${disallow}\n\n${aiBotBlocks}\nSitemap: ${SITE}/sitemap.xml\n`
);

// llms.txt — plain-language index for LLM/AI-answer-engine crawlers that
// don't render JS or parse sitemaps the way search engines do.
const llmsLines = [
  "# PlotArmour Studio",
  "",
  "> Venture-building engine — designing, engineering, and launching category-defining operating companies through research and systems.",
  "",
  "## Pages",
  ...ROUTES.map((r) => `- [${r.title}](${SITE}${r.path === "/" ? "" : r.path}): ${r.description}`),
];
writeFileSync(join(DIST, "llms.txt"), llmsLines.join("\n") + "\n");

console.log(`prerender: ${written} routes + sitemap.xml + robots.txt written to dist/`);
