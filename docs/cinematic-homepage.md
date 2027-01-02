# PlotArmour — connected enterprise homepage

This replaces the corporate homepage's Spline robot and repeated static ecosystem chapters with a single scroll-led real-time Three.js model and an editorial business journey. It is not a claim that PlotArmour owns the illustrated sites, has delivered the illustrated engagement, or that all customers need every capability.

## Narrative and visual intent

- One opening view of the connected enterprise, followed by six normal-flow HTML chapters: Keystone (diagnose), Studio (design and build), Verity (run), Relay (grow), Merch (deliver), Store (launch commerce).
- Model layers separate and the camera moves toward the active stage as the visitor scrolls. Each stage also has direct links, accessible selection, previous/next, reset, drag and pause controls. Users remain in charge of scrolling.
- On desktop the model stays sticky to the right. On phones it uses a compact sticky view; reduced-motion and short-height layouts use ordinary flow and a static rendered reference. No external hero scene service or raster website mockup is substituted for the 3D scene.
- Keep all venture names/readiness and action destinations aligned with `src/content/ecosystem.ts`. The six descriptions illustrate a possible business journey, not guaranteed integration or measured client results.
- Preserve existing SiteHeader, Footer, client work, pathways, emerging initiatives and contact page. The actual buyer flows, domain destinations, auth, database, forms, sitemap route registry, hosting and deployment settings are unchanged.

## Engineering and acceptance

The model loads after visibility and idle scheduling, initializes at most one renderer, caps DPR and shadows, suspends when hidden/out of view, and disposes listeners, observers, renderer, materials, textures and geometries when the route unmounts. Scroll progress updates model refs rather than forcing React to rerender every frame. Reduced-motion starts with a real static image, and WebGL failures retain readable content and navigation. The 3D scene is original programmatically modelled geometry with bevelled champagne-metal slabs, warm studio lighting, glazed partitions, workspace and showroom detail, a gold routing line and per-layer material batching, not a claim of a photographic site or built client system.

To verify: start Vite locally with non-production environment values, open `/` and inspect at 1440×900, 390×844 and 320×700. Check a real scroll into each stage, stress rapid stage changes, keyboard next/previous/arrow keys, pointer rotation, pause and reset, mobile scrolling, reduced motion/static fallback, destination links, no horizontal overflow, and navigation to and back from `/ventures`. Do not submit real enquiries during tests. Verify the full site prerender and production deployment separately before claiming live status.

## Release refinements

The final art direction follows the reviewed warm-monochrome architectural concept. The scene is a real-time stylised miniature, not a photographic render. Static furniture is batched by material within each selectable level to reduce draw calls; textures are procedural and local. The accessible static fallback comes from the actual rendered model. Delivered-work stories now use full-width editorial splits instead of card grids. The prerender script explicitly uses reduced motion so the text and links remain crawlable without requiring a GPU.

Deploy only from the merged main branch to the existing PlotArmour Studio project; verify the current production domain and the six chapter labels. Do not change database, domain routing, billing, or secrets during the release.
