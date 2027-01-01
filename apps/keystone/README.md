# Keystone by PlotArmour
Independent landing page prepared for `keystone.plotarmour.in`. This is a public-facing informational surface for review, **not an installed or operational PWA**, and not an assertion of established client work or regulated service capacity. The website is dependency-free and requires no build.

## Review and host
- Run locally from this directory: `python -m http.server 8719 --directory site`. Open http://127.0.0.1:8719/ (do not send a real enquiry in tests).
- In a dedicated Cloudflare Pages project: root directory `apps/keystone/site`, framework preset None, no build command, build output directory `.`. Or upload the `site/` directory as static assets. `_headers` contains security and asset-cache headers.
- In a dedicated Vercel project: select the same repo and `apps/keystone/site` as root directory. Framework Other/None, no install/build step, output directory `.`. `vercel.json` describes independent static-host headers.
- Do **not** change the parent PlotArmour project root, routes, domains, custom-domain assignment or billing. Add `keystone.plotarmour.in` to the separate project only after owner approval and access verification. Apply the host-issued DNS instructions only then; check HTTPS and canonical URL.
- Keep the existing PlotArmour homepage and routing unchanged. Add a parent-site Keystone entry/link in a separate approved parent-site update.
- Static HTML is indexable after publish: canonical and OG metadata, 1200×630 social image, favicon, sitemap/robots, semantic landmarks and local fonts (OFL notices bundled).

## Contact and privacy
The public business enquiry address comes from the parent repo's `src/content/contact.ts`: `theplotarmour@gmail.com`. Direct email and parent contact form are alternative routes. "Prepare email draft" builds a local mailto link and optional copyable preview; nothing is automatically transmitted, no backend or fake confirmation, no analytics/storage, and no automatic email opening. The user must actively choose to open/send. Sensitive records are discouraged. Native HTML validation and script checks gate the draft. Parent form delivery was not tested; real contact is outside this review.

## PWA path (later phase)
`site/manifest.webmanifest`, scoped start URL /, standalone display preference and mask-safe local icons establish the brand/URL boundary. No service worker, offline app logic, authenticated dashboard, login, payment, vendor data or functional PWA readiness claim today. Next: validate actual roles and one funded operational workflow, decide client/vendor auth and permissions, define system of record and API, then introduce an independent application shell/router and offline strategy for public pages/drafts with explicit sync rules. Never cache sensitive/customer data or permit offline authoritative records to silently conflict. Add service-worker version/update behavior only after acceptance; verify installation on actual Android/iOS devices and recoveries.

## Acceptance evidence
- `python static-check.py` checks markup, paths, metadata, enquiry focus mapping, security configuration, assets and icons. Dependencies: Python lxml and Pillow.
- `node interaction-check.cjs` runs application handlers against controlled mocked DOM objects. It checks menu, selection, validation, encoded mailto, draft reset/clipboard behavior; **not a browser test**.
- `node --check site/app.js` validates JS syntax.
- `python verify.py` provides the real Playwright Chromium script, with synthetic inputs only and no external submissions. It covers 1440, 1024, 768, 390, 360 and 320 px viewports, sticky navigation, mobile menu, native disclosures, invalid input, generated mailto, copy, no persistence/network and no-JS fallback. Install Playwright and its browser on a normal dev machine first. On this runner, the Chromium executable was missing, download returned HTTP 403, and the cloud browser could not reach the local server. **Desktop/mobile visual and real browser acceptance remain open; do not treat the test script as a pass.**
- A standalone offline review HTML can be generated separately for design approval (same HTML, inline CSS/JS and font data); review build source remains the `site/` directory.
- No production deploy, DNS, parent app, existing customer data, external enquiry or repository main-branch change was made.
