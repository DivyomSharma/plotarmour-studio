# Connected enterprise model

The four-level architectural design is modelled explicitly from PlotArmour's approved direction using original geometry, not a screenshot or external stock model. Keystone/advisory and sourcing, Studio, Verity and Relay, and Merch/Store are connected by a continuous warm light path. The six chapters use distinct camera locations in that same model. Geometry, office furnishing, garment shells, display details, people, leafy plants, packaging, and materials are generated in Blender.

Reproduce:
1. Blender 4.3+ headless (Cycles). Set `ENTERPRISE_OUTPUT_DIR` to a writable output folder. `RENDER_MODE=preview blender -b -P docs/visuals/enterprise-scene.py` creates a draft; `RENDER_MODE=frames` creates the seven final camera images; `RENDER_MODE=model` creates the uncompressed GLB. `RENDER_MODE=release` performs both.
2. Use the optional offline Intel OIDN processing script (`oidn==0.2.1`, NumPy, Pillow in an isolated environment) on each completed render: `python docs/visuals/denoise-enterprise.py frame-0.png scene-0.webp`. Repeat for 0–6. These are offline raytraced camera views; material microtexture uses procedural shaders. Viewer GLB uses exportable base material parameters; lighting differs slightly.
3. `node docs/visuals/compress-enterprise.mjs enterprise.glb enterprise-compressed.glb` losslessly compresses the GLB. Place the compressed binary as `public/images/enterprise/enterprise.glb` and the seven camera images next to it.
4. Test the browser route, reduced motion, loading fallback and optional real model viewer. Initial hero loads only one WebP; no WebGL code or model on cold initial navigation until explicitly opened.

The visuals are illustrative scale models of capability pathways, not proof of a facility or staff.
