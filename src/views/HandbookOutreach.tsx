import { useEffect, useMemo, useRef } from "react";
import handbookSource from "../../handbook-outreach.html?raw";

const REDUCED_MOTION_CSS = `
@media (prefers-reduced-motion: reduce){
  *,*::before,*::after{
    animation-duration:.01ms !important;
    animation-iteration-count:1 !important;
    transition-duration:.01ms !important;
    scroll-behavior:auto !important;
  }
}
`;

function parseHandbookDoc(raw: string) {
  const styleMatch = raw.match(/<style>([\s\S]*?)<\/style>/);
  const bodyMatch = raw.match(/<body>([\s\S]*?)<\/body>/);
  const style = styleMatch ? styleMatch[1] : "";
  const bodyFull = bodyMatch ? bodyMatch[1] : "";
  const body = bodyFull.replace(/<script>[\s\S]*?<\/script>/, "");
  return { style, body };
}

function attachHandbookBehavior(root: HTMLElement) {
  const progress = root.querySelector<HTMLElement>("#progress");
  const totop = root.querySelector<HTMLElement>("#totop");
  const cleanups: Array<() => void> = [];

  function onScroll() {
    const h = document.documentElement;
    const scrolled = h.scrollTop;
    const max = h.scrollHeight - h.clientHeight;
    const pct = max > 0 ? (scrolled / max) * 100 : 0;
    if (progress) progress.style.width = pct + "%";
    if (totop) totop.classList.toggle("show", scrolled > window.innerHeight * 0.6);
  }
  document.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  cleanups.push(() => document.removeEventListener("scroll", onScroll));

  const onTotopClick = () => window.scrollTo({ top: 0, behavior: "smooth" });
  totop?.addEventListener("click", onTotopClick);
  if (totop) cleanups.push(() => totop.removeEventListener("click", onTotopClick));

  const toggle = root.querySelector<HTMLElement>("#navtoggle");
  const rail = root.querySelector<HTMLElement>("#navrail");
  const onToggleClick = () => {
    const open = rail?.classList.toggle("open");
    toggle?.setAttribute("aria-expanded", open ? "true" : "false");
  };
  toggle?.addEventListener("click", onToggleClick);
  if (toggle) cleanups.push(() => toggle.removeEventListener("click", onToggleClick));

  const onRailClick = (e: Event) => {
    const target = e.target as HTMLElement;
    if (target.closest("a")) {
      rail?.classList.remove("open");
      toggle?.setAttribute("aria-expanded", "false");
    }
  };
  rail?.addEventListener("click", onRailClick);
  if (rail) cleanups.push(() => rail.removeEventListener("click", onRailClick));

  const reveals = root.querySelectorAll(".reveal");
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  reveals.forEach((el) => io.observe(el));
  cleanups.push(() => io.disconnect());

  const links = Array.from(root.querySelectorAll<HTMLAnchorElement>(".navlink"));
  const sections = links
    .map((l) => root.querySelector<HTMLElement>("#" + l.dataset.target))
    .filter((el): el is HTMLElement => Boolean(el));
  const ratios = new Map<string, number>();
  const navIo = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        ratios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
      });
      let bestId: string | null = null;
      let bestRatio = 0;
      ratios.forEach((ratio, id) => {
        if (ratio > bestRatio) {
          bestRatio = ratio;
          bestId = id;
        }
      });
      if (bestId) {
        links.forEach((l) => l.classList.remove("active"));
        const link = root.querySelector(`.navlink[data-target="${bestId}"]`);
        link?.classList.add("active");
      }
    },
    { rootMargin: "-45% 0px -50% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] }
  );
  sections.forEach((s) => navIo.observe(s));
  cleanups.push(() => navIo.disconnect());

  return () => cleanups.forEach((fn) => fn());
}

export default function HandbookOutreach() {
  const rootRef = useRef<HTMLDivElement>(null);
  const { style, body } = useMemo(() => parseHandbookDoc(handbookSource), []);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = "Client Acquisition Handbook — PlotArmour Studio";

    const styleEl = document.createElement("style");
    styleEl.textContent = style + REDUCED_MOTION_CSS;
    document.head.appendChild(styleEl);

    const detach = rootRef.current ? attachHandbookBehavior(rootRef.current) : undefined;

    return () => {
      document.title = previousTitle;
      document.head.removeChild(styleEl);
      detach?.();
    };
  }, [style]);

  return <div ref={rootRef} dangerouslySetInnerHTML={{ __html: body }} />;
}
