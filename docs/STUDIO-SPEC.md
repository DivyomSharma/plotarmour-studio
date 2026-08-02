# PlotArmour Studio v2 — Build Spec & Architecture Sheet

**This is the single source of truth for builders.** It compresses the master PRD
(`docs/plotarmour-studio-v2-prd.md`) into build-ready decisions. Read this instead of the raw docs.

> Source note: the 110 files under `docs/studio-v2/**` and the `docs/00-`…`07-*.md` root files are
> auto-generated boilerplate (identical 90-item "define the requirement" template) — **zero concrete
> rules beyond the PRD**. Do not mine them. The PRD is authoritative. Fellowship (`Fellowship/docs/**`)
> is a **separate product** — see §12.

---

## 1. Product in one paragraph

PlotArmour Studio is a venture-building engine presented as a public operating record of how the team
researches, designs, engineers, launches, and compounds category-defining companies. It is a connected
ecosystem site (not an agency portfolio, incubator directory, or course catalogue) built around four
operating ventures — **Keystone, VEDA, Verity, Convoke** — plus shared capability layers (Research/Design/
Engineering Labs, Blueprint Library, Knowledge Base). **Three ideas a first visit must convey:** (1) the
Studio is building a connected set of *real* operating companies; (2) it has a *repeatable method*, visible
artefacts, and a high execution bar; (3) any visitor — venture evaluator, prospective partner, program
applicant, or knowledge seeker — can find their relevant entry point without a call.

---

## 2. Non-negotiable principles & decision hierarchy

**Decision hierarchy (resolve conflicts top-down):**
1. Safety, legal, privacy, accessibility.
2. Truthfulness of venture status, research, and claims.
3. Core user task completion.
4. Content clarity & information architecture.
5. Performance & technical resilience.
6. Brand expression & visual novelty.

**Brand pillars:** Research before execution · Systems over services · Companies not campaigns ·
Documentation is product · Operational elegance.

**Hard rules:** No route ships blank or as generic 404 — every route has owner, purpose, primary action,
published-state behavior. No fabricated ventures/metrics/dates/customers. Accent color is semantic, never
decorative. Truthful CTAs (never imply an application is open when it isn't). AI output is never a primary
source. Slugs immutable post-publish (redirect-backed migration only); archive, don't delete.

**Phase-1 non-goals:** public social/comments feed · external PM software · exposing confidential financials/
source/client data · AI-authored research without human owner+method · commerce checkout/merch · bespoke
capability pages before the content system exists.

---

## 3. Design system contract (NORMATIVE — copy these exact values)

> ⚠️ **Gap:** current `tailwind.config.ts` uses generic shadcn HSL tokens + a `grey` scale + `Chakra Petch`.
> This does NOT match the spec below. The token layer and fonts must be replaced/extended as slice 1.

### Color tokens

| Token | Value | Role |
| --- | --- | --- |
| `--surface-0` | `#050505` | Primary background |
| `--surface-1` | `#0D0D0D` | Elevated background |
| `--surface-2` | `#1A1A1A` | Dividers, selected controls |
| `--ink` | `#FAFAFA` | Primary text |
| `--muted` | `#A1A1A1` | Secondary text (verify contrast in context) |
| `--research` | `#2563EB` | Research & validation |
| `--engineering` | `#22C55E` | Engineering & infrastructure |
| `--ai` | `#A855F7` | AI systems |
| `--experiments` | `#F97316` | Experiments / early-stage |
| `--journal` | `#E11D48` | Editorial updates |
| `--operations` | `#FACC15` | Operating systems & scale |

Dark by default. Accent = semantic only. Contrast must meet WCAG AA: 4.5:1 normal text, 3:1 large text/UI
boundaries. Every status/stage/accent must carry textual meaning independent of color.

### Typography

| Role | Family | Rules |
| --- | --- | --- |
| Display/headlines | **Inter Tight** | tracking no tighter than `-0.04em` |
| Body/UI | **Inter** | body copy ≤ **75ch** |
| Metadata/data/code | **JetBrains Mono** | IDs, timestamps, stages, tables; uppercase+tracked ok, not a crutch |

### Spacing, containers, radii

- **Spacing scale (px):** `4, 8, 12, 16, 24, 32, 48, 64, 96, 128`.
- **Containers:** narrow reading `680–760px` · standard `1120–1240px` · wide system canvas `1440px` max, with safe side padding.
- **Radii:** small only, **max 16px**. No heavy shadows, gradient text, decorative grids, glass effects.

### Motion tokens

- Durations: **fast 160ms · standard 240ms · slow 420ms**. Ease-out for entrances/standard interactions.
- Prefer opacity/transform over animating layout. Motion conveys system state, not decoration.
- **Reduced motion (`prefers-reduced-motion`):** replace moving diagrams with static state, remove parallax,
  reduce transitions to 0–100ms, **hide no information**. No content depends on an animation completing.

### Breakpoints (behavior-driven)

compact `<640px` · medium `640–1023px` · wide `≥1024px`. Test at 320/375/768/1024/1280/1440.
Touch targets ≥ 44×44px. No page-level horizontal scroll. Hover-only affordances need tap/keyboard equivalents.

---

## 4. Information architecture

**Legend:** ✅ exists today · 🔲 unbuilt. Current live routes: `/` , `/intern` , `/team` (+ NotFound catch-all).
Note: PRD IA uses `/internship` & `/team/[member]`; codebase currently has `/intern` (reconcile — redirect
`/intern`→`/internship`, keep `/team`).

### Public routes

| Route | Purpose | Primary action | State |
| --- | --- | --- | --- |
| `/` | Thesis, live ecosystem, proof, entry points | Explore the ecosystem | ✅ (agency-style, must rebuild to OS control-room) |
| `/about` | Story, philosophy, model, principles | Explore venture building | 🔲 |
| `/venture-building` | End-to-end method + engagement paths | Start a conversation | 🔲 |
| `/ventures` | Venture index w/ domain+stage filters | Open a venture | 🔲 |
| `/ventures/[slug]` | Venture profile (see §6) | Explore documentation | 🔲 |
| `/research` | Research index, categories, search | Read research | 🔲 |
| `/research/[slug]` | Reading-mode paper, refs, versions | Download / cite | 🔲 |
| `/blueprints` + `/[slug]` | Reusable systems + templates | Open / download blueprint | 🔲 |
| `/knowledge` | Playbooks, SOPs, guides, policies, standards | Browse knowledge | 🔲 |
| `/engineering` | Architecture, platform, standards, AI stack | Read engineering docs | 🔲 |
| `/design-system` | Tokens, components, a11y, usage | View components | 🔲 |
| `/capabilities` | Capability catalogue by discipline | Find a capability | 🔲 |
| `/solutions` | Problem-led paths for buyers/partners | Explore a solution | 🔲 |
| `/services` | Scoped engagement offerings | Start a conversation | 🔲 |
| `/experiments` | Time-boxed experiments | View an experiment | 🔲 |
| `/journal` | Updates, essays, venture notes | Read the journal | 🔲 |
| `/team` | Editorial roster + responsibility map | Meet the team | ✅ |
| `/team/[member]` | Person profile (see §6) | Connect / read work | 🔲 |
| `/internship` | Tracks, criteria, application | Apply | ✅ as `/intern` (rename) |
| `/fellowship` + `/fellowship/tracks` | Fellowship overview + track curricula | Explore / select track | 🔲 |
| `/academy` | Learning pathways, assignments | Start learning | 🔲 |
| `/community` | Events, office hours, Discord | Join community | 🔲 |

### Authenticated routes (Phase 3)

`/dashboard` · `/dashboard/{projects,tasks,learning,certificates,settings}` (builder) ·
`/admin` · `/admin/{applications,projects,tracks,courses,announcements,analytics,certificates}` (role-gated).
All unbuilt. Server-side authorization required — never UI-only gating.

### Navigation groups (header, ≤80px after scroll, sticky after first scroll threshold)

| Group | Contents | Behaviour |
| --- | --- | --- |
| Studio | About, Venture Building, Team, Journal | Mega-menu, one-sentence blurb + featured link |
| Ecosystem | Ventures, Research, Blueprints, Knowledge, Engineering | System menu; counts/status only when data is accurate |
| Programs | Internship, Fellowship, Academy, Community | Program links + application status where available |
| Explore | Search, Capabilities, Solutions, Experiments, Design System | Command-palette discovery panel |

Context-aware primary CTA: "Build with us" (strategic) · "Apply now" (open cycle only) · "Explore the
Studio" (entry). Mobile = full-height focus-trapped dialog, Escape closes + returns focus, accordion groups,
no hover-only destinations.

### Search / discovery

Global header + `⌘/Ctrl+K` + labelled mobile action. Indexes **published** ventures, research, blueprints,
knowledge, journal, programs, people, capabilities. Results after **2 chars**, debounce **150–250ms**.
Keyboard: ↑/↓ select, Enter open, Esc close, Tab → filters/clear. Results show type, title, excerpt, route,
updated date, matched terms. Tolerant of case/punctuation/plurals/aliases. **Never index private/draft/
restricted.** Empty states suggest, never blame.

### Breadcrumbs / related content

Breadcrumbs on every route below a top-level index. Long-form: sticky desktop TOC + mobile "On this page".
Every detail page ends with **3–5 taxonomy-selected** related items (same venture / shared capability /
dependency / author / subject) — never a random feed. Footer carries compact ecosystem map + all route
groups + legal/social + newsletter consent + year + status line.

---

## 5. Content / data model

**Content is modeled independently of layout.** An entity must be reusable across index, detail, search,
sitemap, related-content, and metadata views without new templates.

### Universal fields (all publishable entities)

`id`, `slug`, `title|name`, `summary`, `status`, `ownerId`, `visibility`, `createdAt`, `updatedAt`,
`publishedAt`, `archivedAt`, `seoTitle`, `seoDescription`, `canonicalPath`, `tags`, `relatedContentIds`.

- `slug`: lowercase, hyphenated, unique per type, immutable post-publish (redirect-backed migration only).
- `summary`: 80–240 chars, independently understandable.
- `status`: from the entity's controlled vocabulary — never free text.
- `ownerId`: an active internal owner, never a generic team label.
- `visibility` ∈ `public | unlisted | authenticated | restricted | draft | archived`.
- `seoTitle` 20–60 chars · `seoDescription` 120–160 chars (no brand-term padding).
- Dates: **ISO 8601**, stored with timezone, displayed in user locale.

### Entities & required fields

| Entity | Required fields | Notes |
| --- | --- | --- |
| **Venture** | `slug, name, domain, status, stage, summary, owner, relatedIds, updatedAt` | `stage` ∈ idea/research/validation/build/launch/scale/paused/archived; `statusNote` mandatory for paused/archived; `externalUrl` HTTPS + labelled external; cannot be `live` without a public-availability statement or documented private reason |
| **Research paper** | `slug, title, abstract, authors, category, version, publishedAt, references, body` | named owner + reviewer; citations near claims; methodology required or stated as limitation |
| **Blueprint** | `slug, title, summary, version, maturity, dependencies, downloads, owner` | maturity ∈ concept/experimental/validated/maintained/superseded/archived |
| **Knowledge entry** | `slug, type, title, owner, status, updatedAt, body` | type ∈ playbook/SOP/guide/template/policy/standard/operating-manual |
| **Person** | `slug, name, role, responsibilities, timeline, workIds, links` | **PII** — publish only w/ consent; never expose private email/phone |
| **Program** | `slug, type, status, tracks, timeline, criteria, applicationUrl` | shared status module (see §6 Programs) |
| **Update** | `id, targetType, targetId, date, version, summary, author` | chronological, versioned, stable permalink |

**Controlled vocabularies.** Venture/lifecycle status: `research, validation, building, live, scaling,
paused, archived`. Task state: `not started, in progress, blocked, in review, changes requested, complete,
cancelled`. Program cycle: `not announced, applications open, review in progress, cohort active, closed,
waitlist`. Publishing: `draft → in review → approved → scheduled/published → archived`.

**Claims governance.** Every significant claim carries a source class: `first-party evidence | external
source | customer-approved case evidence | hypothesis | editorial perspective`. Performance/outcome/
market-size/compliance/security/AI claims require review before publish.

---

## 6. Per-surface contracts (compressed)

**Home — "PlotArmour OS Control Room."** *Purpose:* prove connected real companies + method + entry points.
*Parts:* (1) Hero — mark/wordmark, "Venture building engine" headline, mission statement, compact verified
metadata (founded, region, status), CTAs "Explore the ecosystem" + "Build with PlotArmour", ecosystem
diagram = Studio center + 6 nodes (Research/Design/Engineering Labs, Ventures, Blueprint Library, Knowledge
Base) **with a semantic ordered-list equivalent** (lines/orbits decorative); (2) Venture pipeline
`Idea→Research→Validation→Build→Launch→Scale`, each venture one stage + plain status + last update + link,
no fabricated future names; (3) Method — 7 stages `Research→Strategy→Design→Engineering→Validation→Launch→
Scale`, each openable (question/inputs/activities/outputs/gate+owner/blueprint link), readable without
interaction; (4) Selected evidence — 3–6 maintained artefacts (type/title/value/owner/updated/availability);
(5) Programs + dual contact paths (venture vs talent, separate data + consent). *PRD optional flourish:* intro
loader `000→100`/1300ms, liquid canvas reveal (brushRadius 143, decay .016), live clock chip — all **must
respect reduced-motion and never block LCP** (decision hierarchy #5–6 subordinate to a11y/perf).

**Venture index (`/ventures`).** *Filters:* domain, stage, status, system area, public availability.
*Sort:* Studio priority → latest meaningful update. *Record:* name+mark, domain, one-sentence thesis, explicit
stage+status text (not color), one problem frame, system role, last-update date+link. *CTA:* "Open venture."

**Venture detail (`/ventures/[slug]`).** Anchor nav (omit sections without public material): Overview,
Problem, Research, Market, Roadmap, Architecture, Product & Brand, Updates, Documentation. Overview states
availability (available/in-dev/researching/invite-only). Problem in customer language + workaround + cost of
inaction + non-scope; evidence attributed or labelled hypothesis. Research/Market: findings, sources,
disconfirming evidence, assumptions; no invented market size. Roadmap: **Now/Next/Later**, each milestone
outcome+window+dependency+confidence+state; decision records date/rationale/alternatives/owner/review-trigger;
confidential = omitted not alluded. Architecture: system boundaries, services, integrations, data
classification, reliability/observability/security at public level — **no secrets/private endpoints**.
Updates: chronological, versioned, permalinked.

**Research (`/research` + `[slug]`).** Types: research paper, field note, market map, validation report,
dataset note. Index: featured item, category filters, topic/venture tags, author filter, latest-updated sort,
text search, result count, methodology link, no-results state; superseded excluded by default but filterable.
Detail metadata: type, author, reviewer, first-published, last-revised, semver, reading time, source
disclosure, license/download. Body: abstract, context, question, method, findings, implications, limitations,
references, version history, related work. Provide plain-text citation + copy action. Reading mode: responsive
type, non-blocking progress, TOC, citation links, share/print, downloads, 200% zoom without horizontal scroll
(labelled scrollable data tables excepted).

**Blueprints (`/blueprints` + `[slug]`).** Index exposes maturity, system domain, format, compatibility,
maintenance status. Detail template: what it solves + when · scope/non-scope/audience/prereqs · system
diagram · core components · flows (inputs/outputs/failure paths) · dependencies/constraints · implementation
steps + verification checklist · downloads (license, version, file type, size, checksum) · changelog/owner/
maintenance/successor. **Distinguish read-online / copy-template / download-package up front** — never let a
user discover a download is unavailable after starting. Access-gated blueprints explain eligibility + what's
public.

**Knowledge (`/knowledge`).** Landing organized by task ("Start a venture", "Run a discovery", "Design a
system", "Ship an interface", "Operate a project", "Learn a discipline") + direct type filter. Each entry:
owner, approver (where applicable), audience, applicability, review date, status, feedback route. Policies/
standards: effective date + change summary.

**Engineering / Design System.** Engineering = curated doorway (architecture, platform decisions, standards,
CI/CD, AI stack, open source) — no internal topology/vulnerabilities. Design system = foundations, components,
patterns, a11y rules; each component example needs usage guidance, variants, do/don't, keyboard behavior,
associated tokens.

**Capabilities / Solutions / Services / Experiments.** Capabilities = browsable internal vocabulary,
URL-addressable filters, result count + selection summary + visible "clear all". Solutions = problem-led
buyer groupings (context, outcome, included systems, phases, evidence, dependencies, exclusions, CTA); no
promised dates/prices/results without approved evidence. Services = scoped commercial offers only where
intentionally offered (audience, problem, partner inputs, deliverables, model, cadence, boundaries, enquiry).
Keep the three distinct in heading/metadata/CTA. Experiments = time-boxed (hypothesis, owner, start, intended
learning, status, evidence, end condition); archived keeps outcome + "what changed."

**Programs (internship/fellowship/academy/community).** Shared status module — cycle ∈ `not announced |
applications open | review in progress | cohort active | closed | waitlist` with visible timestamp; form
enabled only for `applications open`/`waitlist`. Each answers: who for / commitment / what you make-or-learn /
support / assessment / what happens at end / data collected. Internship tracks: AI Content Creation, Web Dev,
UI/UX & Graphic Design, Digital Brand & Experience, R&D, Business Marketing Ops. Fellowship track pages:
thesis, prereqs, curriculum, live projects, artefacts, mentors, office hours, peer expectations, assessment,
completion + certificate (issuance standard, verification, revocation). Track pages independently indexable.

**Team (`/team` + `[member]`).** Editorial roster (not card grid) with editor-approved group statement +
filters (discipline/venture/contribution). Profile: identity/role, current responsibilities, timeline,
ventures/systems, authored work, artefacts, skills, permitted connection path. Photos only w/ rights+consent;
else consistent identity treatment. **Never expose private contact by default.**

**Dashboard (builder, Phase 3).** Home = 4 ordered regions: **Now** (current assignment, next milestone,
date, owner) · **Needs action** · **Learning** · **Updates**. No filler tiles; if no active project, explain
state + next action. Projects: goal, scope, owner, contributors, milestones, evidence, related docs, activity.
Tasks: title, context, assignee, reviewer, state, priority, target date, acceptance criteria, attachments,
audit. Task transitions gated (see §5 vocab; e.g. In progress→In review requires evidence + criteria
addressed). Learning progress from real completion events. Certificates issued only after all requirements +
authorized approval. Notifications categorized; critical policy/access notices non-disableable.

**Admin (Phase 3).** Application queue (saved filters, status, track, cycle, reviewer, consent, dates,
decision); every decision records maker/date/rationale-category/applicant-message; sensitive demographic data
role-restricted, never used for automated ranking. Content workflow `draft→in review→approved→scheduled/
published→archived` (requires title, summary, owner, status, slug, metadata, a11y verification; logs who/when).
Certificate actions append-only audit: issue/correct/revoke/reissue; public verification exposes minimum.
**RBAC roles:** Public visitor, Applicant, Builder, Mentor/reviewer, Content editor, Program admin, Studio
admin, Platform admin (see PRD §23.1 restrictions). All admin actions auditable.

---

## 7. Global state matrix

| State | Required treatment |
| --- | --- |
| Loading | Lightweight skeletons preserving eventual layout; never blank / never block nav |
| Empty | Explain what doesn't exist yet, why it matters, next viable action |
| No results | Preserve active filters, one-click clear, suggest adjacent categories |
| Error | Plain-language problem, retain loaded content, retry/contact path |
| Draft/private | Never render publicly; authed users get a clear access explanation |
| Archived | Preserve canonical URL, show archive date + successor, remove expired CTAs |
| Application closed | Explain next window/alternative; no dead form; offer notify-interest w/ separate consent |

Define every state before implementing a data-backed surface. shadcn `skeleton` component already present.

---

## 8. Non-functional gates

**Accessibility — WCAG 2.2 AA (public + authed).** Visible focus indicator + keyboard behavior + accessible
name + non-color state cue on every interactive element. Tables/diagrams have text alternatives or equivalent
structured data. Respect reduced-motion. Usable at 200% zoom and 320px width. Semantic heading structure,
labelled controls, contrast verified. Screen-reader smoke test + keyboard-only flow per route.

**Performance.** **LCP < 2.5s** on mid-tier mobile / realistic 4G. **Route-level code splitting** (pattern
already established: `lazy()` + `Suspense` in `App.tsx`). Content-first loading. Never block first render with
3D/video/analytics/decorative canvas. Responsive image delivery, reserved aspect ratio (no CLS), deferred
non-critical media.

**SEO/sharing.** Unique title/description/canonical/OG image + structured metadata per indexable route.
Generate sitemap + robots from content routes. Research → `Article`, people → `ProfilePage` structured data.
(`src/components/Seo.tsx` exists — extend it.)

**Security baseline.** HTTPS, secure sessions, CSRF where applicable, **server-side authorization for every
protected action** (never UI-only), input validation, output encoding, rate-limit public forms, file
scanning/secure storage, secret management, dependency monitoring. Audit: role changes, certificates,
application decisions, publication state, integration settings. Analytics never receives form content/PII/
tokens. Event taxonomy per PRD §28.2 (`page_view, venture_opened, filter_changed, search_submitted,
document_downloaded, application_submitted, contact_submitted, …`).

---

## 9. Phased release plan (Milestones A–E)

| Milestone | Scope | Acceptance |
| --- | --- | --- |
| **A — Identity & IA foundation** | Token system + fonts, base layout, header/footer, responsive nav, system-map primitive; content schemas (all 7 entities); routing, metadata, sitemap, canonical strategy, error boundaries, common loading/empty states; editorial style guide + intake template | Visitor navigates full approved IA — no broken links, no ambiguous primary labels |
| **B — Core Studio surfaces** (Phase 1) | Home (OS control-room), about, venture-building, venture index + 4 venture pages (real source-verified copy/stages); research + blueprint + knowledge index + reusable detail templates; search + URL-synced filters; technical SEO | Every core item has related content, owner, status, date, route-level metadata |
| **C — People, programs, editorial** (Phase 2) | Team index/profile, internship, fellowship + tracks, academy, community, journal, capabilities, solutions, services, experiments, engineering, design-system; application/contact workflows w/ consent + routing | A prospective builder and a prospective partner each complete their path without contacting support |
| **D — Authenticated operations** (Phase 3) | Auth + role model, dashboard, application tracking, projects, tasks, learning, certificates, notifications, admin; audit log, retention, access review, runbooks | An authorized operator administers a cohort and evidences every material decision, no spreadsheet workarounds |
| **E — Optimization & stewardship** (Phase 4) | Perf/a11y remediation, analytics review, content-freshness dashboard, migration/support procedures, system docs | All Phase 1–3 quality gates pass; each maintained content type has named owner + review date |

**Phase-1 done** = every Phase-1 public route has purpose, primary action, metadata, responsive layout,
accessible keyboard path; home reads as interconnected engine (not portfolio) and links every primary area;
4 ventures share the template with linked artefacts; research/blueprints/knowledge carry owner/status/version/
update-date/related; visual system matches §3; content is data-driven (no new templates per item).

---

## 10. Build-slice recommendation (first ~6 slices from current 3-route SPA)

Reality: `/` (agency-style home, must be rebuilt), `/intern`, `/team` live; React 19 + Vite 5 + React Router
6 + TanStack Query + full shadcn/ui + framer-motion + three + lenis already installed. `Seo.tsx` and lazy-route
pattern exist. Build in this order:

| # | Slice | Depends on | Acceptance test |
| --- | --- | --- | --- |
| 1 | **Design-token & font layer** — replace HSL/grey/Chakra tokens in `tailwind.config.ts` + `index.css` with §3 tokens; load Inter Tight / Inter / JetBrains Mono; add motion duration tokens + reduced-motion utility | — | Rendered swatches/type match §3 exactly; reduced-motion caps transitions ≤100ms; AA contrast passes |
| 2 | **App shell** — global header (4 nav groups, sticky ≤80px, context CTA), footer (ecosystem map + groups + newsletter consent), mobile focus-trapped dialog nav, breadcrumb primitive; route scaffold for all §4 public routes with owned placeholder + per-route SEO/metadata | 1 | Keyboard + touch reach every nav destination; no route renders blank/404; Esc closes mobile nav and returns focus |
| 3 | **Content schema + data layer** — TS types + local content source (repository-first) for the 7 entities w/ universal fields + controlled-vocab enums; TanStack Query hooks; global loading/empty/error/no-results/archived state components | 1 | One venture + one research + one blueprint fixture renders through index+detail+search+metadata from a single record; invalid status rejected by type |
| 4 | **Home rebuild (OS control-room)** — hero + semantic ecosystem diagram, venture pipeline, method (7 stages), selected evidence, programs + dual contact; motion optional and reduced-motion/LCP-safe | 1,2,3 | Conveys the 3 ideas (§1); ecosystem diagram has ordered-list SR equivalent; LCP < 2.5s on throttled 4G; passes keyboard + reduced-motion |
| 5 | **Ventures index + detail template** — filters (domain/stage/status), §6 record card; detail anchor-nav template with omit-empty-sections; wire Keystone/VEDA/Verity/Convoke real content | 3,4 | 4 ventures render from data with related content, owner, status, date; filter state URL-synced + clearable; no fabricated data |
| 6 | **Research + blueprint + knowledge indexes + detail + global search** — reusable index/detail templates; `⌘K` command palette (shadcn `command` present) indexing published content only | 3,5 | Search returns typed results after 2 chars w/ keyboard nav; citation copy works; superseded excluded-but-filterable; downloads declare type/size/version |

After slice 6, Phase-1 (Milestone B) is coherent. Slices 1–3 are foundational and mostly sequential; 4/5/6
each depend on 3 and can be parallelized across builders once 3 lands (5 and 6 share the detail-template
pattern — build 5 first, generalize into 6).

---

## 11. Open decisions (blocking later phases)

Product-owner decisions required **before Phase 3**:

- **Auth provider & identity model** for applicants/fellows/interns/staff (Fellowship PRD assumes Google-primary
  + email/password secondary + single immutable account — likely the intended standard; confirm).
- **Content platform / authoring workflow** — repository-first MDX vs headless CMS vs hybrid. (Slice 3 assumes
  repository-first; revisit if CMS chosen.)
- **Public vs member-only boundary** for blueprint/research downloads and knowledge.
- **Certificate standard, verification method, revocation policy.**
- **Data residency, retention & consent** for applications + dashboard activity ("keep indefinitely" disallowed).
- **Legal/operational relationship** between the Studio and each venture brand.
- **IA reconciliation:** `/intern` (existing) vs `/internship` (PRD) — recommend redirect existing→PRD path.
- **Rendering model:** PRD asks for SSG/SSR + incremental revalidation, but the app is a **client-side Vite SPA**
  (a `next` dep is present but unused). SEO/perf gates (§8) need a decision: adopt SSG/SSR (migrate to a
  meta-framework) or accept SPA + prerender/edge for metadata. **Blocking for SEO acceptance.**
- **Framework cleanup:** remove the unused `next`/`app/`/`next-env.d.ts` artifacts to avoid builder confusion.

---

## 12. Fellowship (separate product — do not merge)

**What it is.** `PlotArmour Studio Fellowship` — a work-first builder platform (application → onboarding →
workspace contribution → learning → graduation/certificate) for discovering and developing contributors.
Roles: Visitor → Applicant → Builder → Founder (single immutable account, permissions evolve). It replaces
disconnected tools (not an LMS/HRMS/ATS); excludes payroll, attendance, time-tracking, internal Git (GitHub
stays), chat (Discord/WhatsApp stay).

**How it relates.** Deployed as an independent app under **`studio.plotarmour.xyz/fellowship`** but must feel
like a continuation of the Studio site. It corresponds to Studio's **Phase 3 authenticated builder platform**
and overlaps Studio's `/fellowship`, `/dashboard`, `/admin` surfaces. Same four ventures appear as
**Workspaces** (Verity, VEDA, Keystone, Convoke). Core mechanics are state machines: Application (`Draft→
Submitted→Under Review→Interview→Accepted/Rejected/Withdrawn`), Onboarding, Workspace (`Planned→Active→Paused→
Completed→Archived`) — align these with Studio's task/program vocabularies. Auth: single `/auth` route,
Google-primary + email/password, email verification for email accounts, role-based redirects.

**Shared vs separate.** **Shared:** design system — Fellowship *consumes* Studio's tokens, typography (Inter
Tight/Inter/JetBrains Mono), spacing scale, components, motion, icons; it expands, never replaces, and must
not introduce competing systems. Same WCAG AA bar. **Separate:** its own product/PRD, data model (Applications,
Workspaces, Contributions, Certificates), routes, backend, and auth flows. Treat Fellowship as a downstream
consumer of the Studio design-system package built in slice 1 — build that package so it can be shared.
Fellowship perf target is stated as initial load < 2s on broadband + Lighthouse >95 (stricter than Studio's
LCP<2.5s/4G; use the tighter bar where they share code).
