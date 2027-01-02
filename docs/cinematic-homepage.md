# PlotArmour corporate homepage: the enterprise chevron

The corporate front door presents one business with six independently usable capabilities. The earlier stacked miniature office has been replaced: six precision-machined components create a single connected chevron inspired by the existing brand mark. The visual is illustrative; neither its objects nor the software-ready states imply a real premises or an existing integration.

## Motion and loading

The hero uses an original ray-traced 3D still (WebP); the six camera views reveal each physical component as the visitor scrolls. Native scrolling, a sticky desktop image and short opacity/camera-style scale transitions give continuity without requiring WebGL on first paint. The current and next image decode progressively. Narrow devices receive inline images; reduced-motion preferences disable CSS transitions and use the native reading flow. The entire story remains ordinary HTML with semantic headings, links and disclosure of each venture's readiness.

An optional “Explore in 3D” opens a native dialog and lazy-loads Three.js plus an original GLB mesh. It renders on interaction and resize, with short camera transitions when choosing a component. Keyboard buttons focus components and reset/zoom; pointer drag and pinch remain optional. The viewer handles unavailable WebGL with the same overview still. Closing the dialog disposes renderer, scene geometry and listeners. No remotely loaded models, animated backgrounds or new packages.

## Reproduction and asset provenance

All geometry, surface treatments and lighting are original and scripted in Blender (see `docs/visuals/enterprise-scene.py`). To re-render, use:

```sh
ENTERPRISE_OUTPUT_DIR=/tmp/plotarmour-enterprise RENDER_MODE=final blender -b -t 8 -P docs/visuals/enterprise-scene.py
```

The script exports `enterprise.glb` and `frame-0.png` through `frame-6.png`. The latter correspond to overview, Keystone, Studio, Verity, Relay, Merch and Store. Render output is denoised using FFmpeg's non-local-means filter and encoded at WebP quality 86. No stock photo or generated text/logo is embedded in the scene.

The page retains the existing PlotArmour brand header and actual CSS typography, one primary hero CTA, all six verified public venture entries, client-work proof and business pathways. Early initiatives and founder information remain available on their own pages, rather than extending the primary homepage.

The production build must still use the repository's normal route prerender, sitemap and metadata configuration; do not remove canonical URLs or invent product readiness to simplify the visual.
