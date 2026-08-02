import { Link } from "react-router-dom";
import { ContentIndex } from "@/components/content/ContentIndex";
import { useBlueprints } from "@/hooks/useContent";
import type { Blueprint } from "@/content/types";

export default function Blueprints() {
  const { data, isLoading, isError, refetch } = useBlueprints();
  return (
    <ContentIndex<Blueprint>
      title="Blueprints · PlotArmour Studio"
      description="The PlotArmour Studio blueprint library — reusable, implementation-grade systems with architecture, flows, and downloads."
      path="/blueprints"
      kicker="Systems over services"
      heading="Reusable, implementation-grade systems."
      intro="Blueprints are the repeatable infrastructure behind the ventures — architecture, flows, dependencies, and downloads, each with a maturity state and owner."
      items={data}
      isLoading={isLoading}
      isError={isError}
      refetch={() => refetch()}
      emptyBody="No blueprints are published yet. Reusable systems publish here as they mature from concept to validated — each with architecture, flows, and versioned downloads."
      emptyAction={{ label: "See the ventures", href: "/ventures" }}
      getKey={(b) => b.id}
      renderItem={(b) => (
        <Link
          to={b.canonicalPath}
          className="block rounded-lg border border-[var(--hairline)] bg-surface-1 p-6 transition-colors duration-standard hover:border-[var(--hairline-strong)]"
        >
          <p className="mono-label">{b.systemDomain} · {b.maturity}</p>
          <h2 className="mt-2 font-display text-xl font-semibold text-ink">{b.title}</h2>
          <p className="mt-2 max-w-[62ch] text-sm leading-relaxed text-subtle">{b.summary}</p>
        </Link>
      )}
    />
  );
}
