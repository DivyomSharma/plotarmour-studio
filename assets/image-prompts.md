# PlotArmour image plan

Generated through Pixel Bridge (ChatGPT web, provider `chatgpt`). Draft written 2026-11-13, nothing generated yet.
Slot sizes follow screen-imagery: cover 3:2 stored at 1600 wide, banner 3:1, OG 1200x630, square plate 1:1 at 960.
Everything ships as WebP via `imgtool.py fit`, cover <= 150 KB, banner <= 150 KB.

## Shared style line (repeat in every prompt)

> Editorial studio photography, near-black graphite surfaces (#0A0A0B), warm white highlights (#F4F1EA), one soft key light from upper left, shallow depth of field, fine matte film grain, premium and restrained. No text, no logos, no watermarks, no people, no faces.

## Audit findings that drive the list

| Finding | Evidence | Action |
|---|---|---|
| Home hero still is a deleted file | `public/hero/after.jpg` and `before.jpg` removed in commit e828a7b; `index.html` still preloads `/hero/after.jpg`; live URL returns HTML (soft 404). `HeroLiquidReveal.tsx` is orphaned (home uses Spline) | Remove dead preload, delete or revive component, add `home-hero-backdrop` as poster for the Spline scene |
| Every image is oversized | 0.3 to 1.4 MB each, 3.3 MB mobile page weight, Lighthouse says 2.7 MB savable | Re-export all as WebP at slot sizes |
| Venture art is inconsistent | `assets/ventures/*` mix PNG and JPG, different grades; `candor.png` 1.4 MB | Regenerate as one set, same style line |
| Duplicate and orphan files | `public/battalion.png` equals `assets/logos/battalion.png`; `futureip.png`, `placeholder.svg` unused | Delete after migration |
| Portfolio files in `public/` root | `aryn`, `cavalier`, `diver`, `elev8`, `influencedai`, `plotarmr`, `procession`, `suruchi` used only by `PortfolioSection` | Move to `public/work/`, keep, compress |
| No team portraits, no per-page OG images | Team cards are initials; every page shares `banner.png` | Real photos from you (not generated); OG set below |
| No imagery for the Store arm, origin story, or venture entities Neki, Relay | Not on site yet | New rows below, only if adopted |

## Prompt list

Rows marked (new) need your decision on content first. Rows marked (replace) improve an existing image.

| # | file | where used | aspect | transparent | prompt (after style line) |
|---|------|-----------|--------|-------------|--------|
| 1 | home-hero-backdrop.webp | Home hero poster and Spline fallback | 16:9 | no | Wide empty architectural interior at dusk, polished dark concrete floor, a single tall slot of warm light, large negative space on the left for headline copy. |
| 2 | arm-store.webp | Home, "Two execution arms" Store panel | 3:2 | no | A neatly folded oversized black heavyweight t-shirt and hoodie stack on a graphite plinth, blank fabric, visible stitch detail, cardboard hang tag with no text. |
| 3 | arm-studio.webp | Home, Studio panel | 3:2 | no | A designer's desk seen from above: laptop showing an abstract grey wireframe (no readable text), mechanical pencil, swatch fan, matte black keyboard. |
| 4 | origin-1-commerce.webp | Origin timeline chapter I | 1:1 | no | One black streetwear hoodie hanging on a steel rail, studio backdrop, hard side light. |
| 5 | origin-2-institutions.webp | Chapter II | 1:1 | no | Tall stacks of identical folded navy and black college hoodies on a warehouse pallet, wrapped bundles, clean industrial light. |
| 6 | origin-3-studio.webp | Chapter III | 1:1 | no | Brand identity swatch cards, logo-less business card stock and a ruler fanned on graphite, macro. |
| 7 | origin-4-technology.webp | Chapter IV | 1:1 | no | Close macro of a circuit board with a faint warm glow along one trace, extreme shallow focus. |
| 8 | origin-5-ecosystem.webp | Chapter V | 1:1 | no | Eight small matte spheres of slightly different tints connected by hairline threads on a dark field, like a constellation, top-down. |
| 9 | venture-verity.webp (replace) | Ventures, Home pipeline | 3:2 | no | A tablet with a clean grey operations dashboard (no readable text) leaning on a factory workbench, soft green status light. Accent: cool green. |
| 10 | venture-convoke.webp (replace) | Ventures | 3:2 | no | An empty amphitheatre of lecture seats lit by one beam, suggesting a hackathon about to start. Accent: amber. |
| 11 | venture-candor.webp (replace) | Ventures | 3:2 | no | Two glass speech-bubble forms overlapping on a dark surface, light refracting where they meet. Accent: violet. |
| 12 | venture-battalion.webp (replace) | Ventures | 3:2 | no | A lone chess-like tactical figurine on a dark topographic game map, dramatic rim light. Accent: red. |
| 13 | venture-keystone.webp (replace) | Ventures | 3:2 | no | An architectural keystone stone locked at the top of a stone arch, low angle. Accent: steel blue. |
| 14 | venture-neki.webp (new) | Ventures | 3:2 | no | Two open hands passing a small glowing warm light, hands only, abstract, no faces. Accent: warm coral. |
| 15 | venture-relay.webp (new) | Ventures | 3:2 | no | A phone-sized glass slab emitting chat-bubble silhouettes (no text) in a chain across a dark desk. Accent: mint. |
| 17 | store-hero.webp (new) | Store page banner | 3:1 | no | Warehouse rail of identical black and navy hoodies receding into depth, left third dark and empty. |
| 18 | store-institutional.webp (new) | Store page card | 3:2 | no | Neatly packed cartons of apparel with blank kraft labels beside a folded university-style varsity jacket. |
| 19 | store-gifting.webp (new) | Store page card | 3:2 | no | An onboarding gift box open on a table: black tee, notebook, bottle, blank card. |
| 20 | work-institutional.webp (new) | Work index | 3:2 | no | Row of identical plain sweatshirts on hangers at a print-shop, screen-print frame in soft focus behind. |
| 21 | program-internship.webp (replace) | Intern page, home programs | 3:2 | no | An empty shared desk with two monitors, notebook and one lit lamp, early morning. |
| 22 | program-fellowship.webp (replace) | Fellowship page | 3:2 | no | A workbench with a half-built prototype, tools laid in a neat grid, warm lamp. |
| 23 | empty-404.webp | 404 and empty states | 1:1 | yes | A single brass key lying alone, slight shadow below. Transparent background. |
| 24 to 28 | og-home, og-team, og-ventures, og-intern, og-fellowship.png | per-page Open Graph | 1.91:1 | no | One abstract hero image per page from rows above, left half dark and empty (title is added in code, not baked in). |

Real photos required (not generated): four Founders' Office portraits (Divyom, Nakshatra, Shubhankar, Ayushmaan), plus Rishit and Ujjwal if shown.

Count: 28 images at about 60 seconds each, roughly 30 minutes plus review.

## Status (2026-11-13)

All 23 generated images kept; sources in `assets/generated/*.png`, web copies in `public/images/*.webp` (22–70 KB).
Share images are crops, not generations: `public/og/{home,ventures,team,intern,fellowship,store}.jpg` (1200x630).

| # | file | status | wired into |
|---|------|--------|-----------|
| 1 | home-hero-backdrop | kept | HomeHero backdrop, index.html preload, og/home |
| 2–3 | arm-store, arm-studio | kept | ExecutionArms; arm-studio also og/team |
| 4–8 | origin-1..5 | kept (origin-2: picked first of two variants) | OriginTimeline plates; origin-5 also og/ventures |
| 9–16 | venture-* (8) | kept; battalion flagged (figure holds a rifle) | `src/content/ventureCovers.ts`: VentureUniverse, Ventures index, Work, VentureDetail |
| 17–19 | store-hero, store-institutional, store-gifting | kept | Store page |
| 20 | work-institutional | kept | Work page, Store card |
| 21–22 | program-internship, program-fellowship | kept | Intern and Fellowship pages; og/intern, og/fellowship |
| 23 | empty-404 | kept, real alpha (83% clear) | NotFound |

Process note: open a fresh ChatGPT chat before each generation, or Pixel Bridge can capture earlier images from the same chat.

## Leadership portraits (2026-11-26)

The cards use the leaders' own photos in black and white (`public/images/leadership/`). Generated robot portraits were
rejected and deleted.

## Work blueprint covers (2026-12-01)

28 covers, generated as seven 2x2 sheets (`assets/generated/work-covers/`), cropped to 768x512 in `public/images/work/`. Illustrations, not product screenshots.

Sheets 8 to 14 (2026-12-01) add 28 more covers for the department blueprints, same method.
