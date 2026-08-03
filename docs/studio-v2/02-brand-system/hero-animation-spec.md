# Hero Animation & Real-Time Liquid Reveal Specification

**Domain:** Brand & Design System  
**Document Type:** Technical Animation Specification  
**Status:** Active Design Contract  
**Target File:** `src/components/HeroScene.tsx` and `src/components/StudioHomepage.tsx`

---

## 1. Intro PageLoader System

Before the homepage mounts, a full-screen modal loader locks scrolling and performs an eased count-up animation.

```
+----------------------------------------+
|                                        |
|         ▲ PLOTARMOUR                   |
|   Bold ideas, shipped with precision.   |
|                                        |
|   [=====================>             ] |
|   LOADING                          074 |
+----------------------------------------+
```

*   **HTML Structure**: Fixed full-screen container (`position: fixed; inset: 0; z-index: 120`) colored in deep neutral `#050505` with bottom rounded corners (`border-radius: 0 0 2rem 2rem`).
*   **Counting Logic**: Drive progress `0` to `100` over `1300ms` using `easeInOutCubic` mapping:
    $$\text{ease}(t) = t < 0.5 ? 4t^3 : 1 - \frac{(-2t + 2)^3}{2}$$
*   **Counter Typography**: Tabular-nums monospace (`font-mono`) zero-padded to three digits (e.g., `000` → `042` → `100`).
*   **Exit Transition**: Once count hits `100`, slide the loader panel up (`translateY(0%)` to `translateY(-100%)`) using spring physics:
    *   Tension: `220`, Friction: `30` (equivalent to `cubic-bezier(0.22, 1, 0.36, 1)` over `700ms`).
    *   Simultaneously fade the loader interior text (`opacity: 1` → `0`, `translateY: 0` → `-12px`).

---

## 2. Real-Time Canvas Liquid Reveal

The background of the Hero section features a cursor-trail reveal that paints the technical CAD wireframe blueprint over the default architectural render.

```
       [Cursor Move]
             │
             ▼ (Brush Trail)
+──────────────────────────+
|  Base Photo  /  \  Wire  |
|  (after.jpg) \  /  frame |
|               \/ (before)|
+──────────────────────────+
```

### A. Asset Mapping (Do not swap)
*   **Base Under-Layer Image**: `public/hero/after.jpg` (Physical glass-encased server atrium at night, showing sleek black server cabinets, dark steel structural pillars, glass reflections, and glowing purple fiber-optic cables running along the structural frames).
*   **Reveal Brush-Layer Image**: `public/hero/before.jpg` (Technical wireframe schematic of the multi-story server atrium, showing server rack bays, cable routes, and coordinates in clean glowing purple lines on a black background).








### B. Execution Parameters
*   **Brush Radius**: `143px` (multiplied by `devicePixelRatio` to prevent blur on Retina displays).
*   **Decay Speed**: `0.016` per frame.
*   **Step Interpolation**: To prevent gaps on fast pointer movements, calculate the distance between the last mouse coordinates and new coordinates. If `distance > step`, interpolate intermediate coordinates:
    $$\text{step} = \max(\text{radius} \times 0.3, 1)$$

### C. Render Loop (rAF)
1.  **Fading**: On every frame tick, paint a semi-transparent black rectangle over the canvas using `globalCompositeOperation = 'destination-out'` and `fillStyle = rgba(0,0,0, decay)`. This makes the reveal trail fade out smoothly.
2.  **Drawing**:
    *   Create an offscreen **cover** canvas matching the viewport aspect ratio, containing the wireframe blueprint image (`before.jpg`).
    *   For each cursor coordinate, draw a radial gradient circle on an offscreen **brush** canvas (opaque center fading to alpha zero).
    *   Set `globalCompositeOperation = 'source-in'` on the brush canvas and draw the matching pixels from the cover canvas.
    *   Transfer the brush trail onto the main visible canvas using `source-over`.
3.  **Reduced Motion Option**: If `prefers-reduced-motion` is active, skip all canvas paint loops and display only the static base image.

---

## 4. Staggered Text Reveals

Typography reveals play once as the text elements scroll into view, gated on the intro page loader being completely unmounted.

### A. Headline Line Reveal
*   **Target**: Hero Display Heading (`Every company begins as research.`).
*   **Mechanism**: Wrap each line in a `div` styled with `overflow: hidden`. Translate lines up `Y: 100% → 0%` and fade `opacity: 0 → 1`.
*   **Animation**: `lineStagger = 120ms` per line, `duration = 900ms`, easing `cubic-bezier(0.215, 0.61, 0.355, 1)` (easeOutCubic).

### B. Manifesto Word Reveal
*   **Target**: Studio Manifesto essays.
*   **Mechanism**: Split paragraph strings by spaces into word blocks wrapped in `span` clips.
*   **Animation**: `wordStagger = 35ms` per word, `duration = 700ms`, easing `cubic-bezier(0.165, 0.84, 0.44, 1)` (easeOutQuart).

---

## 5. Header Clock & Modal System

*   **Local Time Chip**: Overlayed in a frosted graphite shell (`backdrop-filter: blur(12px) bg-black/60 border border-[#1A1A1A]`). Contains a live tick updating time and date strings every 1s.
*   **Spring-Based Modals**: All action dialog overlays animate their panels entering and exiting using spring parameters `{tension:260, friction:30}` (snappy transitions with zero overshoot).
