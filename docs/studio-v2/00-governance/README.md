# 00 — Governance and shared rules

## Purpose

This folder governs how PlotArmour Studio is specified, built, published, and maintained. It prevents a polished surface from becoming an undocumented collection of pages.

## Normative language

- **Must**: required for release.
- **Should**: expected unless an approved exception exists.
- **May**: optional, provided it does not compromise a higher-order requirement.

Priorities are: legal/privacy/accessibility, truthfulness, task completion, information clarity, performance/resilience, then aesthetic expression.

## Source-of-truth order

1. Legal, privacy, security, and accessibility obligations.
2. Approved decision records and content owners.
3. `docs/plotarmour-studio-v2-prd.md`.
4. This modular documentation system.
5. Design files, tickets, and implementation notes.

## Required decision record

A decision record is required for a new route, a public claim, a content-schema change, data collection, role/permission change, taxonomy change, token change, external integration, or breaking migration. Record: ID, date, owner, context, decision, alternatives, consequences, dependencies, migration/rollback, review date, and links to changed routes/content. Never use chat history as the only record of a material decision.

## Shared vocabulary

**Studio** is the venture-building organization. **Venture** is a company/product in the ecosystem. **System layer** is a shared Studio function—Research Lab, Design Lab, Engineering Lab, Blueprint Library, or Knowledge Base. **Artefact** is a published research paper, blueprint, document, update, interface, or validated evidence. **Owner** is a named accountable person; a team name alone is insufficient. **Status** describes current publication/operating state; **stage** describes lifecycle position.

Controlled venture stages are `idea`, `research`, `validation`, `build`, `launch`, `scale`, `paused`, and `archived`. Controlled visibility is `public`, `unlisted`, `authenticated`, `restricted`, `draft`, and `archived`. A page must display its status in language users understand; never expose only an internal enum.

## Content ownership

Every published item has a content owner, technical owner where applicable, last verified date, review date, and escalation path. Content without an owner is draft by default. Ownership transfer requires a recorded acknowledgement from the new owner. When a person leaves, their content is reassigned or archived within 30 days.

## Definition of ready

Before design or engineering begins, a feature has: audience, problem, success measure, route, owner, content/data sources, permissions, primary and secondary actions, empty/loading/error/archived states, accessibility risk, analytics events, and acceptance criteria. Missing any of these means discovery is incomplete, not that engineering should guess.

## Implementation assurance checklist

1. A named owner confirms the document remains accurate before any related route or workflow is released.
2. The requirement is traceable to a user task, operational need, legal obligation, or approved product decision.
3. The visible interface communicates its state in text and does not rely on color, animation, or hover alone.
4. The content model has a documented source of truth and does not duplicate mutable data across pages.
5. Public language distinguishes evidence, hypothesis, editorial perspective, and unavailable information.
6. The implementation defines compact, medium, and wide viewport behavior without page-level horizontal scrolling.
7. All focusable controls have a visible focus indicator, accessible name, keyboard operation, and sensible focus order.
8. Loading, empty, error, denied-access, and archived states are intentionally designed and verified.
9. URLs are stable, shareable, canonicalized where needed, and redirected when a published path changes.
10. Metadata, structured data, share previews, and sitemap behavior are reviewed before publication.
11. Sensitive data and restricted content remain inaccessible through search, client state, URLs, analytics, or cached output.
12. The system continues to provide primary content and navigation if optional analytics, media, or embeds fail.
13. Motion is purposeful, content is never gated behind it, and reduced-motion preferences preserve all meaning.
14. Body text, controls, and status indicators meet required contrast and zoom behavior on the production palette.
15. Images, downloads, tables, diagrams, and videos have accessible equivalents, labels, or descriptive alternatives.
16. The route and content type emit approved analytics without transmitting form text or personal/sensitive data.
17. Assertions, names, dates, status, and claims are fact-checked by the accountable owner before publishing.
18. A future reviewer can determine why this decision exists, who approved it, and when it must be reconsidered.
19. Dependencies and predecessor/successor content are linked instead of recreated as disconnected pages.
20. The release checklist includes functional, responsive, accessibility, performance, privacy, and editorial evidence.
21. Tests include long content, missing optional fields, stale content, broken links, slow network, and retry behavior.
22. No component or route invents unsupported metrics, customer outcomes, venture state, market size, or programme availability.
23. An external link clearly communicates destination context and uses safe opening behavior where appropriate.
24. Forms have field-level errors, error summaries, recoverable submission failure behavior, and clear data-use notice.
25. Access and role rules are enforced on the server for every protected resource and state-changing action.
26. The design uses approved tokens and semantic roles instead of one-off color, spacing, elevation, or typography values.
27. The implementation stays inside performance budget and reserves media layout space to prevent visual shift.
28. Content has an explicit maintenance/review interval and escalation route when it becomes stale or ownerless.
29. All user-facing dates distinguish publication, update, deadline, event, and review dates where that distinction matters.
30. A release cannot mark this area complete until each relevant acceptance condition has recorded verification evidence.
31. The primary action is labelled with a specific verb and destination, not an ambiguous generic call to action.
32. Error copy states what happened, what is still available, and the next safe action without exposing internal detail.
33. Filters and search remain URL-addressable, clearable, keyboard navigable, and truthful about result count.
34. The route gracefully handles no related content, no results, no available download, and unavailable upstream data.
35. Versioned artefacts display version, owner, update date, status, and successor or archive context where applicable.
36. Reviewers test with real representative content rather than short placeholder labels and empty visual compositions.
37. The implementation has no unannounced privacy-impacting integration, telemetry vendor, or public data exposure.
38. Requirements that cannot be met are recorded as explicit exceptions with owner, risk, mitigation, and expiry/review date.
39. The release owner verifies monitoring, support contacts, and incident escalation paths before enabling high-intent flows.
40. Documentation changes travel with code and operational changes so future builders can rely on the stated behavior.
