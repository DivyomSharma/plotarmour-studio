# Corporate site audit remediation — 1 January 2027

Scope: existing main-site visual design, layout components, hero robot, Spline scene, colour tokens, media and motion remain unchanged. The Keystone standalone app is intentionally out of scope.

## Changes
- Buyer-first positioning and first-class Keystone advisory path; scoped offers separate from developing and exploratory product concepts.
- Personal projects no longer published as PlotArmour ventures; old links show a noindex not-found page instead of unrelated redirects.
- Public team uses static leadership, not an internal sheet's live roster. Owner must separately restrict the upstream sheet if public.
- Delivered work separated from example system blueprints, now on Solutions.
- Contact includes a Keystone intake path, errors and retry, consent notice; no contact submitted in testing. Newsletter retains the existing storage path.
- Metadata, sitemap/LLM index and source content reconciled; context menu restored; skip link and preview-only auth clarification.

## Owner review / production gates
- Confirm current leadership roles, public case-study permission and testimonials, verified metrics, engagement terms, compliance and delivery capacity; no unsupported counts or credentials added.
- Review privacy notice with the real data handling, processors, retention, unsubscribe, recruitment and regional requirements; not a representation of complete legal compliance.
- Verify contact/newsletter insert policy, rate limits, spam controls and operator receipt with authorized staging test data; do not use live customer records.
- Production must be verified after approved merge/deployment, including real mobile and desktop, screen reader/keyboard, robot behaviour, navigation and forms; no DNS/hosting changes in this PR.
- Retired pages use noindex headers and render a not-found state. Static SPA fallback may still return HTTP 200; use host-level 404/410 when routing access is available, and request search index refresh after release.
- Performance, security and accessibility require full environment checks; no Lighthouse score or production verification is claimed.

## Source verification (initial commit)
- TypeScript compiler transpile syntax checks: all 27 changed TS/TSX/MJS files parsed with zero syntax diagnostics. This is not a full typecheck or application build.
- 13 targeted static checks passed: byte-identical hero robot URL/load/render logic, five public venture profiles excluding retired names, no roster fetch, no public numeric figure component usage in About/Work, proof and blueprints separated, Keystone intake and privacy routes, retired routes excluded from sitemap with a noindex header, context-menu restored, no standalone app or style/media changes.
- GitHub compare confirms exact changed file scope. GitHub Actions returned no push or pull_request workflow runs and no combined status checks on the initial commit. No private authenticated local checkout was available; full dependency build and rendered branch testing remain unverified.

- Follow-up: all 11 modified TS/TSX modules in the follow-up also passed transpile syntax parsing with zero diagnostics. Final head includes 32 unique changed files; the two new public modules are privacy and homepage metadata changes (homepage module existed previously).
