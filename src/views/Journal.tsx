import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { StudioPage } from "@/components/site/StudioPage";
import { StateLoading, StateError, StateEmpty } from "@/components/states/States";
import { useJournal } from "@/hooks/useContent";
import { JOURNAL_TYPE_LABEL, formatPostDate } from "@/content/journalDisplay";

export default function Journal() {
  const { data: posts, isLoading, isError, refetch } = useJournal();

  return (
    <StudioPage
      title="Journal · PlotArmour Studio"
      description="The PlotArmour Studio journal — studio notes, venture updates, and perspectives on building operating companies."
      path="/journal"
      breadcrumb={[
        { label: "Home", href: "/" },
        { label: "Journal", href: "/journal" },
      ]}
    >
      <section className="container-wide py-14 md:py-20">
        <p className="mono-label">Studio notes</p>
        <h1 className="mt-4 max-w-3xl font-display text-[clamp(2rem,5vw,3.5rem)] font-semibold leading-[1.02] tracking-[-0.03em] text-ink">
          Notes from building the Studio in public.
        </h1>
        <p className="mt-4 max-w-[62ch] text-lg leading-relaxed text-subtle">
          Dated editorial updates — studio notes, venture updates, and perspectives. A journal entry
          is not a research paper; claims that need methodology say so.
        </p>

        <div className="mt-12">
          {isLoading && <StateLoading rows={3} />}
          {isError && <StateError onRetry={() => refetch()} />}
          {!isLoading && !isError && (!posts || posts.length === 0) && (
            <StateEmpty
              title="Nothing published yet"
              body="The journal publishes as the ventures produce something worth writing down. Until then, the venture pages carry the current state of each build."
              action={{ label: "See the ventures", href: "/ventures" }}
            />
          )}

          {posts && posts.length > 0 && (
            <ol className="divide-y divide-[var(--hairline)] border-y border-[var(--hairline)]">
              {posts.map((post) => (
                <li key={post.id}>
                  <Link
                    to={post.canonicalPath}
                    className="group flex flex-col gap-3 py-7 transition-colors duration-fast md:flex-row md:items-baseline md:gap-10"
                  >
                    <div className="flex shrink-0 items-center gap-3 font-mono text-[11px] uppercase tracking-[0.1em] text-subtle md:w-[220px]">
                      <time dateTime={post.publishedAt}>{formatPostDate(post.publishedAt)}</time>
                      <span aria-hidden="true">·</span>
                      <span>{JOURNAL_TYPE_LABEL[post.type]}</span>
                    </div>
                    <div className="flex-1">
                      <h2 className="font-display text-xl font-semibold tracking-[-0.01em] text-ink md:text-2xl">
                        {post.title}
                      </h2>
                      <p className="mt-2 max-w-[62ch] text-sm leading-relaxed text-subtle">
                        {post.summary}
                      </p>
                      <span className="mt-3 inline-flex items-center gap-1.5 text-[13px] text-subtle transition-colors duration-fast group-hover:text-ink">
                        {post.readingMinutes} min read
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-fast group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </Link>
                </li>
              ))}
            </ol>
          )}
        </div>
      </section>
    </StudioPage>
  );
}
