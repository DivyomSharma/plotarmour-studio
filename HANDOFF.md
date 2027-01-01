# Handoff

Last updated: 2027-01-01

## State
- `main` holds all reviewed work. PRs #16 (real 404s), #18 (Verity demo CTA) and #24 (Keystone page, `apps/keystone/`) were merged on 2027-01-01.
- The merged tree passed a local `npm run build` (58/58 routes prerendered). The build needs `.env.local`; without it every prerender waits on a blank page.
- `tsc -p tsconfig.app.json` reports errors in FloatingContact, Fields and several admin views. The three merged PRs did not touch those files.
- Merged remote branches were deleted. Each can be restored from its pull request.

## Production
- `53992ab` (typing headline) was deployed on 2027-01-01 with `vercel deploy --prod` and serves `www.plotarmour.in`. The earlier `72dc14f` deploy had all 58 sitemap URLs at 200 and unknown URLs at 404.
- Deploy from the Vercel account `divosharma`, team `divyom-sharmas-projects`, project `plotarmour-studio`. The older `divo1803` login gets `402` (team blocked).
- Deploy from a clean checkout of `main`, because the main checkout holds uncommitted work.

- The homepage headline types and erases (`HomeHero.tsx`). The caret is a box-shadow on the typed text: a border or extra element there rewraps the line at 1440px.

## Next step
- A push to `main` does not appear to deploy by itself: none was listed 45 seconds after a push on 2027-01-01. Check the project's Git connection in Vercel, or keep deploying by CLI.

## Open
- Keystone is live at `keystone.plotarmour.in`: Vercel project `keystone` (same team), deployed by CLI from `apps/keystone/site`, no Git connection. DNS is a proxied CNAME plus a `_vercel` TXT in Cloudflare. The venture page, home page and footer link to it (on `fix/keystone-funnel`, not yet deployed).
- Keystone runs the 3D operating model from PR #26. Its layer names (Supply, Operations, People, Systems) are shared by the buttons, model labels and next section.
- `claude/eager-goodall-13tbka` (Remotion brand film, 2026-10-12, no PR) is unmerged. `lovable-fallback` is kept and has nothing that `main` lacks.
- Uncommitted local work in `trailer/` and `assets/generated/work-covers/` was left as found.
- GitHub writes need the `DivyomSharma` account; `theverityai-dev` is read-only on this repo.
- Keystone keeps functional text at 11px or larger (end of `cinematic.css`).
- Keystone glass styles live in `glass.css` and `glass.js`. Header refraction is Chromium only; other browsers get frosted blur. The header is an SVG filter under a strict CSP, so no inline style attributes.
- A full ecosystem audit from 2027-01-01 is kept outside this public repo: `D:/Code/pa-audit-2027-01-01.md`.
- Branch `fix/keystone-funnel` (worktree `D:/Code/cxw/pa-fix`, not pushed): Keystone links, Keystone enquiry form writing to `contact_submissions`, PRO1ST link, unused team component removed.
- BLOCKER (2027-01-01): the Supabase host used by the live site does not resolve (NXDOMAIN on public DNS), most likely a paused or removed project. Every live form that writes to it fails until the project is restored. Deploy the new Keystone form after that, then send one real test enquiry.
