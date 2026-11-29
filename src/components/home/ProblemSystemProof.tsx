import { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

async function startSequence(root: HTMLElement): Promise<() => void> {
  const { gsap } = await import("gsap");
  const media = gsap.matchMedia();
  media.add("(prefers-reduced-motion: no-preference)", () => {
    const timeline = gsap.timeline({ defaults: { duration: 0.62, ease: "power3.out" } });
    timeline
      .from(root.querySelectorAll<HTMLElement>("[data-sequence='problem']"), { opacity: 0, y: 24, stagger: 0.1 })
      .from(root.querySelector<HTMLElement>("[data-sequence='bridge']"), { opacity: 0, scaleX: 0.6, transformOrigin: "left center" }, "-=0.18")
      .from(root.querySelectorAll<HTMLElement>("[data-sequence='system']"), { opacity: 0, y: 18, stagger: 0.08 }, "-=0.22")
      .from(root.querySelectorAll<HTMLElement>("[data-sequence='proof']"), { opacity: 0, y: 18, stagger: 0.12 }, "-=0.12");
  });
  return () => media.revert();
}

const DISCIPLINES = ["Research and framing", "Design system and key flows", "Engineering, QA and operations"];

export function ProblemSystemProof() {
  const rootRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    let cleanup: (() => void) | undefined;
    let cancelled = false;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      void startSequence(root).then((dispose) => { if (cancelled) dispose(); else cleanup = dispose; });
      // Start while only the section's top padding is visible, so nothing the
      // visitor has already seen is hidden and replayed.
    }, { rootMargin: "0px 0px -48px 0px" });
    // Warm the lazy GSAP chunk before the timeline is needed.
    void import("gsap");
    observer.observe(root);
    return () => { cancelled = true; observer.disconnect(); cleanup?.(); };
  }, []);

  return (
    <section ref={rootRef} className="overflow-hidden border-t border-[var(--hairline)] py-20 md:py-28" aria-labelledby="capability-proof-heading">
      <div className="container-wide">
        <h2 id="capability-proof-heading" className="max-w-4xl font-display text-[clamp(2.25rem,5.2vw,4.6rem)] font-semibold leading-[0.94] tracking-[-0.05em] text-ink">A problem is only useful when it becomes a system someone can run.</h2>
        <div className="mt-12 grid gap-5 lg:grid-cols-[0.9fr_80px_1.1fr] lg:items-stretch">
          <article data-sequence="problem" className="rounded-lg border border-[var(--hairline-strong)] bg-surface-1 p-6 md:p-8"><p className="font-mono text-[11px] uppercase tracking-[0.16em] text-research">The problem</p><h3 className="mt-8 font-display text-3xl font-semibold leading-[1.02] tracking-[-0.035em] text-ink">Work falls through the gaps between tools.</h3><p className="mt-5 max-w-[45ch] leading-relaxed text-subtle">Verity starts with a concrete operational fault: customer work, people, inventory, quality and reporting can live in tools that do not talk to each other.</p><Link to="/ventures/verity" className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-ink underline-offset-4 hover:underline">Read the Verity brief <ArrowRight className="h-4 w-4" /></Link></article>
          <div data-sequence="bridge" aria-hidden="true" className="hidden items-center justify-center lg:flex"><span className="h-px w-full bg-[var(--hairline-strong)]" /><ArrowRight className="-ml-1 h-5 w-5 shrink-0 text-engineering" /></div>
          <div className="grid gap-px overflow-hidden rounded-lg border border-[var(--hairline-strong)] bg-[var(--hairline)] sm:grid-cols-3 lg:grid-cols-1">
            {DISCIPLINES.map((discipline, index) => <article data-sequence="system" key={discipline} className="bg-surface-0 p-5 md:p-6"><span className="font-mono text-[11px] text-engineering">0{index + 1}</span><h3 className="mt-8 font-display text-xl font-semibold tracking-[-0.025em] text-ink">{discipline}</h3><p className="mt-3 text-sm leading-relaxed text-subtle">{index === 0 ? "Evidence defines the work before a material bet." : index === 1 ? "A usable interface and the engineering behind it move together." : "The build is tested against the work it must support in production."}</p></article>)}
          </div>
        </div>
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <article data-sequence="proof" className="overflow-hidden rounded-lg border border-[var(--hairline-strong)] bg-surface-1"><img src="/images/work-veda.webp" alt="VEDA factory operations dashboard" width={1200} height={750} loading="lazy" className="aspect-[16/9] w-full object-cover" /><div className="p-6"><h3 className="font-display text-2xl font-semibold tracking-[-0.03em] text-ink">VEDA</h3><p className="mt-2 text-sm leading-relaxed text-subtle">A factory dashboard with production KPIs, progress tracking and operational signals.</p><Link to="/work/veda" className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-ink underline-offset-4 hover:underline">Inspect the case study <ArrowRight className="h-4 w-4" /></Link></div></article>
          <article data-sequence="proof" className="overflow-hidden rounded-lg border border-[var(--hairline-strong)] bg-surface-1"><img src="/images/work-pro1st.webp" alt="PRO1ST professional audio storefront" width={1200} height={750} loading="lazy" className="aspect-[16/9] w-full object-cover object-left-top" /><div className="p-6"><h3 className="font-display text-2xl font-semibold tracking-[-0.03em] text-ink">PRO1ST</h3><p className="mt-2 text-sm leading-relaxed text-subtle">A high-end storefront, dealer portal and real-time inventory synchronization for professional audio.</p><Link to="/work/pro1st" className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-ink underline-offset-4 hover:underline">Inspect the case study <ArrowRight className="h-4 w-4" /></Link></div></article>
        </div>
      </div>
    </section>
  );
}
