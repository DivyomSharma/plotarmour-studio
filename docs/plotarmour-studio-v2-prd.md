# PlotArmour Studio v2 — Product Requirements Document

**Status:** Foundation specification  
**Product:** PlotArmour Studio  
**Version:** 2.0  
**Primary surface:** `studio.theplotarmour.xyz`  
**Last updated:** 31 July 2026

## 1. Executive vision

PlotArmour Studio is a venture-building engine: a public record of how the team researches, designs, engineers, launches, and compounds category-defining companies. It makes the Studio’s operating system legible to founders, partners, candidates, clients, and the wider builder community.

It is not a conventional agency portfolio, a generic incubator directory, or a collection of disconnected landing pages. The product should demonstrate a point of view through real work, durable documentation, and visible systems.

### Mission

Design, engineer, and launch category-defining companies through research, systems thinking, and world-class execution.

### Positioning

| PlotArmour Studio is | PlotArmour Studio is not |
| --- | --- |
| A long-horizon venture-building organization | A project-for-hire marketplace |
| A connected ecosystem of operating companies | A static portfolio of case studies |
| A research and documentation culture | A content-marketing publication without operational depth |
| A place for builders to learn on live work | A passive course catalogue |

### Brand pillars

1. **Research before execution.** Every material bet begins with evidence, a problem frame, and market validation.
2. **Systems over services.** The output is repeatable infrastructure: operating models, product platforms, brands, and documentation.
3. **Companies, not campaigns.** The Studio creates businesses with roadmaps, ownership, and compounding value.
4. **Documentation is product.** Blueprints, research, and standards are first-class Studio artefacts.
5. **Operational elegance.** Clarity, depth, and reliability matter as much as visual craft.

### Target audiences

| Audience | Need | Primary action |
| --- | --- | --- |
| Prospective founder or partner | Understand the Studio’s thesis and collaboration model | Start a venture conversation |
| Enterprise buyer | Evaluate an operating company’s capability and credibility | Explore a venture / contact the team |
| Builder, intern, or fellow | Find a meaningful pathway into real company-building work | Apply to a program |
| Researcher or operator | Reuse useful thinking and implementation patterns | Read research / download a blueprint |
| Press or ecosystem collaborator | Verify the Studio’s work and point of view | Explore ventures and journal |

## 2. Product philosophy

### The Studio as a venture-building engine

The Studio follows one visible workflow:

`Research → Strategy → Design → Engineering → Validation → Launch → Scale`

Every venture, blueprint, program, and public artefact should map to one or more stages of this cycle. Visitors should be able to move from a company to its problem, proof, architecture, team, roadmap, and updates without encountering a dead end.

### Ecosystem model

The core ecosystem starts with four operating ventures:

| Venture | Domain | Current purpose |
| --- | --- | --- |
| Keystone | Enterprise workforce infrastructure | Recruitment, deployment, payroll, compliance, EOR, and facility management |
| VEDA | Manufacturing operations | Production planning, quality, inventory, attendance, and dispatch |
| Verity | Enterprise operations | Field operations, CRM, workflow automation, inspections, dashboards, and reporting |
| Convoke | Talent and community infrastructure | Events, fellowships, internships, communities, opportunities, and portfolios |

The Studio also operates **Research Lab**, **Design Lab**, **Engineering Lab**, **Blueprint Library**, and **Knowledge Base** as shared capability layers. Commerce and experimental brands may appear as adjacent ecosystem nodes, never as a confusing replacement for the primary venture model.

## 3. Experience principles and visual identity

The reference identity board supplied for this version is the normative visual direction.

### Physical scene and tone

The site should feel like an operating manual viewed in a quiet technical studio at night: precise, deliberate, industrial, and evidence-led. It should be dark by default, with information made legible through hierarchy rather than decoration.

### Visual language

- Use a near-black field, fine neutral rules, restrained diagrammatic marks, data-like tables, technical annotations, and purposeful image crops.
- Prefer real artefacts—blueprints, architecture maps, interface captures, research covers, machinery, physical prototypes, and documentation—over decorative illustrations.
- Treat the ecosystem as a navigable system map, not a set of unrelated cards.
- Components use small radii (maximum 16px); avoid heavy shadows, gradient text, decorative grids, and ornamental glass effects.
- Motion conveys system state: route changes, a focused map node, document navigation, and progressive disclosure. All motion must respect `prefers-reduced-motion`.

### Typography

| Role | Family | Use |
| --- | --- | --- |
| Display and headlines | Inter Tight | Clear, high-impact headings; no tighter than `-0.04em` tracking |
| Body/UI | Inter | Readable interface copy and editorial text |
| Metadata/data | JetBrains Mono | Labels, IDs, timestamps, stages, tables, and code |

Body copy must remain at or below 75ch. Metadata can be uppercase and tracked, but it must never become a repetitive visual crutch.

### Color system

| Token | Value | Role |
| --- | --- | --- |
| `--surface-0` | `#050505` | Primary background |
| `--surface-1` | `#0D0D0D` | Elevated background |
| `--surface-2` | `#1A1A1A` | Dividers and selected controls |
| `--ink` | `#FAFAFA` | Primary text |
| `--muted` | `#A1A1A1` | Secondary text; verify contrast in context |
| `--research` | `#2563EB` | Research and validation |
| `--engineering` | `#22C55E` | Engineering and infrastructure |
| `--ai` | `#A855F7` | AI systems |
| `--experiments` | `#F97316` | Experiments and early-stage work |
| `--journal` | `#E11D48` | Editorial updates |
| `--operations` | `#FACC15` | Operating systems and scale |


Accent color is semantic, not decorative. Text contrast must meet WCAG AA: 4.5:1 for normal text and 3:1 for large text or UI boundaries.

### Iconography and imagery

Use geometric line icons for Research, Strategy, Design, Engineering, AI, Blueprints, Ventures, Knowledge, Operations, and Growth. Photography is industrial, technical, architectural, and real: machines, environments, sketches, servers, source artefacts, and people at work. Avoid stock-office imagery.

## 4. Information architecture

All routes must have an owner, purpose, primary action, and published-state behavior. A route may initially use well-structured placeholder content, but must not ship as a blank or generic not-found page.

### Public routes

| Route | Purpose | Primary action |
| --- | --- | --- |
| `/` | Studio thesis, live ecosystem, proof, and entry points | Explore the ecosystem |
| `/about` | Story, philosophy, model, and operating principles | Meet the Studio |
| `/venture-building` | End-to-end venture method and engagement paths | Build with us |
| `/ventures` | Venture index with domain and stage filters | Open a venture |
| `/ventures/[slug]` | Venture profile, research, roadmap, architecture, and updates | Explore documentation |
| `/research` | Research index with categories, search, and filters | Read research |
| `/research/[slug]` | Reading-mode research paper with references and versions | Download / cite |
| `/blueprints` | Reusable systems and templates | Open a blueprint |
| `/blueprints/[slug]` | Blueprint architecture, flows, dependencies, and versions | Download / adapt |
| `/knowledge` | Playbooks, SOPs, guides, policies, and standards | Browse knowledge |
| `/engineering` | Architecture, platform, standards, component library, and AI stack | Read engineering docs |
| `/design-system` | Tokens, components, accessibility, and usage rules | View components |
| `/capabilities` | Capability catalogue organized by discipline and system | Find a capability |
| `/solutions` | Problem-led paths for buyers and partners | Explore a solution |
| `/services` | Clearly scoped engagement offerings where applicable | Start a conversation |
| `/experiments` | Time-boxed product, brand, and technical experiments | View an experiment |
| `/journal` | Studio updates, essays, and venture notes | Read the journal |
| `/team` | Editorial team profiles and collective responsibility map | Meet the team |
| `/team/[member]` | Person’s work, timeline, research, and responsibilities | Connect / read work |
| `/internship` | Internship program, tracks, criteria, and application | Apply |
| `/fellowship` | Fellowship overview and admissions | Explore fellowship |
| `/fellowship/tracks` | Track curricula, projects, and mentors | Select a track |
| `/academy` | Learning pathways, resources, and assignments | Start learning |
| `/community` | Events, office hours, builder network, and Discord | Join community |

### Authenticated routes

| Route | Purpose | Access |
| --- | --- | --- |
| `/dashboard` | Builder home: current work, progress, notices | Authenticated builder |
| `/dashboard/projects` | Project workspace and deliverables | Assigned builder |
| `/dashboard/tasks` | Tasks, evidence, and review state | Assigned builder |
| `/dashboard/learning` | Tracks, resources, assignments, and progress | Builder |
| `/dashboard/certificates` | Issued certificates and verification links | Builder |
| `/dashboard/settings` | Profile, notifications, privacy, and integrations | Builder |
| `/admin` | System overview and action queue | Studio admin |
| `/admin/applications` | Application review and decisions | Program admin |
| `/admin/projects` | Projects, memberships, milestones, and risks | Studio admin |
| `/admin/tracks` | Program tracks and curriculum | Program admin |
| `/admin/courses` | Academy content and assignments | Program admin |
| `/admin/announcements` | Audience-targeted notices | Studio admin |
| `/admin/analytics` | Acquisition, content, program, and venture metrics | Studio lead |
| `/admin/certificates` | Issuance, revocation, and verification | Program admin |

## 5. Public website requirements

### Home

The home page operates as a high-density **PlotArmour OS Control Room**. It locks scroll on mount and presents a full-screen dark intro loader that counts `000 → 100` before sliding up to reveal the cockpit page. The hero features a full-bleed before/after visual frame with a cursor-driven "liquid" reveal trail, a giant background watermark, line-by-line staggered text reveals, a floating header with a live local clock chip, and modular navigation triggers.

#### Required Interactions & Motion Physics:

1.  **Page Loader**:
    *   Counts `000 → 100` over `1300ms` using `easeInOutCubic` mapping.
    *   Counter must be zero-padded to three digits (`000`...`100`) in tabular-nums monospace.
    *   On completion, the loader slides up (`translateY(0% → -100%)`) with spring tension/friction (`{tension:220, friction:30}`).
2.  **Hero Canvas Reveal (Liquid Reveal)**:
    *   Paints a 3D LiDAR point-cloud coordinate map of a geodesic sphere in glowing purple/white data points, orbit tracks, and minimal telemetry brackets (the "before" layer) as a soft brush trail over the base physical geodesic sphere made of glowing glass nodes and dark titanium struts reflecting soft purple ambient light on a perspective grid floor (the "after" layer), tracking pointer movements.


    *   Parameters: `brushRadius = 143px`, `decay = 0.016` per frame.
    *   Respects `prefers-reduced-motion` by bypassing the canvas rendering and leaving the static background.
3.  **Header Local Clock Chip**:
    *   Displays a live running local clock (`H:MMam/pm` without leading hour zero) and date updated every 1s.
    *   Overlayed in a frosted graphite chip container (`bg-black/60 backdrop-blur-xl border border-[#1A1A1A]`).
4.  **Text Reveals**:
    *   Headlines use line-by-line staggered clip reveals (`overflow: hidden` spans translating `Y: 100% → 0%`, staggered by `120ms` with `easeOutCubic` 900ms).
    *   Manifesto statements use word-by-word staggered reveals (staggered by `35ms` with `easeOutQuart` 700ms).
5.  **Interactive Venture Modal**:
    *   All "Start a project" or "Let's build" CTAs open a modular modal overlay with a stubbed submit pipeline and spring entrance/exit transitions (`{tension:260, friction:30}`).


### Venture pages

Each venture page follows this common template:

1. Identity: name, category, status, purpose, and quick links.
2. Problem: field context, customer pain, and why now.
3. Research: evidence, sources, assumptions, and validation state.
4. Market: user segments, alternatives, opportunity, and constraints.
5. Roadmap: present stage, next milestones, decision log, and risk register.
6. Architecture: systems map, integrations, data boundaries, and technical principles.
7. Brand and product: identity intent, key journeys, and interface/system artefacts.
8. Timeline and updates: dated, versioned changelog.
9. Related documentation: blueprints, research, team work, and knowledge entries.

### Research system

Research has categories, full-text search, filters, author profiles, tags, reading time, references, version history, canonical URLs, and downloadable formats. A paper includes: abstract, thesis, key findings, methodology, evidence, implications, references, and revision notes. Search must be keyboard accessible and return useful empty states.

### Blueprint library

A blueprint describes a reusable, implementation-grade system. Each entry includes: summary, intended outcome, maturity, architecture, flows, components, implementation notes, dependencies, downloads, semantic version history, related ventures, and an owner. Download links must identify file type and size.

### Knowledge base and engineering portal

Knowledge contains playbooks, SOPs, guides, templates, policies, design standards, engineering standards, and operating manuals. Engineering is a curated doorway into architecture, infrastructure, CI/CD, AI stack, internal platforms, open source, tokens, and the component library. Documentation must expose a table of contents, last updated date, owner, status, and feedback path.

### Team, internships, fellowship, academy, and community

Team pages are editorial profiles rather than tile grids: responsibilities, project timeline, research, articles, and skills should be legible. Program pages show selection criteria, timeline, mentors, project briefs, expected outputs, evaluation, and application status. Academy tracks support resources, assignments, progress, and certificates. Community covers events, meetups, office hours, Discord, and builder-network participation.

## 6. Capability catalogue

The catalogue is filterable by discipline, industry, maturity, and outcome. It is a structured index—not a wall of marketing copy. Initial capability domains:

| Domain | Examples |
| --- | --- |
| Research | Market mapping, user research, validation, data systems, opportunity framing |
| Strategy | Venture thesis, category design, pricing, GTM, operating model |
| Brand | Naming, identity, voice, campaigns, brand systems |
| Design | Product UX, UI systems, service design, motion, accessibility |
| Engineering | Web, mobile, platform, integrations, QA, CI/CD, observability |
| AI & automation | Agent workflows, retrieval, evaluation, process automation, governance |
| Operations | ERP, manufacturing, workforce, field teams, documentation, analytics |
| Growth & media | Lifecycle, partnerships, community, content systems, measurement |
| Infrastructure | Cloud, security, data, internal tools, developer experience |

Each capability has a definition, applicable industries, outcomes, maturity, related evidence, and a direct path to a venture, blueprint, or solution.

## 7. Data and content model

The implementation must model content independently of page layout. Minimum entities:

| Entity | Required fields |
| --- | --- |
| Venture | `slug`, `name`, `domain`, `status`, `stage`, `summary`, `owner`, `relatedIds`, `updatedAt` |
| Research paper | `slug`, `title`, `abstract`, `authors`, `category`, `version`, `publishedAt`, `references`, `body` |
| Blueprint | `slug`, `title`, `summary`, `version`, `maturity`, `dependencies`, `downloads`, `owner` |
| Knowledge entry | `slug`, `type`, `title`, `owner`, `status`, `updatedAt`, `body` |
| Person | `slug`, `name`, `role`, `responsibilities`, `timeline`, `workIds`, `links` |
| Program | `slug`, `type`, `status`, `tracks`, `timeline`, `criteria`, `applicationUrl` |
| Update | `id`, `targetType`, `targetId`, `date`, `version`, `summary`, `author` |

Statuses must be explicit: `research`, `validation`, `building`, `live`, `scaling`, `paused`, or `archived`. Dates use ISO 8601 and are displayed with the user’s locale.

## 8. Dashboard and administration

The dashboard is a work surface, not an analytics ornament. Its home screen answers: What am I doing now? What requires action? What learning or evidence is next? What changed since I last visited?

Admin supports application review, builder and project allocation, track/course maintenance, announcements, certificate lifecycle, and data-informed reporting. Role-based access control is mandatory; public content editing and certificate issuance must have auditable authorship and timestamps.

## 9. Non-functional requirements

### Accessibility

- Meet WCAG 2.2 AA for all public and authenticated surfaces.
- Every interactive element has a visible focus indicator, keyboard behavior, accessible name, and non-color state cue.
- Respect reduced-motion preferences; no content depends on an animation completing.
- Tables and diagrams have text alternatives or equivalent structured information.

### Performance

- Target LCP below 2.5 seconds on a mid-tier mobile device over a realistic 4G connection.
- Preserve image aspect ratio, use responsive image delivery, and defer non-critical media.
- Route-level code splitting and content-first loading are required.
- Avoid blocking the first render with 3D, video, analytics, or decorative effects.

### SEO and sharing

- Unique title, description, canonical URL, Open Graph image, and structured metadata for every indexable route.
- Generate sitemap and robots configuration from content routes.
- Research papers and people profiles should use appropriate Article and ProfilePage structured data.

### Security and privacy

- Authenticate dashboard and admin routes server-side where applicable; never rely on UI-only access control.
- Apply least privilege per role and log material admin changes.
- Collect only program and contact data required for the stated purpose; disclose retention and consent.

## 10. Release plan

### Phase 1 — Studio foundation

Ship the design tokens, navigation model, home page, venture index, four venture pages, research index/detail template, blueprint index/detail template, knowledge base, team, internship, and technical SEO. Establish the content schema and versioning conventions before adding volume.

### Phase 2 — Connected documentation

Add engineering portal, design system, capability catalogue, solutions, journal, expanded program pages, site search, related-content graph, downloads, and editorial workflow.

### Phase 3 — Builder platform

Deliver authenticated dashboard, applications, learning, tasks, certificates, notifications, and admin workflows with auditability and role-based access.

### Phase 4 — Ecosystem intelligence

Add advanced filters, community/event operations, public update feeds, verified certificates, content analytics, and richer interactive system maps.

## 11. Acceptance criteria

The Studio v2 foundation is complete when:

1. Every Phase 1 public route has a clear purpose, primary action, metadata, responsive layout, and accessible keyboard path.
2. The home page renders the Studio as an interconnected venture engine—not an agency portfolio—and links to every primary system area.
3. Keystone, VEDA, Verity, and Convoke each have a documented venture page with the shared template and linked related artefacts.
4. Research, blueprints, and knowledge entries support ownership, status, version, update date, and related content.
5. The visual implementation follows the supplied dark technical identity: Inter Tight, Inter, JetBrains Mono; neutral-black surfaces; semantic accent colors; industrial/technical imagery; and diagrammatic information hierarchy.
6. Lighthouse-accessible equivalents and manual keyboard checks confirm WCAG AA fundamentals, responsive behavior, and reduced-motion support.
7. Content structures are reusable and data-driven so that additional ventures, research, blueprints, programs, and members do not require new page templates.

## 12. Open decisions

These need product-owner decisions before Phase 3 implementation:

- Authentication provider and identity model for applicants, fellows, interns, and staff.
- Content platform and authoring workflow (repository-first MDX, headless CMS, or hybrid).
- Public versus member-only boundary for blueprints, research downloads, and knowledge.
- Certificate standard, verification method, and revocation policy.
- Data residency, retention, and consent requirements for applications and dashboard activity.
- The legal/operational relationship between the Studio and each venture brand.

---

# Implementation specification

The sections below are normative for implementation. “Must” is a release requirement. “Should” is expected unless it conflicts with an approved accessibility, performance, legal, or operational requirement. “May” is optional.

## 13. Scope, priorities, and exclusions

### 13.1 Product goals

The first release must make three ideas unmistakable within one visit:

1. PlotArmour Studio is building a connected set of real operating companies.
2. The Studio has a repeatable method, visible artefacts, and a high bar for execution.
3. A visitor can find a relevant entry point whether they are evaluating a venture, seeking to build with the Studio, joining a program, or looking for reusable knowledge.

The product is successful when visitors do not need a call to understand what the Studio does, which ventures exist, how its work is substantiated, or where they belong in the ecosystem.

### 13.2 Non-goals for Phase 1

- A public social network, comments system, or open community feed.
- Full project-management software for external clients.
- Publicly exposing confidential venture financials, source code, client data, research participants, or internal decision records.
- AI-generated research presented as authoritative without human ownership, methodology, and source provenance.
- A commerce checkout, merch storefront, or a generic agency-services catalogue masquerading as the Studio product.
- Building every capability page as bespoke editorial content before the core content system exists.

### 13.3 Decision hierarchy

When requirements conflict, resolve in this order:

1. Safety, legal obligations, privacy, and accessibility.
2. Truthfulness of venture status, research, and claims.
3. Core user task completion.
4. Content clarity and information architecture.
5. Performance and technical resilience.
6. Brand expression and visual novelty.

## 14. Global experience contract

### 14.1 Header and navigation

The desktop header is persistent after the first scroll threshold. It contains the Studio mark, primary navigation, a searchable “Explore” entry, and one high-intent CTA. It must not occupy more than 80px of vertical space after scrolling.

Primary navigation groups:

| Group | Contents | Behaviour |
| --- | --- | --- |
| Studio | About, Venture Building, Team, Journal | Opens a concise mega-menu with a one-sentence explanation and featured link |
| Ecosystem | Ventures, Research, Blueprints, Knowledge, Engineering | Opens a system-oriented menu; entries include current counts or status only when data is accurate |
| Programs | Internship, Fellowship, Academy, Community | Opens program links with application status where available |
| Explore | Search, Capabilities, Solutions, Experiments, Design System | Opens a command-palette-style discovery panel |

The primary CTA is context-aware. It is “Build with us” on strategic pages, “Apply now” on program pages during an open cycle, and “Explore the Studio” on entry pages. The CTA label must be truthful; it must never imply an application is open when it is not.

On mobile, the menu is a full-height dialog. It traps focus, closes with Escape, returns focus to its trigger, and uses accordion groups rather than hover-dependent menus. No navigation item may require hover to reveal a destination.

### 14.2 Footer

The footer provides a compact ecosystem map, all primary route groups, legal links, social links, newsletter consent, current year, and a short status line. It must not duplicate long marketing prose. Venture and program routes should remain discoverable even when a user reaches the page through search.

### 14.3 Search and discovery

Search is available globally from the header, `⌘/Ctrl + K`, and a labelled mobile action. It indexes published ventures, research, blueprints, knowledge, journal entries, programs, people, and capabilities.

Search requirements:

- Results begin appearing after 2 characters and are debounced by 150–250ms.
- Keyboard controls: Up/Down changes selection, Enter opens selection, Escape closes, Tab moves to filters and clear action.
- Results identify type, title, excerpt, route, updated date, and matching terms.
- Search tolerates case, punctuation, singular/plural forms, and common venture aliases.
- Empty states suggest routes or queries; they do not blame the user.
- No private, draft, or restricted data is indexed for public users.

### 14.4 Breadcrumbs, related content, and orientation

Every route below a top-level index has breadcrumbs. Long-form pages additionally expose a sticky desktop table of contents and a mobile “On this page” disclosure. Each content detail page ends with three to five intentionally related items selected by taxonomy: same venture, shared capability, dependency, author, or subject. Related content must not be a random card feed.

### 14.5 Empty, loading, error, and archived states

All data-backed surfaces define these states before implementation:

| State | Required treatment |
| --- | --- |
| Loading | Preserve the eventual layout using lightweight skeletons; never block navigation or render blank space |
| Empty | Explain what does not exist yet, why it matters, and the next viable action |
| No results | Preserve active filters, offer one-click clear, and suggest adjacent categories |
| Error | State the problem in plain language, retain already loaded content, and provide retry/contact path |
| Draft/private | Never render publicly; authenticated users see a clear access explanation where appropriate |
| Archived | Preserve the canonical URL, display archive date and successor if any, and remove expired CTAs |
| Application closed | Explain the next anticipated window or alternative path; do not provide a dead form |

## 15. Home page: complete section specification

### 15.1 Hero

**Objective:** establish the Studio’s mission and make the ecosystem discoverable without requiring a scroll.

Required content:

- Studio mark and wordmark.
- Headline: “Venture building engine” or an approved equivalent that retains the same meaning.
- Mission statement: “Design, engineer and launch category-defining companies through research, systems thinking and world-class execution.”
- Compact metadata: founded year, headquarters/operating region when verified, and current Studio status. These are information, not decorative metrics.
- Primary CTA: “Explore the ecosystem.”
- Secondary CTA: “Build with PlotArmour.”
- A visual ecosystem diagram containing the Studio at its center and six capability nodes: Research Lab, Design Lab, Engineering Lab, Ventures, Blueprint Library, Knowledge Base.

The diagram must have a semantic HTML equivalent: a screen-reader-accessible ordered list of nodes with descriptions and links. Lines, orbit paths, and animated points are decorative and must not carry undisclosed information. On touch devices, a node opens with a deliberate tap; it must not rely on hover.

### 15.2 Venture pipeline

**Objective:** show the portfolio as a living system, not a static logo wall.

Display a horizontal or stacked stage model: `Idea → Research → Validation → Build → Launch → Scale`. Each visible venture has one current stage, a plain-language status, last update, and link. Stage color is augmented by a label and shape/state indicator. A venture with no public update may appear only if the status is honest.

The four initial ventures are Keystone, VEDA, Verity, and Convoke. A “Future ventures” row may be shown as a research pipeline but must not use fabricated names, maturity, dates, customers, or traction.

### 15.3 Method

**Objective:** make the venture-building workflow actionable and credible.

Present the seven-stage method in one continuous sequence. Each stage contains:

- What question it answers.
- Typical inputs.
- Key activities.
- Tangible outputs.
- Decision gate and accountable owner.
- Link to a relevant blueprint or knowledge entry when published.

The workflow is not a decorative timeline. Visitors can open any stage to learn what happens there; all content remains readable without the interaction.

### 15.4 Selected evidence

Show three to six recently maintained artefacts across research, blueprints, updates, and system documents. Each item must display type, title, concise value statement, owner, last updated date, and availability state. An artefact belongs here only if its destination exists or is intentionally previewed with a stated publish date.

### 15.5 Programs and contact

The program section distinguishes internship, fellowship, academy, and community by purpose, commitment, output, and current status. The contact section makes two paths explicit: venture/partnership enquiry and talent/program enquiry. Forms must not mix their data requirements or consent language.

## 16. Venture index and venture detail requirements

### 16.1 Ventures index

The index supports filters for domain, stage, status, system area, and public availability. It has a default sort of Studio priority, then latest meaningful update. “Live” is not synonymous with “finished”; stage descriptions define the current context.

Venture index record:

| Field | UI requirement |
| --- | --- |
| Identity | Name, identifier/mark if available, domain, one-sentence thesis |
| Status | Explicit stage and status text, not color alone |
| Problem | One concise problem frame |
| System role | How it connects to other Studio layers |
| Last update | Date plus link to the update source |
| CTA | “Open venture” |

### 16.2 Venture page information architecture

The page begins with a hero identity and an anchor navigation: Overview, Problem, Research, Market, Roadmap, Architecture, Product & Brand, Updates, Documentation. Sections without public material are omitted from navigation rather than rendered as empty promises.

#### Overview

Include purpose, category, current stage, public status, founding team/owner if publishable, geographic or sector scope, and links to an external product property if it exists. State clearly whether the product is available, in development, researching, or invite-only.

#### Problem and customer

Define the problem in customer language, affected roles, current workaround, cost of inaction, and the boundary of what the venture does not solve. Use attributable evidence or label the statement as a hypothesis.

#### Research and market

Surface key findings, research paper links, sources, validation activities, disconfirming evidence, and assumptions. Market narratives must not invent market size figures. If market sizing is published, state geography, period, method, source, and limitations.

#### Roadmap and decisions

Roadmaps have an explicit “Now / Next / Later” horizon instead of false precision. Each milestone states outcome, target window, dependency, confidence, and state. Decision records contain date, decision, rationale, alternatives considered, owner, and review trigger. Confidential decisions are omitted, not vaguely alluded to.

#### Architecture

Architecture is aimed at a technically literate reader. It covers system boundaries, major services, integrations, data classifications, reliability considerations, observability, security posture at an appropriate public level, and known constraints. Public diagrams disclose no secrets, private endpoints, credentials, or attack-relevant architecture detail.

#### Product, brand, and updates

Use images, flows, or interface slices only where they communicate something concrete. Captions explain the artefact and its date/status. Updates are chronological, versioned, and have a stable permalink. They state what changed, why it matters, and related material.

## 17. Research system specification

### 17.1 Content types

| Type | Purpose | Minimum fields |
| --- | --- | --- |
| Research paper | Evidence-backed long-form thesis | Abstract, methodology, findings, references, version |
| Field note | Time-bound observation from work in progress | Context, observation, limitation, author, date |
| Market map | Structured category/actor view | Scope, taxonomy, source date, methodology |
| Validation report | Test result for an assumption | Hypothesis, method, sample, result, next decision |
| Dataset note | Documentation for a dataset or analysis | Source, collection method, limitations, license/access |

### 17.2 Research editorial rules

- Each published item has a named human owner and reviewer.
- Facts, quotations, statistics, and third-party claims include citations near the claim.
- Methodology is required for original research. Absence of a method must be stated as a limitation.
- AI assistance, if material, is disclosed in the methodology or editorial note; AI output is never treated as a primary source.
- Version history records substantive changes. Corrections retain a public note with date and affected section.
- References use a consistent style and resolve to stable destinations where possible.
- Reading time is calculated from visible body text and is optional metadata, not an editorial promise.

### 17.3 Reading mode

Reading mode provides responsive type, a progress indicator that does not block reading, table of contents, citation links, share/copy-link action, print style, and download alternatives where available. It must support browser zoom up to 200% without horizontal scrolling except for deliberately scrollable data tables, which receive labels and alternatives.

## 18. Blueprint and knowledge specifications

### 18.1 Blueprint lifecycle

Blueprints have lifecycle states: `concept`, `experimental`, `validated`, `maintained`, `superseded`, `archived`. Every state is visible. “Validated” means the owning team has defined the qualifying use cases and evidence; it is not a vague badge.

Blueprint template:

1. What the blueprint solves and when to use it.
2. Scope, non-scope, audience, and prerequisites.
3. System/context diagram.
4. Core components and responsibilities.
5. Primary flows, inputs, outputs, and failure paths.
6. Dependencies, compatibility, and operational constraints.
7. Implementation steps and verification checklist.
8. Downloads with license, version, file type, size, and checksum where relevant.
9. Changelog, owner, maintenance expectation, and successor link.

### 18.2 Knowledge taxonomy

| Type | Intended use | Update expectation |
| --- | --- | --- |
| Playbook | Repeatable cross-functional approach | Review every 6–12 months |
| SOP | Precise recurring operational instruction | Review after process change; at least annually |
| Guide | Explanatory orientation | Review when referenced systems change |
| Template | Starting artefact for a standard output | Version with dependent process |
| Policy | Required rule or safeguard | Owner and effective date mandatory |
| Standard | Cross-project quality bar | Versioned; migration notes required |
| Operating manual | End-to-end system operation | Explicit onboarding and incident sections |

Knowledge pages need an owner, approver where applicable, audience, applicability, review date, status, and feedback route. Policies and standards have effective date, change summary, and acknowledged audience when the internal platform is implemented.

## 19. Capability, solutions, services, and experiments

### 19.1 Capability catalogue interaction model

Capabilities have tagged relationships to disciplines, industries, stages, outputs, ventures, blueprints, and solutions. Filter controls are URL-addressable so a specific filtered view can be shared. The page must show result count and selection summary. A “clear all” action is visible after any filter changes the dataset.

### 19.2 Solutions

Solutions are problem-led groupings for a buyer or partner. A solution page states: ideal context, expected outcome, included systems/capabilities, indicative engagement phases, example evidence, dependencies, exclusions, and conversation CTA. It must not promise dates, prices, outcomes, or customer results without approved evidence.

### 19.3 Services

Services exist only where the Studio intentionally offers them. A service page distinguishes a scoped engagement from venture participation. Required elements: audience, problem, inputs expected from the partner, deliverables, collaboration model, approximate cadence, ownership boundaries, and an enquiry form. Do not list a service merely because it is a capability.

### 19.4 Experiments

Experiments are explicitly time-boxed and provisional. Every entry includes hypothesis, owner, start date, intended learning, status, evidence link, and end condition. Archived experiments retain a concise outcome and “what changed because of this” note.

## 20. Program specifications

### 20.1 Shared program requirements

Internships, fellowships, academy, and community must each answer: Who is this for? What commitment is expected? What will someone make or learn? What support exists? How is performance assessed? What happens at the end? What data is collected to apply or participate?

Program pages display cycle status as one of: `not announced`, `applications open`, `review in progress`, `cohort active`, `closed`, `waitlist`. The status has a visible timestamp. Application forms are only enabled for `applications open` and `waitlist` states.

### 20.2 Internship

The internship page includes:

- Role tracks: AI Content Creation; Web Development; UI/UX & Graphic Design; Digital Brand & Experience; Research & Development; Business Marketing Operations.
- Eligibility and location/time-zone expectations.
- Duration, weekly commitment, compensation/stipend statement if applicable, and equipment requirements.
- Selection steps, rubric categories, decision communication window, and portfolio expectations.
- Mentor model, project briefs, review cadence, deliverables, evaluation, and potential progression path.
- A transparent statement of intellectual-property, confidentiality, and portfolio-use expectations.

### 20.3 Fellowship

The fellowship is a deeper builder pathway. Track pages include thesis, prerequisite knowledge, curriculum/sequence, live projects, expected artefacts, mentors, office hours, peer expectations, assessment method, and completion requirements. Completion certificates must identify the issuance standard, public verification behavior, and revocation condition.

### 20.4 Academy and community

Academy content supports a clear learning path, not an unstructured resource dump. Lessons have objectives, format, estimated effort, prerequisites, materials, assignment, rubric, and completion state. Community pages list verified upcoming events, timezone, capacity, access rules, host, accessibility notes, and RSVP policy. Discord or external community links must disclose their separate terms and moderation expectations.

## 21. Team and editorial profile specification

### 21.1 Team index

The team index is an editorial roster with filters for discipline, venture, and contribution area. It is not a repeated profile-card grid. Each entry surfaces name, working role, concise responsibility, one representative work item, and profile link.

### 21.2 Person profile

Required sections: identity and role; current responsibilities; career/project timeline; ventures and systems; authored research or journal work; selected artefacts; skills/areas of practice; contact or appropriate connection path. Personal information is published only with permission. Profiles must not expose private contact data, personal history, or unverified claims.

## 22. Dashboard specification

### 22.1 Dashboard home

The dashboard home has four priority regions in this order:

1. **Now:** current assignment, next milestone, due/target date, and owner.
2. **Needs action:** tasks requiring submission, review response, acknowledgement, or scheduling.
3. **Learning:** current track/module, progress, next assignment, mentor feedback.
4. **Updates:** relevant announcements, project changes, new resources, certificates.

No dashboard tile is shown merely to fill space. If no active project exists, the home explains the current program state and offers the next relevant action.

### 22.2 Projects and tasks

Projects provide goal, scope, owner, contributors, milestones, expected evidence, related documentation, and activity history. Tasks have title, description, context, assignee, reviewer, state, priority, target date, acceptance criteria, attachments/links, and audit events. Valid states: `not started`, `in progress`, `blocked`, `in review`, `changes requested`, `complete`, `cancelled`.

Transitions are controlled:

| From | To | Required condition |
| --- | --- | --- |
| Not started | In progress | Assignee begins work |
| In progress | Blocked | Blocker description and escalation target entered |
| In progress | In review | Required evidence attached and acceptance criteria addressed |
| In review | Changes requested | Reviewer leaves actionable feedback |
| In review | Complete | Reviewer approves; completion timestamp recorded |
| Any active state | Cancelled | Owner records reason and downstream impact |

### 22.3 Learning, certificates, and notifications

Learning progress is based on real completion events, not time spent on a page. A certificate is issued only after all defined requirements are satisfied and an authorized role approves it. Notifications are categorized by action required, project, learning, and announcement; users can choose delivery channel and digest preferences. Critical policy or access notices cannot be silently disabled.

## 23. Administration specification

### 23.1 Roles and permissions

| Role | Core permissions | Explicit restriction |
| --- | --- | --- |
| Public visitor | View public content, submit allowed forms | Cannot access drafts, user data, or dashboard data |
| Applicant | Manage own application and consent | Cannot view reviewer notes or other applicants |
| Builder | View assigned work, learning, own profile/certificate | Cannot change program policy or others’ records |
| Mentor/reviewer | Review assigned submissions, provide feedback | Cannot issue certificates unless separately authorized |
| Content editor | Draft and edit assigned public content | Cannot publish without configured approval where required |
| Program admin | Manage tracks, applicants, cohorts, certificates | Cannot alter venture or platform security settings |
| Studio admin | Manage projects, people, announcements, content operations | Cannot bypass audit logging |
| Platform admin | Manage roles, integrations, security configuration | Must not use this role for routine editorial work |

### 23.2 Applications

The admin application queue supports saved filters, applicant status, track, cycle, reviewer, consent status, submitted date, and decision state. Every decision records decision-maker, date, standardized rationale category, and applicant-facing message. Sensitive demographic or personal data is only visible to approved roles and never used by unauthorised automated ranking.

### 23.3 Content and certificate administration

Publishing workflow: `draft → in review → approved → scheduled/published → archived`. Publication requires title, summary, owner, status, URL slug, metadata, and accessibility verification. The system logs who changed state and when. Certificate actions are append-only audit events: issue, correct, revoke, reissue; public verification exposes the minimum necessary information.

## 24. Content design rules

### 24.1 Voice

Write with operational precision: direct, specific, calm, and evidence-conscious. Prefer “We are validating a scheduling workflow with…” over “We are revolutionizing…” Avoid unsupported superlatives, startup clichés, hype, and empty abstraction.

### 24.2 Naming and labels

- Use sentence case for UI labels and headings unless a product/brand name requires another form.
- Use verbs for actions: “Read paper”, “Open blueprint”, “Apply to fellowship”, “View updates”.
- Use labels that reveal destination: “Read manufacturing blueprint” is preferable to “Explore”.
- Date formats must be consistent within the locale. Metadata distinguishes published, updated, and event dates.
- Acronyms are expanded on first use per page when a general audience may encounter them.

### 24.3 Claims governance

Every significant claim needs a source class: `first-party evidence`, `external source`, `customer-approved case evidence`, `hypothesis`, or `editorial perspective`. Editorial perspective is clearly framed as opinion. Claims about performance, customer outcomes, market size, compliance, security, or AI capability require review before publication.

## 25. Design system and component inventory

### 25.1 Foundation tokens

Implement tokens for color, typography, spacing, container widths, border, radius, elevation, z-index, motion, focus, and breakpoints. Tokens are documented with intended use and accessibility constraints. No components hardcode semantic values that already have a token.

Spacing scale: `4, 8, 12, 16, 24, 32, 48, 64, 96, 128` pixels, with responsive adjustments only where the visual rhythm requires it. Content containers: narrow reading `680–760px`, standard `1120–1240px`, wide system canvas `1440px` maximum with safe side padding.

### 25.2 Required components

| Component | Behaviour requirements |
| --- | --- |
| Global header | Sticky, keyboard accessible, responsive navigation states |
| System map | Semantic list equivalent, keyboard focus, reduced-motion support |
| Venture stage row | Textual stage, current state, update link, non-color encoding |
| Content metadata | Owner, version, date, status, type with accessible labels |
| Filter bar | URL-synced, clearable, keyboard navigable |
| Search dialog | Focus management, result grouping, no private leakage |
| Document TOC | Active heading, anchor links, mobile disclosure |
| Citation | Stable target, accessible reference text, print-friendly |
| Download row | File type, size, version, license/access state |
| Timeline/changelog | Chronological semantics, permalinkable entries |
| Application form | Validation, consent, save/submit state, accessible errors |
| Notification list | Category, timestamp, read state, action link |
| Empty state | Explanatory copy and next action |

### 25.3 Motion specification

Motion duration tokens: `fast 160ms`, `standard 240ms`, `slow 420ms`. Use an ease-out curve for entrances and standard interactions. Avoid animating layout where opacity/transform communicates the same intent. With reduced motion enabled, replace moving diagrams with a static state, remove parallax, and reduce transitions to 0–100ms without hiding information.

## 26. Responsive requirements

Breakpoints are behavior-driven rather than device-branded: compact `<640px`, medium `640–1023px`, wide `≥1024px`. Test at 320px, 375px, 768px, 1024px, 1280px, and 1440px widths.

- At compact widths, system diagrams become vertically navigable lists or focusable carousels with visible controls; no microscopic node labels.
- Tables either preserve a labelled horizontal scroll region or transform to labelled definition lists. Do not silently truncate fields.
- All touch targets are at least 44×44px where practical.
- Long titles must wrap without clipping; headings are tested with the longest anticipated venture, blueprint, and person names.
- Hover-only affordances gain tap/keyboard equivalents.
- Horizontal scrolling is prohibited at page level.

## 27. Forms, consent, and communication flows

### 27.1 Contact and partnership enquiry

Fields: name, work email, organization, role, enquiry type, relevant venture/solution (optional), problem summary, desired timeline (optional), budget range only if necessary, how they heard about the Studio (optional), consent checkbox, and privacy notice. Validate on blur and on submit; errors appear beside the affected field and in an accessible summary.

On submission: show confirmation reference, expected response window only if operationally committed, data-use notice, and an alternative contact path. The system sends an acknowledgement without exposing recipients or internal routing.

### 27.2 Applications

Applications collect only what selection needs. Support save-and-return only after defining authentication and retention. Required uploads state supported formats, size limits, ownership rights, and accessibility alternative. Applicants can withdraw where legally and operationally appropriate. Recruiting communications never promise placement, employment, or certificate outcomes until confirmed.

### 27.3 Newsletter and event registration

Newsletter opt-in is unchecked by default, separated from other consent, and records source/page and timestamp. Event registration states capacity, waitlist, cancellation, timezone, accessibility request contact, and recording policy.

## 28. Analytics and measurement plan

Analytics exists to improve the product, not to create a dashboard of vanity metrics. Do not transmit sensitive form content, personal data, or authentication tokens to analytics vendors.

### 28.1 North-star and supporting measures

| Measure | Definition | Decision supported |
| --- | --- | --- |
| Qualified ecosystem exploration | Session viewing a venture or core documentation after home/entry page | Is positioning producing informed interest? |
| Document utility | Download, copy citation, related-content traversal, or return reading | Is research/knowledge useful? |
| Program completion | Verified completion of required program milestones | Is the learning system functioning? |
| Application quality | Reviewed applications meeting predefined baseline | Are program pages attracting the right audience? |
| Content freshness | Percentage of maintained content within its stated review window | Is the knowledge system credible? |

### 28.2 Required event taxonomy

Events: `page_view`, `nav_opened`, `nav_destination_selected`, `ecosystem_node_opened`, `venture_opened`, `filter_changed`, `search_submitted`, `search_result_opened`, `document_downloaded`, `citation_copied`, `application_started`, `application_submitted`, `contact_submitted`, `event_rsvp_completed`, `dashboard_task_state_changed`, `learning_module_completed`, `certificate_issued`.

Each event carries route, anonymous/session or authorized actor context as appropriate, content type, content ID, timestamp, and experiment/version context. Never put free-form form content in event payloads.

## 29. Technical architecture requirements

### 29.1 Content and rendering

Public content should be statically generated or server-rendered where appropriate, with incremental revalidation for changes. Content must be separated from presentation so that a venture or research item can be reused across index, detail, search, sitemap, related-content, and metadata views.

Route slugs are immutable after publication unless a redirect is created. Deleting content is exceptional: archive whenever a stable external link or historical record matters.

### 29.2 Asset handling

All images have meaningful alt text when informative; decorative assets use empty alt text. Publish focal point, attribution/license, date, and rights metadata where applicable. Use modern responsive formats and reserve layout space to avoid shift. Video has captions, transcript where substantive, poster, no autoplay with sound, and a reduced-bandwidth fallback.

### 29.3 Reliability

External integrations fail gracefully. A failed analytics, video, map, or optional embed must never prevent navigation or primary content from rendering. Forms use idempotency protections and preserve user input after recoverable failures. Critical dashboards expose useful retry state and do not show stale data as current without an “as of” timestamp.

### 29.4 Security baseline

Use HTTPS, secure session handling, CSRF protections where applicable, server-side authorization for every protected action, input validation, output encoding, rate limiting for public forms, secure file scanning/storage, secret management, and dependency monitoring. Admin actions that change roles, certificates, application decisions, public publication state, or integration settings are auditable.

## 30. Quality assurance plan

### 30.1 Definition of done for a route

A route is complete only when it has:

- Approved purpose, source-of-truth content, owner, and primary action.
- Unique metadata, canonical URL, Open Graph preview, and sitemap inclusion/exclusion decision.
- Compact, medium, and wide responsive verification.
- Keyboard navigation, focus order, semantic heading structure, labelled controls, and contrast verification.
- Loading, empty/no-result, error, and archive/status states where data-backed.
- Analytics events implemented and privacy reviewed.
- Performance review with images and third-party dependencies assessed.
- Content proofread, links checked, and dates/statuses verified.

### 30.2 Test matrix

| Area | Minimum tests |
| --- | --- |
| Navigation | Keyboard, Escape, focus return, touch menu, deep links, external links |
| Content | Missing author, long title, no related content, archived item, broken reference |
| Filters/search | Multiple filters, URL sharing, no results, clear action, keyboard selection |
| Documents | Long TOC, citations, print, 200% zoom, tables, downloads |
| Forms | Required fields, invalid email, server failure, duplicate submit, consent states |
| Auth | Unauthenticated redirect, role boundary, expired session, access-revoked state |
| Dashboard | Task transition validation, feedback, notifications, mobile view |
| Performance | Slow 4G, disabled JS baseline where relevant, image failure, external embed failure |
| Accessibility | Screen reader smoke test, keyboard-only flow, reduced motion, high zoom, contrast |

### 30.3 Browser support

Support current and previous major versions of Chrome, Safari, Firefox, and Edge, plus current mobile Safari and Chrome Android. Core reading, navigation, contact, applications, and account access must degrade safely when optional visual effects or enhanced browser APIs are unavailable.

## 31. Delivery governance

### 31.1 Ownership

| Area | Accountable owner | Key collaborators |
| --- | --- | --- |
| Product direction | Studio lead | Venture leads, program lead |
| Brand and design system | Design lead | Engineering, editorial |
| Content standards | Editorial/research lead | Venture owners, legal reviewer |
| Public platform | Engineering lead | Design, product, security |
| Programs | Program lead | Mentors, operations, recruiting |
| Data/privacy | Operations or designated privacy owner | Engineering, program admin |

### 31.2 Review cadence

- Weekly: active build, blockers, content readiness, and accessibility/performance regressions.
- Monthly: published-content freshness, broken-link audit, analytics insights, program-status accuracy.
- Quarterly: navigation/IA health, taxonomy duplication, blueprint maintenance, access roles, and privacy retention review.
- Per release: design QA, content QA, security review proportional to scope, and a go/no-go decision recorded by accountable owners.

### 31.3 Change control

Changes that affect navigation, content schemas, user-data collection, authorization, public claims, or design tokens require an RFC/decision record. The record states problem, proposed change, alternatives, dependencies, migration plan, owner, decision date, and review date. Small copy corrections and isolated visual fixes do not require a formal RFC.

## 32. Detailed release backlog

### Milestone A — Identity and information foundation

- Implement token system, fonts, base layout, header, footer, responsive navigation, and system-map primitive.
- Establish content schema for venture, research, blueprint, knowledge, person, program, and update.
- Create routing, metadata, sitemap, canonical strategy, error boundaries, and common loading/empty states.
- Publish an editorial style guide and content intake template.
- Acceptance: a visitor can navigate the full approved IA without broken links or ambiguous primary labels.

### Milestone B — Core Studio surfaces

- Build home, about, venture-building, venture index, and the four initial venture pages.
- Populate real source-verified venture copy and stage states.
- Build research, blueprint, and knowledge indexes plus reusable detail templates.
- Build search and URL-synced filters.
- Acceptance: every core item has related content, owner, status, date, and route-level metadata.

### Milestone C — People, programs, and editorial expansion

- Build team index/profile template, internship, fellowship, tracks, academy, community, journal, capabilities, solutions, services, experiments, engineering, and design-system routes.
- Add application/contact workflows with consent and operational routing.
- Acceptance: a prospective builder and prospective partner can complete their relevant path without contacting support for basic information.

### Milestone D — Authenticated operations

- Implement secure authentication, role model, dashboard, application tracking, projects, tasks, learning, certificates, notifications, and admin controls.
- Add audit log, retention controls, access review, and operational runbooks.
- Acceptance: an authorized operator can administer a cohort and evidence every material decision without spreadsheet-only workarounds.

### Milestone E — Optimization and stewardship

- Complete performance/accessibility remediation, analytics review, content freshness dashboard, migration/support procedures, and system documentation.
- Acceptance: all Phase 1–3 quality gates pass and each maintained content type has a named owner and review date.

## 33. Route-by-route page contracts

This section removes ambiguity from public-page implementation. A route may use a common template, but it must meet the contract for its content type.

### 33.1 `/about`

**Audience:** someone deciding whether the Studio is credible, compatible, and distinct.  
**Primary CTA:** “Explore venture building.”  
**Required sections:** mission; founding context; principles; venture-building engine; ecosystem map; operating model; selected proof; team entry point; contact path.  
**Do not include:** generic culture claims, unsupported partner logos, employee-count metrics without context, or a long founder biography that belongs on a profile.

### 33.2 `/venture-building`

**Audience:** founder, operating partner, or enterprise leader considering a collaboration.  
**Primary CTA:** “Start a conversation.”  
**Required sections:** engagement contexts; qualification criteria; seven-stage method; responsibilities split between Studio and partner; typical outputs by stage; decision gates; example artefacts; operating cadence; FAQ; enquiry CTA.  
**Required FAQ topics:** intellectual property, ownership, timing, confidentiality, funding assumptions, access to the Studio network, and what an early conversation does and does not commit either party to.

### 33.3 `/research`

**Audience:** operator, researcher, prospective partner, or builder.  
**Primary CTA:** open a research item.  
**Required UI:** featured item; category filters; topic/venture tags; author filter; latest-updated sort; text search; result count; a methodology/standards link; no-results state.  
**Card content:** type, title, abstract excerpt, author(s), publish/update date, version, estimated reading time when available, and tags.  
**Index rule:** research that has been superseded is excluded by default but discoverable through a status filter.

### 33.4 `/research/[slug]`

**Required metadata block:** content type, author, reviewer, first published date, last revised date, semantic version, estimated reading time, source disclosure, and license/download status.  
**Required body structure:** abstract; context; question; method; findings; implications; limitations; references; version history; related work.  
**Citation requirement:** provide a formatted citation in plain text and a copy action. The citation includes author, title, Studio, version, publication date, canonical URL, and access date placeholder only where the chosen citation style requires it.

### 33.5 `/blueprints` and `/blueprints/[slug]`

The index exposes maturity, system domain, format, compatibility, and maintenance status. The detail page must distinguish “read online,” “copy template,” and “download package”; a user should never discover a download is unavailable after initiating a flow. If a blueprint needs access approval, the page explains eligibility, expected response, and what can be read publicly.

### 33.6 `/knowledge`

The knowledge landing page is organized around tasks, not only document types. Suggested starting paths: “Start a venture,” “Run a discovery,” “Design a system,” “Ship an interface,” “Operate a project,” “Learn a discipline.” It also has a direct type filter for operators who already know what they need. Individual entries inherit the document contract in Section 18.

### 33.7 `/engineering` and `/design-system`

Engineering is a curated overview with links to public architecture, platform decisions, coding standards, release practices, AI systems, and open-source work. Do not expose internal infrastructure topology or vulnerabilities. The design system presents foundations, components, patterns, accessibility rules, and implementation examples. Component examples need usage guidance, variants, do/don’t examples, keyboard behavior, and associated tokens.

### 33.8 `/capabilities`, `/solutions`, and `/services`

Capabilities are a browsable internal vocabulary. Solutions explain a customer/problem outcome. Services explain a scoped collaboration offer. Cross-link the three deliberately, but preserve the distinction in headings, metadata, and CTA copy. A user should never be uncertain whether they are reading a Studio competency, a solution approach, or an available commercial service.

### 33.9 `/journal`

Journal entries are dated editorial updates. Required types: studio note, venture update, research perspective, builder note, and release note. Articles show author, date, type, tags, reading time if accurate, and related items. A journal entry is not a substitute for a research paper; claims that need methodology link to the relevant research or qualify their basis.

### 33.10 `/team` and `/team/[member]`

The team index includes a concise editor-approved group statement about how the Studio works. Profiles use photographs only when rights and consent exist; otherwise use a consistent identity treatment. Profile CTAs are constrained to permitted channels—never expose private email/phone by default.

### 33.11 `/internship`, `/fellowship`, `/fellowship/tracks`, `/academy`, `/community`

Program pages must use a shared status module so status vocabulary, dates, and application state cannot drift. Track pages are independently indexable and link up to their program. An application form is available only when the track/program accepts applications. When no program is open, retain high-value explanatory content and provide a notification-interest option only with separate consent.

## 34. Field-level content rules and validation

### 34.1 Universal fields

All publishable entities carry these fields unless explicitly inapplicable: `id`, `slug`, `title/name`, `summary`, `status`, `ownerId`, `visibility`, `createdAt`, `updatedAt`, `publishedAt`, `archivedAt`, `seoTitle`, `seoDescription`, `canonicalPath`, `tags`, and `relatedContentIds`.

Rules:

- `slug` is lowercase, hyphen-separated, unique per content type, and immutable post-publish except through redirect-backed migration.
- `summary` is 80–240 characters and independently understandable.
- `status` comes from the entity’s controlled vocabulary; it is never arbitrary free text.
- `ownerId` references an active internal owner, not a generic team label.
- `visibility` is one of `public`, `unlisted`, `authenticated`, `restricted`, `draft`, `archived`.
- `seoTitle` is 20–60 characters where practical; `seoDescription` is 120–160 characters where practical; neither should be padded with repeated brand terms.
- Dates include timezone on stored events; public date-only content is normalized consistently.

### 34.2 Venture field rules

`stage` must be one of `idea`, `research`, `validation`, `build`, `launch`, `scale`, `paused`, `archived`. `statusNote` is mandatory for `paused` and `archived`. `externalUrl` must be HTTPS and labelled as external. `problemStatement` must state affected user/organization and consequence. `claims` must reference source records. A venture cannot be marked `live` without a public availability statement or a documented reason to keep access private.

### 34.3 Research and citation validation

Each reference requires author/organization, title, publication/source, date when known, URL or persistent identifier when available, access date for web sources where needed, and source type. Broken reference links are checked at publish and on a scheduled audit. Quote excerpts are short, attributed, and used in accordance with source terms.

### 34.4 Asset validation

Required image fields: filename, alt text policy, attribution/rights, source, focal point, dimensions, format, and usage context. Images over the delivery budget are rejected or transformed. File uploads reject executable content and unsupported formats. The CMS should retain original asset metadata for audit without exposing sensitive EXIF/location data publicly.

## 35. Content workflow and editorial operations

### 35.1 Intake

Every new content request includes requested type, purpose, intended audience, owner, source materials, requested publication date, sensitivity classification, and success measure. Editorial rejects requests with no accountable owner, no usable source material, or a purpose that is only “we need content.”

### 35.2 Review

The author checks clarity, source completeness, accessibility, and link integrity. The reviewer checks factual accuracy, claim level, taxonomy, brand clarity, and whether the content duplicates an existing asset. Legal/privacy/security review is required for customer data, sensitive operations, regulated claims, personal information, or material security detail.

### 35.3 Publishing and maintenance

Publishing validates required metadata, heading structure, accessible media, redirects, and canonical link. Any significant correction generates an update note. A stale review notification goes to the owner before content is labelled stale; owners can confirm, update, archive, or transfer ownership. Orphaned content is escalated to the content lead.

### 35.4 Content service levels

| Content state | Review interval | Escalation |
| --- | --- | --- |
| Live venture status | Monthly or after material change | Venture lead |
| Research paper | 12 months or when evidence materially changes | Research owner |
| Maintained blueprint | 6 months | Blueprint owner |
| SOP/policy | 12 months or after process/regulatory change | Operations owner |
| Program page | Before each cycle and monthly during cycle | Program lead |
| Team profile | 12 months or role change | Person + team lead |

## 36. Data privacy, retention, and moderation

### 36.1 Data classification

Classify data as public, internal, confidential, restricted personal, or sensitive personal. The default is the least permissive classification consistent with the use case. Research participant material, candidate application information, employment-related data, and access credentials are never public content.

### 36.2 Retention requirements

Define retention periods before launch for enquiries, incomplete applications, submitted applications, event registrations, learning records, certificates, analytics logs, and audit logs. The platform must support deletion or anonymization requests where applicable, legal holds, and retention exceptions with authorized approval. “Keep indefinitely” is not an acceptable default.

### 36.3 Moderation

If community submissions, Discord integration, comments, or public profiles are introduced, they require a published code of conduct, reporting channel, response owner, enforcement ladder, and data-handling policy. Until this exists, do not ship an unmoderated public interaction surface.

## 37. Migration, redirects, and launch operations

### 37.1 Existing-site migration

Create an inventory of every current public URL, title, traffic signal if available, source content, target v2 route, redirect type, owner, and migration state. Preserve high-value existing routes such as the current home, team, and intern surfaces with 301 redirects when paths change. No route is removed without a redirect/archival decision.

### 37.2 Pre-launch checklist

- Domain, HTTPS, canonical host, robots, sitemap, and analytics consent configuration reviewed.
- All known inbound URLs mapped and tested.
- Contact/application destination inboxes monitored and autoresponses tested.
- Metadata/OG previews tested on major social and messaging platforms.
- Production environment secrets, permissions, backups, error monitoring, and incident contacts reviewed.
- Public legal/privacy/contact information verified.
- All Phase 1 route owners sign off on copy, status, and images.

### 37.3 Post-launch monitoring

Monitor errors, form conversion failures, search zero-result rate, broken links, route performance, accessibility regressions, and navigation exits daily for the first week, weekly for the first month, then per the regular cadence. Urgent corrections prioritize inaccurate public status, inaccessible core task, security/privacy issue, broken application/contact flow, and malformed redirect.

## 38. Detailed acceptance checklist

### Public content

- [ ] A new visitor can explain the Studio mission and name at least one venture after viewing the home page.
- [ ] Every top-level navigation destination is discoverable by keyboard and touch.
- [ ] Every public route has a unique page title, description, canonical URL, and share preview.
- [ ] Every visible status, stage, and accent has textual meaning independent of color.
- [ ] No research claim is published without an owner and supporting source/method context.
- [ ] Every downloadable artefact identifies what it is, its version, format, size, and access/license state.
- [ ] Every inactive/archived item has an accurate state and successor or context where relevant.

### Program and operational flows

- [ ] Program status is accurate, timestamped, and shared across all relevant routes.
- [ ] Application and contact forms provide accessible validation and recover safely from server failure.
- [ ] Administrative actions for applications, certificates, roles, and publishing have audit events.
- [ ] A user cannot access another user’s dashboard content by altering a URL or client-side state.
- [ ] Certificates cannot be issued, edited, or revoked without authorized role checks and recorded reason.

### Quality

- [ ] Core pages pass keyboard-only smoke tests and have visible focus states.
- [ ] Core flows are usable at 200% browser zoom and 320px viewport width.
- [ ] Reduced-motion mode preserves all content and essential state communication.
- [ ] Core LCP content is not blocked by decorative canvas, video, animation, or third-party scripts.
- [ ] Broken links, images, citations, and downloads are caught in pre-publish validation.
