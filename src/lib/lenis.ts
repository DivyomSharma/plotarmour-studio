import type Lenis from "lenis";

/**
 * Lenis owns the scroll position while it is running, so anything that needs to
 * move the page (route changes, in-page anchors) has to go through the live
 * instance rather than `window.scrollTo`. SmoothScroll is mounted above the
 * router, so the handle is shared at module scope instead of through context.
 */
let instance: Lenis | null = null;

export function setLenis(next: Lenis | null) {
  instance = next;
}

export function getLenis() {
  return instance;
}
