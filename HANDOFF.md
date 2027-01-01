# Handoff

Last updated: 2027-01-01

## State
- `main` holds all reviewed work. PRs #16 (real 404s), #18 (Verity demo CTA) and #24 (Keystone page, `apps/keystone/`) were merged on 2027-01-01.
- The merged tree passed a local `npm run build` (58/58 routes prerendered). The build needs `.env.local`; without it every prerender waits on a blank page.
- `tsc -p tsconfig.app.json` reports errors in FloatingContact, Fields, TeamPreviewSection and two admin views. The three merged PRs did not touch those files.
- Merged remote branches were deleted. Each can be restored from its pull request.

## Blocked: production deploy
- The last production deployment GitHub records is `e37ed5c` (2026-12-17). Nothing after it is live.
- The Vercel CLI returns `402`: "Your Team exceeded our fair use limits and has been blocked" (team `divoproject`, project `plotarmour-studio`). See http://vercel.link/fair-use.

## Next step
1. Owner resolves the block with Vercel (dashboard or support).
2. Deploy current `main`, then check that `/`, every sitemap URL and `/intern/apply` return 200 and an unknown URL returns 404.

## Open
- Keystone is not deployed. It needs its own project rooted at `apps/keystone/site` and the `keystone.plotarmour.in` domain. Its `static-check.py` was not run here (`lxml` missing).
- `claude/eager-goodall-13tbka` (Remotion brand film, 2026-10-12, no PR) is unmerged. `lovable-fallback` is kept and has nothing that `main` lacks.
- Uncommitted local work in `trailer/` and `assets/generated/work-covers/` was left as found.
- GitHub writes need the `DivyomSharma` account; `theverityai-dev` is read-only on this repo.
