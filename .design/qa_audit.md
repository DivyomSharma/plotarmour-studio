# Design QA Audit: plotarmour-studio

This document presents a Design QA audit of the front-end implementation in the `plotarmour-studio` repository. It outlines layout dead-ends, syntax and dependency bugs, typography compromises, and right-click access violations.

---

## 1. Syntax, Imports & Routing Conflicts

### Broken Next.js Imports in Vite SPA Environment
* **Location**: `src/views/Intern.tsx` (line 6), `src/views/Team.tsx` (line 6)
* **Issue**: These pages import `Link` from `'next/link'` instead of `'react-router-dom'`.
* **Resulting Bugs**:
  * **Runtime Routing Failure**: `plotarmour-studio` is compiled with Vite and React Router. Importing `next/link` outside Next.js's router context will cause immediate compilation crashes or severe client-side runtime errors.
  * **Wrong Property Attributes**: The links use the Next.js `<Link href="...">` syntax. In `react-router-dom`, they must use `<Link to="...">`.

---

## 2. Layout Flow, Gaps & Spacing

### Non-Responsive Hairline Margins
* **Location**: Homepage (`src/components/StudioHomepage.tsx` lines 171-174).
* **Issue**: Content sections are divided using `<div className="container-studio my-36">` wrapping a 1px height divider.
* **Resulting Bugs**:
  * **Layout Gap Bloating**: `my-36` translates to 144px top and bottom margin (totaling **288px of empty space**).
  * **Mobile Rhythm Disruption**: Without responsive padding overrides, mobile users scroll through massive 288px blank blocks to cross sections, hurting layouts on small viewports.

---

## 3. Typography, Text Wrapping & Navigation

### Dead-End Inner Pages (Missing Headers)
* **Location**: `src/views/About.tsx`, `src/views/Research.tsx`, `src/views/Blueprints.tsx`, `src/views/Ventures.tsx`, `src/views/Experiments.tsx`, `src/views/DesignSystem.tsx`, `src/views/Engineering.tsx`, `src/views/Media.tsx`, `src/views/Journal.tsx`.
* **Issue**: The main navigation header is hardcoded inside `StudioHomepage.tsx` instead of being a modular layout wrapper.
* **Resulting Bugs**:
  * **UX Dead-Ends**: Once a user navigates to any of these inner pages, they are stranded. There is no navigation bar, menu, or header. The user must manually click the browser's back button or type the URL to leave the page.
  * **Inconsistent Back Pill**: In `Team.tsx` and `Intern.tsx`, this is patched with a floating top-left arrow pointing to `/` (Studio), but this breaks navigation structure across other views.

### Undefined CSS Class (Broken Call-To-Action)
* **Location**: `src/views/Careers.tsx` (line 23).
* **Issue**: The primary contact button uses `className="btn-primary mt-4 inline-flex"`.
* **Resulting Bugs**:
  * **Unstyled Component**: `btn-primary` is never declared in `plotarmour-studio`'s stylesheets (which uses `.studio-button-primary`). The button renders as a plain, unstyled HTML link with zero shape padding, background, or outline styling.

### Horizontal Header Nav Overflow
* **Location**: `src/components/StudioHomepage.tsx` (lines 112-132)
* **Issue**: The desktop header houses 9 text nav links + 1 "Ecosystem" button in a single row activated at `md:flex` (768px).
* **Resulting Bugs**:
  * **Medium Viewport Collisions**: Ten horizontal items require a minimum of `1000px` to sit safely. Activating this layout at `768px` causes severe text squashing, overflow, and layout breaks on tablet screen sizes.

### Inconsistent Font Loading performance
* **Location**: `index.html` (lines 28-32)
* **Issue**: Custom fonts are loaded via external render-blocking Google Font `<link>` requests.
* **Resulting Bugs**: This causes a layout shift (CLS) and delays the first contentful paint (FCP), unlike the main site which uses `next/font/google` self-hosting.

---

## 4. Animation Issues

### immediate Animation Trigger in Footer
* **Location**: `src/components/Footer.tsx` (lines 9, 23, 49)
* **Issue**: The footer blocks use `initial={{ opacity: 0, y: 20 }}` and `animate={{ opacity: 1, y: 0 }}`.
* **Resulting Bugs**: Setting `animate` triggers the animation immediately on page mount. By the time a user scrolls to the bottom to see the footer, the entry animation has already completed, resulting in a static view. It should use `whileInView` instead.

---

## 5. Right-Click Accessibility Violations

### Disallowed Context Menu UX Anti-Pattern
* **Location**: `index.html` (line 37)
* **Issue**: The document body disables right-clicking: `<body oncontextmenu="return false;">`.
* **Resulting Bugs**: This prevents users from inspecting the DOM, translating page text, using custom reader plugins, or copy/pasting information, violating basic accessibility rules.
