# PlotArmour company front door — 1 January 2027

## Decision
The main site should read as a Business Acceleration Ecosystem, not an agency portfolio or a product-stage dashboard. Preserve the existing logo, dark editorial design system, typography and hero/robot exactly. Treat the corporate homepage as an editorial story, not a grid of interchangeable products.

## Visual and information hierarchy
1. Existing hero unchanged; separate architectural hero work is outside this branch.
2. Introduce one hypothetical established manufacturing business preparing for its next phase. The map immediately gives direct jump links to all six core capability families. Each receives a full-width chapter: Keystone (direction, workforce, procurement and managed operations); Studio (design/engineering with Plotter discovery); Verity (operational system; native and Labs paths clearly distinguished); Relay (internal-first commercial action); Merch (physical products quoted against scope); Store (managed commerce distinct from shopping).
3. Label the example as illustrative, not a client or a mandatory package. Each chapter has readable (non-WebGL) text, actual readiness, action link and a small conceptual process sequence. No invented screenshots, performance metrics, client logos, cross-product interoperability or availability.
4. Give a separate fast path for a business inflection point or a specific product/service purchase. A factory owner reaches Verity demo; apparel buyer reaches quote; artist reaches managed store; CA/channel partner reaches Partnerships.
5. Client evidence remains the existing VEDA and PRO1ST components and their case-study routes, not illustrative data. Convoke and Battalion remain short exploratory entries, separate from core journeys.
6. Retain founder and contact sections. Long company story and programmes stay accessible through their existing pages. Header Ecosystem disclosure opens all six entries; mobile exposes direct links without accordion. Footer and /ventures draw from the same typed portfolio list.
7. Routes stay compatible. /store remains corporate bulk Merch, /launch-a-store managed service, store.plotarmour.in shopping; keystone.plotarmour.in is live informational. Preserve auth, API, redirect, noindex, CSS and all hero/Spline sources.

## Data contract
src/content/ecosystem.ts exports ECOSYSTEM, CORE_ECOSYSTEM and EMERGING_ECOSYSTEM. Stable IDs: keystone, studio, verity, relay, merch, store, convoke, battalion. Each core entry provides role, readiness, focus, internal href, primary/secondary labelled routes and story objects with headline/example/process steps. Future 3D visual components may read these IDs; the HTML journey is the accessible and crawlable primary content. No changes to that hero implementation in this branch.

## Verification
Current public destinations independently opened without form submission: Keystone, Verity demo, Merch quote, Store shopping, managed launch and Partnerships. Keystone intake prefilled correct. Corrected apparel intent mismatch (the enum now matches the visible Merch label). Existing main source pinned before drafting. Full branch build and rendered responsive tests require authenticated private checkout/preview; no production or standalone Keystone change is authorised here.

Draft checks: TypeScript 5.9 transpile syntax passed all 10 changed TS/TSX/MJS modules; static checks confirmed six core entries, six chapter objects, two exploratory entries, shared registry use, unchanged hero and routing, known direct CTAs and corrected bulk intent label. This is syntax/source verification, not a dependency-aware full build or deployed responsive acceptance.
