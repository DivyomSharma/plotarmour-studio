# PlotArmour site upgrade: approved design (2026-11-26, option A)

Goal: visitors can judge PlotArmour's capability from the site. Smooth, distinctive, honest.

## Global rules
- Native scrolling only. No Lenis, no pinning, no scroll scrubbing, no scroll proxy, no intro loader.
- `motion` (`motion/react`, replacing `framer-motion`) owns component state: hover, press, enter, layout.
- GSAP (`gsap`, `@gsap/react`) owns self-contained timelines that play once. Never both on one element.
- Animate transform and opacity. No perpetual loops. `prefers-reduced-motion` renders the final state.
- Prerendered HTML and no-JS output show final content, never zeros or hidden text.
- Dark theme tokens in `src/index.css`; reuse `components/ui/`. UI transitions under 400ms
  (count-up and signature timelines may run longer).
- No invented testimonials, client names, outcomes or claims beyond the figures below.

## Figures (company-reported, confirmed by the owner 2026-11-26)
One data source, used everywhere a figure appears.
- Ecosystem: 400+ clients, 100+ websites, 20+ apps, 200+ business softwares,
  20+ brands powered by the PlotArmour ecosystem.
- Merch and company: 500+ merchandise customers, 50+ regular clients, 20+ institutions,
  15+ tech startups, 100+ interns, 10+ employees.
- Keep a "company-reported cumulative milestones; categories overlap" note.

## Phase 1: trust and speed
- Counters render the real value first, animate from zero only once in view with JS and motion allowed.
- Team sheet fetch: timeout, error state, retry. Leadership never depends on it.
- Remove `CustomCursor`, `SmoothScroll`, `lib/lenis.ts`, the `lenis` dependency and unused starter CSS
  after checking every reference (including `src/app/`).
- Mobile header controls at least 44px.

## Phase 2: numbers and merch
- Two counter groups (ecosystem; merch and company) on the homepage and `/about`.
- Homepage merch section linking to https://merch.plotarmour.in (bulk merch, swag kits, corporate gifting
  for colleges, schools, startups and corporate teams across India), existing product imagery.
- Nav and footer links to the merch site.

## Phase 3: leadership cards (final, after owner review)
- Four leaders only: Divyom, Nakshatra, Shubhankar, Ayushmaan. Rishit and Ujjwal are removed from the site.
- Owner decision: the leaders' own photos, cropped to 4:5, converted to one matched black-and-white tone. Generated robot portraits are not used.
- Name, title and LinkedIn below the picture. No per-role colours, HUD frames, codes or scan lines.
- Entrance: small fan-in settle once. Hover: lift and slight image scale. Press: scale 0.98.

## Phase 4: capability showcase
- Shorter homepage origin timeline.
- Homepage "problem to system to proof" GSAP sequence; `/engineering` delivery trace; work inspector
  using real screenshots only. GSAP lazy-loaded with the sections that use it.

## Phase 5: variety and checks
- Distinct layouts for Services, Solutions, Experiments.
- Privacy and Terms: drafts for owner approval; not routed or linked until approved.
- Build, prerender, desktop and 390px screenshots, reduced-motion pass, bundle size against 876KB baseline.

## Out of scope
Testimonials (until real, permitted quotes arrive), `trailer/`, backend, deploy.
