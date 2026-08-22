import { Link } from "react-router-dom";
import { EditorialPage } from "@/components/content/EditorialPage";
import { DISCIPLINES } from "@/content/studio";

const accentVar: Record<string, string> = {
  research: "var(--research)",
  engineering: "var(--engineering)",
  ai: "var(--ai)",
  experiments: "var(--experiments)",
  journal: "var(--journal)",
  operations: "var(--operations)",
};

/** How a build actually moves through the Studio, start to steady state. */
const METHOD = [
  {
    step: "01",
    title: "Understand",
    body: "Before any interface exists we establish what the business is actually trying to change — the constraint, the user, the money. Software that solves the wrong problem is still the wrong software when it is well built.",
  },
  {
    step: "02",
    title: "Architect",
    body: "Data model, information architecture, boundaries, and failure modes are decided up front and written down. Most expensive rebuilds trace back to a decision nobody made deliberately in this phase.",
  },
  {
    step: "03",
    title: "Engineer",
    body: "Interface and system get built together against a shared component and token layer. Performance, accessibility, and error states are part of the build, not a hardening pass tacked on at the end.",
  },
  {
    step: "04",
    title: "Ship",
    body: "Real deployment, real domains, real auth, real data. We finish at production, not at a clickable prototype that still needs someone else to make it exist.",
  },
  {
    step: "05",
    title: "Iterate",
    body: "Instrumented after launch so the next decision is informed by what people did, not by what the launch deck predicted they would do.",
  },
];

export default function Engineering() {
  return (
    <EditorialPage
      title="Engineering · PlotArmour Studio"
      description="How PlotArmour Studio engineers software — the products we build, our frontend and systems capability, our engineering method, and the standards every surface is held to."
      path="/engineering"
      breadcrumbLabel="Engineering"
      kicker="Design engineering"
      heading="We don't design websites. We engineer the systems companies run on."
      intro="Engineering at PlotArmour is not a phase that starts once design is finished. It is the discipline that carries a decision from strategy through architecture, interface, deployment, and the iteration that follows — for our own ventures and for the companies we build with."
      cta={{ label: "Start a project", href: "/contact" }}
      sections={[
        {
          title: "What we build",
          body: "The work spans customer-facing product and the internal machinery a company runs on. The common thread is that each of these ships as a real, deployed, maintained system rather than a demo.",
          columns: 3,
          items: [
            { meta: "Product", title: "Web applications", body: "Authenticated, stateful products with real user roles, permissions, and workflows behind them." },
            { meta: "Product", title: "SaaS platforms", body: "Multi-user products with subscription state, tenancy, and an admin surface that operators can actually run." },
            { meta: "Product", title: "Commerce & storefronts", body: "Catalogue, cart, checkout, and post-purchase experience, integrated with the systems that fulfil the order." },
            { meta: "Operations", title: "Internal tools", body: "The console a team uses every day — review queues, dashboards, approvals, and back-office workflow." },
            { meta: "Operations", title: "Portals & dashboards", body: "Customer or partner surfaces over live data, with the access control enforced server-side." },
            { meta: "Brand", title: "Marketing platforms", body: "Content-modelled sites where editorial, SEO, and performance are engineering concerns, not afterthoughts." },
          ],
        },
        {
          title: "Frontend engineering",
          body: "The interface is where a product's credibility is won or lost, so it is engineered rather than assembled. Component systems built on design tokens, route-level code splitting, and content-first loading — nothing decorative is allowed to block first render.",
          columns: 3,
          items: [
            { title: "Component systems", body: "One token layer, one component library, one set of interaction rules across every surface of a product." },
            { title: "Responsive by construction", body: "Layouts designed per breakpoint rather than scaled down, with no horizontal overflow at any width." },
            { title: "Interaction & motion", body: "Motion that communicates state and hierarchy, tuned to stay out of the way — and to disappear entirely under reduced-motion." },
            { title: "Performance budgets", body: "Heavy assets are lazy, conditional, and off the critical path. First paint is never waiting on a 3D scene or an analytics script." },
            { title: "Accessibility", body: "WCAG 2.2 AA as the floor: keyboard paths, visible focus, semantic structure, and honest labels on every control." },
            { title: "Production readiness", body: "Loading, empty, error, and permission-denied states are designed and built, because those are the states users actually hit." },
          ],
        },
        {
          title: "Systems & backend",
          body: "The parts users never see decide whether a product survives its second year. We keep technology choices boring where boring is correct, and we describe capability rather than name-dropping a stack.",
          columns: 3,
          items: [
            { title: "Data modelling", body: "Schema designed around the real entities and their lifecycle, with constraints in the database rather than only in the form." },
            { title: "APIs & business logic", body: "Explicit contracts between client and server, and the rules that matter enforced where they cannot be bypassed." },
            { title: "Authentication & roles", body: "Real sessions, real role boundaries, and server-side authorization on every protected action — never UI-only gating." },
            { title: "Integrations", body: "Third-party services fail gracefully by design; a broken embed or a slow provider never takes the primary content down with it." },
            { title: "Deployment & environments", body: "Reproducible builds, separated environments, and a deploy path a team can run without us in the room." },
            { title: "Instrumentation", body: "Enough measurement to answer product questions, scoped so analytics never receives form content, PII, or tokens." },
          ],
        },
      ]}
    >
      {/* Method — the sequence a build actually moves through. */}
      <div className="mt-12 border-t border-[var(--hairline)] pt-10">
        <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] text-ink">
          How we engineer
        </h2>
        <p className="mt-4 max-w-[68ch] text-base leading-relaxed text-subtle">
          Five phases, run in order. The order is the point: most of what goes wrong in
          software is a decision made two phases too late.
        </p>

        <ol className="mt-8 border-t border-[var(--hairline)]">
          {METHOD.map((phase) => (
            <li
              key={phase.step}
              className="grid gap-2 border-b border-[var(--hairline)] py-6 md:grid-cols-[64px_200px_minmax(0,1fr)] md:items-baseline md:gap-6"
            >
              <span className="font-mono text-[11px] text-subtle">{phase.step}</span>
              <h3 className="font-display text-lg font-semibold text-ink">{phase.title}</h3>
              <p className="max-w-[64ch] text-sm leading-relaxed text-subtle">{phase.body}</p>
            </li>
          ))}
        </ol>
      </div>

      {/* Where engineering sits relative to the other three disciplines. */}
      <div className="mt-12 border-t border-[var(--hairline)] pt-10">
        <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] text-ink">
          Engineering doesn't work alone
        </h2>
        <p className="mt-4 max-w-[68ch] text-base leading-relaxed text-subtle">
          A product is the point where four disciplines meet. Brand decides what the company
          stands for, design engineering turns that into something usable, growth gets it in
          front of the right people, and intelligence tells all three what to do next.
        </p>

        <div className="mt-6 grid gap-3 md:grid-cols-2 lg:grid-cols-4">
          {DISCIPLINES.map((discipline) => (
            <Link
              key={discipline.id}
              to={discipline.href}
              className="group rounded-lg border border-[var(--hairline)] bg-surface-1 p-5 transition-colors duration-standard hover:border-[var(--hairline-strong)]"
            >
              <span className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 shrink-0 rounded-full"
                  style={{ backgroundColor: accentVar[discipline.accent] }}
                />
                <span className="font-mono text-[10px] text-subtle">{discipline.index}</span>
              </span>
              <h3 className="mt-2 font-display text-lg font-semibold text-ink">{discipline.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-subtle">{discipline.line}</p>
            </Link>
          ))}
        </div>
      </div>

      {/* Standards — the non-negotiables, kept from the original page. */}
      <div className="mt-12 border-t border-[var(--hairline)] pt-10">
        <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] text-ink">
          Standards we don't negotiate
        </h2>
        <div className="mt-6 grid gap-3 md:grid-cols-3">
          {[
            { title: "Content before decoration", body: "Content-first loading; never block first render with 3D, video, or analytics." },
            { title: "Accessible by default", body: "WCAG 2.2 AA, keyboard paths, reduced-motion, and visible focus on every surface." },
            { title: "Reusable systems", body: "Content is modeled independently of layout so a record renders across index, detail, and search." },
            { title: "Reliable integrations", body: "External services fail gracefully; a failed embed never blocks primary content." },
            { title: "Server-side authorization", body: "Every protected action is enforced on the server — never UI-only gating." },
            { title: "Measured, not surveilled", body: "Analytics improves the product; it never receives form content, PII, or tokens." },
          ].map((item) => (
            <div key={item.title} className="rounded-lg border border-[var(--hairline)] bg-surface-1 p-5">
              <h3 className="font-display text-base font-semibold text-ink">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-subtle">{item.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/design-system" className="studio-button studio-button-secondary">
            View the design system
          </Link>
          <Link to="/work" className="studio-button studio-button-ghost">
            See shipped work
          </Link>
        </div>
      </div>
    </EditorialPage>
  );
}
