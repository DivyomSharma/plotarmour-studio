import { Link } from "react-router-dom";
import { ContentIndex } from "@/components/content/ContentIndex";
import { useResearch } from "@/hooks/useContent";
import type { ResearchItem } from "@/content/types";

export default function Research() {
  const { data, isLoading, isError, refetch } = useResearch();
  return (
    <ContentIndex<ResearchItem>
      title="Research · PlotArmour Studio"
      description="PlotArmour Studio research — evidence-backed papers, field notes, and validation reports with named owners and sources."
      path="/research"
      kicker="Research before execution"
      heading="Evidence, field notes, and validation."
      intro="Every material bet begins with evidence. Research publishes with a named owner, method, and sources as ventures move through validation."
      items={data}
      isLoading={isLoading}
      isError={isError}
      refetch={() => refetch()}
      emptyBody="No research is published yet. Papers, field notes, and validation reports publish as the ventures reach validation — each with an owner, method, and citations."
      emptyAction={{ label: "See the ventures", href: "/ventures" }}
      getKey={(r) => r.id}
      renderItem={(r) => (
        <Link
          to={r.canonicalPath}
          className="block rounded-lg border border-[var(--hairline)] bg-surface-1 p-6 transition-colors duration-standard hover:border-[var(--hairline-strong)]"
        >
          <p className="mono-label">{r.type.replace("-", " ")} · {r.category}</p>
          <h2 className="mt-2 font-display text-xl font-semibold text-ink">{r.title}</h2>
          <p className="mt-2 max-w-[62ch] text-sm leading-relaxed text-subtle">{r.summary}</p>
        </Link>
      )}
    />
  );
}
