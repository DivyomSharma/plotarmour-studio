import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { StudioPage } from "@/components/site/StudioPage";

const SHOT = "/veda.png";

/** Focal crops of the product shot — same asset, framed on one region each. */
const UI_DETAILS = [
  {
    label: "Floor metrics",
    caption: "QC pass rate, failed checks, and dispatch — the numbers an owner checks before anything else.",
    position: "84% 17%",
    size: "175%",
  },
  {
    label: "Production timeline",
    caption: "CAD → cutting → stitching → quality check → packing, with live counts at every stage.",
    position: "30% 48%",
    size: "260%",
  },
  {
    label: "Factory signals",
    caption: "Pending verifications, workers on the floor, and blocked stations, surfaced instead of asked for.",
    position: "95% 60%",
    size: "260%",
  },
];

const WORKFLOW = [
  { step: "01", title: "Order verification", body: "Vehicle, variant, and specification confirmed against the order before any material is cut." },
  { step: "02", title: "Product quality", body: "Material, stitching, and finish checked against the template attached to that order." },
  { step: "03", title: "Pattern & fit", body: "Seat-cover pattern validated against the specific vehicle model it was cut for." },
  { step: "04", title: "Accessories & branding", body: "Included accessories and brand marks verified present and correctly placed." },
  { step: "05", title: "Cleaning & packing", body: "Finish condition and packing standard recorded before the unit leaves the floor." },
  { step: "06", title: "Camera verification", body: "Mandatory photo capture at defined checkpoints — the inspection cannot be closed without it." },
  { step: "07", title: "Final approval", body: "Inspector sign-off writes an immutable record tied to the order, the batch, and the person." },
];

const RESULTS = [
  { before: "Paper-heavy QC sheets", after: "Digital inspection workflow" },
  { before: "Generic, one-size processes", after: "Automotive-specific QC templates" },
  { before: "Fragmented verification", after: "Structured, photo-backed records" },
  { before: "Desktop-first software", after: "Factory-floor PWA" },
  { before: "Manual checklist assignment", after: "Automatic QC template on order creation" },
];

export default function WorkVeda() {
  return (
    <StudioPage
      title="VEDA Case Study · PlotArmour"
      description="How PlotArmour Studio designed and built VEDA for Carxen — a mobile-first factory quality and operations platform replacing paper QC for an automotive seat-cover manufacturer."
      path="/work/veda"
    >
      <article className="container-wide py-12 md:py-20">
        <Link
          to="/work"
          className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-subtle transition-colors duration-fast hover:text-ink"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to work
        </Link>

        {/* Hero */}
        <header className="mt-8 border-b border-[var(--hairline)] pb-12">
          <div className="max-w-3xl space-y-6">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="rounded-sm bg-operations/15 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.15em] text-operations">
                Client Case Study
              </span>
              <span className="text-white/20">|</span>
              <span className="font-mono text-[12px] text-subtle">
                AUTOMOTIVE AFTERMARKET MANUFACTURING
              </span>
            </div>

            <h1 className="font-display text-[clamp(2.5rem,6vw,4.5rem)] font-semibold leading-[1.02] tracking-[-0.03em] text-ink">
              VEDA
            </h1>

            <p className="font-display text-xl font-semibold text-ink md:text-2xl">
              Manufacturing Quality &amp; Operations Platform
            </p>

            <p className="font-mono text-sm uppercase tracking-wider text-research">
              Client Product · Built for Carxen
            </p>

            <p className="text-xl leading-relaxed text-subtle">
              A factory quality and operations platform built for Carxen, an automotive
              seat-cover manufacturer, replacing paper-based production and QC workflows with a
              structured digital system — designed around the realities of the floor, where
              workers need speed and owners need accountability.
            </p>
          </div>
        </header>

        {/* Product shot — shown in colour; the interface is the argument. */}
        <figure className="mt-12">
          <div className="overflow-hidden rounded-lg border border-[var(--hairline)] bg-surface-1">
            <img
              src={SHOT}
              alt="The VEDA factory dashboard: production KPIs, a live floor progress timeline across CAD, cutting, stitching, quality check and packing, and a factory signals panel."
              className="w-full"
            />
          </div>
          <figcaption className="mt-3 font-mono text-[11px] uppercase tracking-[0.12em] text-subtle">
            Owner dashboard — live floor state in a single view
          </figcaption>
        </figure>

        {/* Narrative */}
        <div className="mt-16 grid gap-12 lg:grid-cols-[1fr_340px]">
          <div className="space-y-12 leading-relaxed text-subtle">
            <section className="space-y-4">
              <h2 className="font-display text-2xl font-semibold text-ink">The challenge</h2>
              <p>
                The existing process ran on manual documentation, physical QC sheets, and
                fragmented communication between the floor, the inspectors, and the owner. Keeping
                inspections consistent was difficult, production quality was hard to track across
                batches, and there was no reliable record of what had actually been checked once a
                unit shipped.
              </p>
              <p>
                The constraint that shaped everything: a factory floor is not a desk. Workers need
                a fast, one-handed, phone-sized interface. Inspectors need enforcement. Owners need
                a view of the whole floor. Those are three different products sharing one dataset.
              </p>
            </section>

            <section className="space-y-4 border-t border-[var(--hairline)] pt-12">
              <h2 className="font-display text-2xl font-semibold text-ink">The approach</h2>
              <p>
                Rather than fitting a generic ERP over the factory, we designed the product around
                Carxen's actual production and QC workflow. Every screen, role, checklist, and
                interaction maps to a step that already existed on the floor — the software follows
                the process instead of asking the process to follow the software.
              </p>
              <p>
                The operations surface takes its cues from modern operator tools like Linear and
                Shopify Admin: dense, keyboard-friendly, information-first. The worker surface
                deliberately does not — it stays closer to an everyday mobile app, because that is
                what a person holding a phone next to a stitching machine can actually use.
              </p>
            </section>

            {/* Architecture */}
            <section className="space-y-6 border-t border-[var(--hairline)] pt-12">
              <h2 className="font-display text-2xl font-semibold text-ink">Product architecture</h2>
              <p>
                One system, three role-specific experiences, built as a mobile-first Progressive Web
                App so it installs to a phone and keeps working where factory connectivity does not.
              </p>

              <div className="grid gap-3 md:grid-cols-3">
                {[
                  { role: "Owner", accent: "var(--research)", body: "Floor-wide visibility: production KPIs, batch progress, dispatch state, and the signals that need a decision." },
                  { role: "Quality inspector", accent: "var(--ai)", body: "Structured inspection runs with mandatory photo capture and sign-off that writes a permanent record." },
                  { role: "Worker", accent: "var(--engineering)", body: "The next task, in plain language, on a phone — bilingual English/Hinglish so the floor is not gated on reading English." },
                ].map((item) => (
                  <div key={item.role} className="rounded-lg border border-[var(--hairline)] bg-surface-1 p-5">
                    <span className="flex items-center gap-2">
                      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: item.accent }} />
                      <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-subtle">Role</span>
                    </span>
                    <h3 className="mt-2 font-display text-lg font-semibold text-ink">{item.role}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-subtle">{item.body}</p>
                  </div>
                ))}
              </div>

              <ul className="mt-2 grid gap-2 sm:grid-cols-2">
                {[
                  "Mobile-first PWA, installable and offline-capable",
                  "Order creation with automatic QC-template attachment",
                  "Digitized production checklists and inspection runs",
                  "Mandatory photo-based quality verification",
                  "Bilingual English / Hinglish worker workflows",
                  "Operations console for owners and inspectors",
                ].map((line) => (
                  <li key={line} className="rounded-md border border-[var(--hairline)] bg-surface-1 px-3.5 py-2.5 text-sm text-subtle">
                    {line}
                  </li>
                ))}
              </ul>
            </section>

            {/* Workflow */}
            <section className="space-y-4 border-t border-[var(--hairline)] pt-12">
              <h2 className="font-display text-2xl font-semibold text-ink">
                The inspection workflow
              </h2>
              <p>
                Creating an order attaches the right QC template automatically, so no inspection
                depends on someone remembering to assign a checklist. Seven stages, in order, each
                one blocking the next.
              </p>

              <ol className="mt-6 border-t border-[var(--hairline)]">
                {WORKFLOW.map((stage) => (
                  <li
                    key={stage.step}
                    className="grid gap-2 border-b border-[var(--hairline)] py-5 md:grid-cols-[56px_220px_minmax(0,1fr)] md:items-baseline md:gap-6"
                  >
                    <span className="font-mono text-[11px] text-subtle">{stage.step}</span>
                    <h3 className="font-display text-base font-semibold text-ink">{stage.title}</h3>
                    <p className="text-sm leading-relaxed text-subtle">{stage.body}</p>
                  </li>
                ))}
              </ol>
            </section>

            {/* Results */}
            <section className="space-y-6 border-t border-[var(--hairline)] pt-12">
              <h2 className="font-display text-2xl font-semibold text-ink">Outcome</h2>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[var(--hairline)] font-mono text-[10px] uppercase tracking-wider text-subtle">
                      <th className="py-3 pr-4">Before</th>
                      <th className="py-3 pl-4">After</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--hairline)]">
                    {RESULTS.map((row) => (
                      <tr key={row.before}>
                        <td className="py-4 pr-4 text-subtle/80">{row.before}</td>
                        <td className="py-4 pl-4 font-medium text-ink">{row.after}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-subtle">
                Built by PlotArmour Studio for a manufacturing client.
              </p>
            </section>
          </div>

          {/* Sidebar */}
          <aside className="space-y-6">
            <div className="space-y-4 rounded-lg border border-[var(--hairline)] bg-surface-1 p-6">
              <h3 className="font-display text-sm font-semibold text-ink">PROJECT META</h3>
              <dl className="space-y-3.5 text-xs">
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-wider text-subtle">Client</dt>
                  <dd className="mt-1 font-semibold text-ink">Carxen — automotive seat covers</dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-wider text-subtle">Category</dt>
                  <dd className="mt-1 text-ink">Manufacturing operations · Factory QC</dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-wider text-subtle">Engagement</dt>
                  <dd className="mt-1 text-ink">Product design &amp; development</dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-wider text-subtle">Services rendered</dt>
                  <dd className="mt-1 space-y-1 text-ink">
                    <div>Product &amp; UX design</div>
                    <div>Mobile-first PWA engineering</div>
                    <div>Workflow &amp; QC systems design</div>
                    <div>Operations console</div>
                    <div>Role &amp; permission architecture</div>
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-wider text-subtle">Ecosystem note</dt>
                  <dd className="mt-1 text-ink">
                    VEDA is a client product. Verity is the Studio's own enterprise operations
                    platform — separate lineage, separate roadmap.
                  </dd>
                </div>
              </dl>
            </div>

            <div className="space-y-4 rounded-lg border border-[var(--hairline)] bg-surface-1 p-6">
              <h4 className="font-display text-sm font-semibold text-ink">
                Running an operation on paper?
              </h4>
              <p className="text-[13px] leading-relaxed text-subtle">
                We build vertical operations software around the process a business already runs —
                not a generic platform it has to bend to fit.
              </p>
              <Link to="/contact?type=software" className="studio-button studio-button-primary inline-block w-full text-center">
                Show us one workflow
              </Link>
            </div>
          </aside>
        </div>

        {/* UI closeups — one asset, framed three ways. */}
        <section className="mt-16 border-t border-[var(--hairline)] pt-12">
          <h2 className="font-display text-2xl font-semibold text-ink">Interface detail</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {UI_DETAILS.map((detail) => (
              <figure key={detail.label}>
                <div
                  role="img"
                  aria-label={detail.caption}
                  className="aspect-[4/3] w-full overflow-hidden rounded-lg border border-[var(--hairline)] bg-surface-1"
                  style={{
                    backgroundImage: `url(${SHOT})`,
                    backgroundSize: detail.size,
                    backgroundPosition: detail.position,
                    backgroundRepeat: "no-repeat",
                  }}
                />
                <figcaption className="mt-3">
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-subtle">
                    {detail.label}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-subtle">{detail.caption}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      </article>
    </StudioPage>
  );
}
