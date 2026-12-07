import { type ReactNode } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { StudioPage } from "@/components/site/StudioPage";
import { StateLoading, StateError, StateEmpty } from "@/components/states/States";
import { Markdown } from "@/components/content/Markdown";
import { useJournalPost, useRelated } from "@/hooks/useContent";
import { JOURNAL_TYPE_LABEL, formatPostDate } from "@/content/journalDisplay";
import type { JournalPost as Post } from "@/content/types";
import { DEFAULT_SITE_URL } from "@/lib/site";

export default function JournalPost() {
  const { slug = "" } = useParams();
  const { data: post, isLoading, isError, refetch } = useJournalPost(slug);

  const shell = (children: ReactNode, title = "Journal · PlotArmour", description?: string, robots?: string) => (
    <StudioPage
      title={title}
      description={description ?? "A PlotArmour Studio journal entry."}
      path={post?.canonicalPath ?? `/journal/${slug}`}
      robots={robots}
      type={post ? "article" : undefined}
      schema={post ? articleSchema(post) : undefined}
      breadcrumb={[
        { label: "Home", href: "/" },
        { label: "Journal", href: "/journal" },
        { label: post?.title ?? slug, href: `/journal/${slug}` },
      ]}
    >
      {children}
    </StudioPage>
  );

  if (isLoading) return shell(<div className="container-wide py-16"><StateLoading rows={3} /></div>);
  if (isError)
    return shell(<div className="container-wide py-16"><StateError onRetry={() => refetch()} /></div>);
  if (!post)
    return shell(
      <div className="container-wide py-16">
        <StateEmpty
          title="Entry not found"
          body="This journal entry doesn't exist or hasn't published yet. The index lists everything that has."
          action={{ label: "All journal entries", href: "/journal" }}
        />
      </div>,
      "Entry not found · PlotArmour",
      undefined,
      "noindex, follow",
    );

  return shell(<PostBody post={post} />, `${post.seoTitle ?? post.title} · PlotArmour`, post.seoDescription ?? post.summary);
}

function articleSchema(post: Post) {
  const url = DEFAULT_SITE_URL + post.canonicalPath;
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    url,
    headline: post.title,
    description: post.seoDescription ?? post.summary,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    author: { "@type": "Organization", name: post.byline, url: `${DEFAULT_SITE_URL}/about` },
    publisher: { "@id": `${DEFAULT_SITE_URL}/#org` },
    mainEntityOfPage: { "@id": `${url}#webpage` },
    inLanguage: "en-IN",
  };
}

function PostBody({ post }: { post: Post }) {
  const { data: related } = useRelated(post.relatedContentIds);

  return (
    <article className="container-wide py-14 md:py-20">
      <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.1em] text-subtle">
        <span>{JOURNAL_TYPE_LABEL[post.type]}</span>
        <span aria-hidden="true">·</span>
        <time dateTime={post.publishedAt}>{formatPostDate(post.publishedAt)}</time>
        <span aria-hidden="true">·</span>
        <span>{post.readingMinutes} min read</span>
      </div>

      <h1 className="mt-5 max-w-[20ch] font-display text-[clamp(2rem,5vw,3.5rem)] font-semibold leading-[1.02] tracking-[-0.03em] text-ink">
        {post.title}
      </h1>
      <p className="mt-5 max-w-[62ch] text-lg leading-relaxed text-subtle">{post.summary}</p>
      <p className="mt-6 border-t border-[var(--hairline)] pt-5 text-sm text-subtle">
        By <span className="text-ink">{post.byline}</span>
      </p>

      <div className="mt-10">
        <Markdown body={post.body} />
      </div>

      {related && related.length > 0 && (
        <div className="mt-14 border-t border-[var(--hairline)] pt-8">
          <p className="mono-label">Referenced here</p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {related.map((r) => (
              <Link
                key={r.id}
                to={r.canonicalPath}
                className="rounded-lg border border-[var(--hairline)] bg-surface-1 p-4 transition-colors duration-fast hover:border-[var(--hairline-strong)]"
              >
                <p className="mono-label">{r.kind}</p>
                <p className="mt-1 text-sm font-medium text-ink">{"name" in r ? r.name : r.title}</p>
              </Link>
            ))}
          </div>
        </div>
      )}

      <div className="mt-12 flex flex-wrap gap-3">
        <Link to="/journal" className="studio-button studio-button-secondary">
          <ArrowLeft className="h-4 w-4" /> All entries
        </Link>
        <Link to={post.ctaPath ?? "/intern"} className="studio-button studio-button-primary">
          {post.ctaLabel ?? "See open programs"} <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}
