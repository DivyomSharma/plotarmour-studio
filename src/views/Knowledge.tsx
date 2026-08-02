import { Link } from "react-router-dom";
import { ContentIndex } from "@/components/content/ContentIndex";
import { useKnowledge } from "@/hooks/useContent";
import type { KnowledgeEntry } from "@/content/types";

export default function Knowledge() {
  const { data, isLoading, isError, refetch } = useKnowledge();
  return (
    <ContentIndex<KnowledgeEntry>
      title="Knowledge · PlotArmour Studio"
      description="The PlotArmour Studio knowledge base — playbooks, SOPs, standards, and operating manuals organized by task."
      path="/knowledge"
      kicker="Documentation is product"
      heading="Playbooks, SOPs, standards, and manuals."
      intro="Operating knowledge organized by task — how to start a venture, run a discovery, design a system, ship an interface, and operate a project."
      items={data}
      isLoading={isLoading}
      isError={isError}
      refetch={() => refetch()}
      emptyBody="No knowledge entries are published yet. Playbooks, SOPs, standards, and operating manuals publish here as the Studio's operating system is documented — each with an owner and review date."
      emptyAction={{ label: "Explore venture building", href: "/venture-building" }}
      getKey={(k) => k.id}
      renderItem={(k) => (
        <Link
          to={k.canonicalPath}
          className="block rounded-lg border border-[var(--hairline)] bg-surface-1 p-6 transition-colors duration-standard hover:border-[var(--hairline-strong)]"
        >
          <p className="mono-label">{k.type} · {k.audience}</p>
          <h2 className="mt-2 font-display text-xl font-semibold text-ink">{k.title}</h2>
          <p className="mt-2 max-w-[62ch] text-sm leading-relaxed text-subtle">{k.summary}</p>
        </Link>
      )}
    />
  );
}
