import { useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";
import { getLenis } from "@/lib/lenis";

/**
 * Every route change starts at the top — including back/forward, where the
 * browser's own restoration would otherwise drop the user at whatever offset
 * the *outgoing* page happened to be at once the incoming page finished
 * mounting. A hash in the URL still wins, so in-page anchors keep working.
 *
 * Mounted once inside the router; individual pages never scroll themselves.
 */
export function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useLayoutEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
  }, []);

  useLayoutEffect(() => {
    const lenis = getLenis();

    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        if (lenis) lenis.scrollTo(target as HTMLElement, { immediate: true });
        else target.scrollIntoView();
        return;
      }
    }

    if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
    else window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}
