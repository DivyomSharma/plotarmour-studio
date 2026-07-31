# 06 — Venture system

## Initial portfolio

Keystone: enterprise workforce infrastructure for recruitment, deployment, payroll, compliance, EOR, and facilities. VEDA: manufacturing operations spanning planning, quality, inventory, attendance, and dispatch. Verity: enterprise operations for field work, CRM, workflows, inspections, dashboards, and reporting. Convoke: talent/community infrastructure covering opportunities, events, fellowships, internships, sponsorships, and portfolios.

No portfolio entry may imply a customer base, launch date, funding status, technical capability, or market position that has not been approved and evidenced.

## Index contract

The ventures index supports domain, stage, status, and system-layer filtering. Each record exposes name, thesis, problem, domain, stage, status note, latest update, and route. Default ordering is Studio priority then latest meaningful update. “Future venture” entries must be clearly research-stage and cannot use invented branding.

## Detail-page contract

Every venture page follows: identity; overview; problem/customer; research; market; roadmap; architecture; product/brand; updates; related documents. Identity exposes availability and external property link if one exists. Problem includes current workaround and cost of inaction. Research separates evidence from hypothesis. Market references sources, scope, and limitations. Roadmaps use Now/Next/Later, not false calendar precision.

Architecture shows public-appropriate boundaries, integrations, data classifications, reliability/security principles, constraints, and decision records; it never leaks secrets. Updates are dated, versioned, permalinkable, and state what changed and why. Related documents connect this venture to research, blueprints, knowledge, people, and capabilities.

## Venture review

Venture status is reviewed monthly and whenever a material change occurs. A paused venture needs a status note; an archived venture needs archive date and successor/context. An owner must confirm public details before each major release.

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
