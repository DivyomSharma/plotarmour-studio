# 10 — Delivery, analytics, quality, and operations

## Analytics

Measure qualified ecosystem exploration, document utility, program completion, application quality, and content freshness. Events include navigation, ecosystem node opening, content filtering/search, document download/citation, contact/application submission, task progress, learning completion, and certificate issuance. Do not send free-text forms, sensitive data, tokens, or private content to analytics.

## Quality gates

Every route must have content owner, source, metadata, responsive check, keyboard/focus check, accessible semantics, contrast check, loading/error/empty/archive states, link verification, analytics, and performance review. Test at 320, 375, 768, 1024, 1280, and 1440px; at 200% zoom; with reduced motion; keyboard-only; and screen reader smoke testing.

Core public performance target is LCP below 2.5 seconds on realistic 4G/mobile hardware. Do not block primary content with 3D, video, telemetry, maps, or decorative animation. Optional integrations fail without breaking reading, navigation, or submission.

## Release and migration

Inventory every current URL, title, target, redirect, owner, and migration state. Use durable redirects where paths change. Before launch verify canonical host/HTTPS, sitemap/robots, share previews, forms, inbox routing, privacy/legal links, secrets, backups, monitoring, public-status accuracy, and rollback ownership. Post-launch watch failures, zero-result search, broken links, route performance, accessibility regressions, and form completion daily for week one.

## Delivery phases

Foundation: identity/tokens, routes, schema, navigation, errors/metadata. Core Studio: home, method, ventures, research, blueprints, knowledge, search. Programs: people, tracks, content expansion, forms. Platform: auth, dashboard, admin, audit. Stewardship: optimization, content freshness, operational runbooks. A phase is complete only when its acceptance criteria—not its UI screenshots—are satisfied.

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
