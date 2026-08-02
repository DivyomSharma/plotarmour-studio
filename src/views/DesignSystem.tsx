import { type ReactNode } from "react";
import { StudioPage } from "@/components/site/StudioPage";

const colorTokens = [
  { name: "surface-0", value: "#050505", role: "Primary background" },
  { name: "surface-1", value: "#0D0D0D", role: "Elevated background" },
  { name: "surface-2", value: "#1A1A1A", role: "Dividers, selected controls" },
  { name: "ink", value: "#FAFAFA", role: "Primary text" },
  { name: "muted", value: "#A1A1A1", role: "Secondary text" },
];

const accentTokens = [
  { name: "research", value: "#2563EB", role: "Research & validation" },
  { name: "engineering", value: "#22C55E", role: "Engineering & infrastructure" },
  { name: "ai", value: "#A855F7", role: "AI systems" },
  { name: "experiments", value: "#F97316", role: "Experiments / early-stage" },
  { name: "journal", value: "#E11D48", role: "Editorial updates" },
  { name: "operations", value: "#FACC15", role: "Operating systems & scale" },
];

const typeScale = [
  { label: "Display", cls: "font-display text-5xl font-semibold tracking-[-0.03em]", sample: "Venture building engine" },
  { label: "Heading", cls: "font-display text-2xl font-semibold tracking-[-0.02em]", sample: "Operating ventures" },
  { label: "Body", cls: "font-body text-base", sample: "Design, engineer, and launch category-defining companies." },
  { label: "Mono / metadata", cls: "font-mono text-xs uppercase tracking-[0.14em]", sample: "Stage 4/6 · Build" },
];

const spacing = [4, 8, 12, 16, 24, 32, 48, 64, 96, 128];
const motion = [
  { name: "fast", value: "160ms" },
  { name: "standard", value: "240ms" },
  { name: "slow", value: "420ms" },
];

export default function DesignSystem() {
  return (
    <StudioPage
      title="Design system · PlotArmour Studio"
      description="The PlotArmour Studio design system — foundation tokens, typography, spacing, and motion behind every surface."
      path="/design-system"
      breadcrumb={[
        { label: "Home", href: "/" },
        { label: "Design system", href: "/design-system" },
      ]}
    >
      <section className="container-wide py-14 md:py-20">
        <p className="mono-label">Foundations</p>
        <h1 className="mt-4 max-w-3xl font-display text-[clamp(2rem,5vw,3.5rem)] font-semibold leading-[1.02] tracking-[-0.03em] text-ink">
          The system every surface is built from.
        </h1>
        <p className="mt-4 max-w-[62ch] text-lg leading-relaxed text-subtle">
          A dark, evidence-led operating manual. Accent color is semantic — it carries meaning, never
          decoration. These are the live tokens, not a mockup.
        </p>

        {/* Surfaces + ink */}
        <Block title="Surfaces & ink">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {colorTokens.map((t) => (
              <Swatch key={t.name} {...t} />
            ))}
          </div>
        </Block>

        {/* Semantic accents */}
        <Block title="Semantic accents">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {accentTokens.map((t) => (
              <Swatch key={t.name} {...t} />
            ))}
          </div>
        </Block>

        {/* Typography */}
        <Block title="Typography">
          <div className="space-y-6">
            {typeScale.map((t) => (
              <div key={t.label} className="border-b border-[var(--hairline)] pb-6 last:border-0">
                <p className="mono-label mb-2">{t.label}</p>
                <p className={`${t.cls} text-ink`}>{t.sample}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.1em] text-subtle">
            Inter Tight · Inter · JetBrains Mono
          </p>
        </Block>

        {/* Spacing */}
        <Block title="Spacing scale">
          <div className="flex flex-wrap items-end gap-3">
            {spacing.map((s) => (
              <div key={s} className="flex flex-col items-center gap-2">
                <div className="bg-surface-2" style={{ width: 12, height: s }} />
                <span className="font-mono text-[10px] text-subtle">{s}</span>
              </div>
            ))}
          </div>
        </Block>

        {/* Motion + radii */}
        <Block title="Motion & radii">
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <p className="mono-label mb-3">Duration tokens</p>
              <ul className="space-y-2">
                {motion.map((m) => (
                  <li key={m.name} className="flex items-center justify-between rounded-md border border-[var(--hairline)] bg-surface-1 px-3 py-2 text-sm">
                    <span className="text-ink">{m.name}</span>
                    <span className="font-mono text-subtle">{m.value}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-[13px] text-subtle">Ease-out for entrances. Reduced motion caps transitions ≤100ms and hides no information.</p>
            </div>
            <div>
              <p className="mono-label mb-3">Radii (16px ceiling)</p>
              <div className="flex flex-wrap gap-3">
                {[
                  { label: "sm 8", cls: "rounded-sm" },
                  { label: "md 12", cls: "rounded-md" },
                  { label: "lg 16", cls: "rounded-lg" },
                ].map((r) => (
                  <div key={r.label} className="flex flex-col items-center gap-2">
                    <div className={`h-16 w-16 border border-[var(--hairline-strong)] bg-surface-1 ${r.cls}`} />
                    <span className="font-mono text-[10px] text-subtle">{r.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Block>
      </section>
    </StudioPage>
  );
}

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="mt-12 border-t border-[var(--hairline)] pt-10">
      <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] text-ink">{title}</h2>
      <div className="mt-6">{children}</div>
    </div>
  );
}

function Swatch({ name, value, role }: { name: string; value: string; role: string }) {
  return (
    <div className="overflow-hidden rounded-lg border border-[var(--hairline)] bg-surface-1">
      <div className="h-16 w-full" style={{ backgroundColor: value }} />
      <div className="p-3">
        <p className="font-mono text-[12px] text-ink">--{name}</p>
        <p className="mt-0.5 font-mono text-[10px] text-subtle">{value}</p>
        <p className="mt-1.5 text-[12px] leading-snug text-subtle">{role}</p>
      </div>
    </div>
  );
}
