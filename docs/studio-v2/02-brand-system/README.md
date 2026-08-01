# 02 — Brand and design system

## Reference direction

The approved direction is a dark, technical operating-manual system: near-black planes, fine neutral rules, controlled monospaced metadata, precise diagrams, industrial/architectural photography, and semantic color. The intended scene is a quiet technical studio at night—not cyberpunk decoration, generic SaaS dark mode, or a gaming interface.

## Foundations

| Role | Token/value | Rule |
| --- | --- | --- |
| Canvas | `#050505` | Default page surface |
| Raised surface | `#0D0D0D` | Use only for hierarchy, not every section |
| Divider | `#1A1A1A` | Fine boundaries and selected states |
| Primary ink | `#FAFAFA` | Primary copy and vital controls |
| Muted ink | `#A1A1A1` | Secondary copy only after contrast check |
| Research | `#2563EB` | Research/validation meaning |
| Engineering | `#22C55E` | Engineering/infrastructure meaning |
| AI | `#A855F7` | AI system meaning |
| Experiments | `#F97316` | Provisional work |
| Journal | `#E11D48` | Editorial update meaning |
| Operations | `#FACC15` | Operational-scale meaning |


Use Inter Tight for display headings, Inter for body/UI, JetBrains Mono for identifiers, timestamps, version/status data, and code. Headlines use balanced wrapping and tracking no tighter than `-0.04em`; prose stays within 65–75ch.

## Component rules

Information hierarchy must come from composition, typography, whitespace, and meaningful boundaries—not repeated cards. Cards use maximum 16px radii. Avoid gradient text, large soft shadows paired with borders, decorative grid backgrounds, thick side accents, and generic glass surfaces. Accent color denotes a system/state; it never exists only to make a panel look lively.

## Motion and imagery

Motion explains relation or state: focused ecosystem node, route transition, disclosure, pipeline progress, or document navigation. Use 160/240/420ms duration tokens; content is visible before motion triggers. Reduced motion removes parallax and autonomous diagram movement.

Use real machinery, technical environments, source artefacts, server/engineering scenes, sketches, blueprints, and people doing work. Informative images need descriptions; decorative images use empty alt text. Every visual has ownership/rights and focal-point data.

## Accessibility requirement

Normal text has 4.5:1 contrast; large text and essential UI boundaries have 3:1. Color never bears status alone. Focus indicators are visible on the dark canvas. 200% zoom, narrow screens, keyboard-only use, screen readers, and reduced motion are acceptance conditions, not later polish.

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
