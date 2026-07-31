# 03 — Information architecture and navigation

## Route taxonomy

Top-level public areas are Studio (`/`, `/about`, `/venture-building`, `/team`, `/journal`), Ecosystem (`/ventures`, `/research`, `/blueprints`, `/knowledge`, `/engineering`, `/design-system`), Discovery (`/capabilities`, `/solutions`, `/services`, `/experiments`), and Programs (`/internship`, `/fellowship`, `/fellowship/tracks`, `/academy`, `/community`). Authenticated areas begin at `/dashboard`; operations begin at `/admin`.

Detail routes use stable slugs: `/ventures/[slug]`, `/research/[slug]`, `/blueprints/[slug]`, and `/team/[member]`. A slug change creates a permanent redirect; it never silently breaks a citation, external share, or search result.

## Navigation rules

The header groups destinations by user intent, not internal department. Desktop menus may use a mega-menu, but every primary destination is a direct link and the menu is keyboard navigable. Mobile uses a dialog with accordion groups, Escape-to-close, focus trap, and focus return. The footer repeats all primary destinations plus legal/support links.

Every detail page has breadcrumbs and a context-specific table of contents. Long document sections receive stable heading anchors. Related content is selected through a documented relationship—shared venture, author, capability, dependency, or topic—and has a reason that can be inspected in the content model.

## Search and filters

Global search indexes only publishable content. It supports keyboard controls, type labels, excerpts, accessible no-result state, and filtering by content type. Filters persist in the URL, show active selection state and result count, and have a visible clear action. Search never indexes drafts, application data, restricted blueprints, admin records, or private documents.

## Redirects and not-found

The 404 route must explain that the location was not found, offer search and primary destinations, and preserve query terms when useful. Archived content keeps its URL and displays the archive date, reason/known context, and successor where one exists. Current pages never use a 404 to represent an unpublished future route.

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
