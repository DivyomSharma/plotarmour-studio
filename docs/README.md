# PlotArmour Studio v2 documentation

This directory is the engineering and product source of truth for PlotArmour Studio v2. Read [the master PRD](./plotarmour-studio-v2-prd.md) first, then use the folder map below for implementation detail. A feature is not ready to build until its route, content, ownership, data, state, and acceptance requirements are defined here.

| Folder | Scope | Read when |
| --- | --- | --- |
| [`studio-v2/00-governance`](./studio-v2/00-governance/README.md) | Product rules, ownership, vocabulary, decisions | Starting any feature or content type |
| [`studio-v2/01-vision`](./studio-v2/01-vision/README.md) | Mission, positioning, audiences, venture model | Writing product/brand copy or prioritising work |
| [`studio-v2/02-brand-system`](./studio-v2/02-brand-system/README.md) | Visual system, tokens, motion, accessibility | Designing any interface or artefact |
| [`studio-v2/03-information-architecture`](./studio-v2/03-information-architecture/README.md) | Full route inventory, navigation, search, redirects | Adding/changing a route or taxonomy |
| [`studio-v2/04-public-website`](./studio-v2/04-public-website/README.md) | Home and public page contracts | Building marketing/editorial routes |
| [`studio-v2/05-capabilities-ecosystem`](./studio-v2/05-capabilities-ecosystem/README.md) | Capabilities, solutions, services, experiments | Building commercial/discovery surfaces |
| [`studio-v2/06-ventures`](./studio-v2/06-ventures/README.md) | Venture index, detail template, roadmaps | Publishing venture work |
| [`studio-v2/07-research-knowledge`](./studio-v2/07-research-knowledge/README.md) | Research, blueprints, knowledge, engineering docs | Publishing/reusing operational knowledge |
| [`studio-v2/08-people-programs`](./studio-v2/08-people-programs/README.md) | Team, internship, fellowship, academy, community | Building people and program pathways |
| [`studio-v2/09-platform`](./studio-v2/09-platform/README.md) | Dashboard, admin, roles, security, data | Implementing authenticated flows |
| [`studio-v2/10-delivery`](./studio-v2/10-delivery/README.md) | Analytics, QA, release, migration, operations | Preparing/reviewing a release |

If a folder conflicts with the master PRD, the master PRD wins until the discrepancy is resolved through a documented decision record.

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
