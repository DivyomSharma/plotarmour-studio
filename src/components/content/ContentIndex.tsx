import { type ReactNode } from "react";
import { StudioPage } from "@/components/site/StudioPage";
import { StateLoading, StateError, StateEmpty } from "@/components/states/States";

interface ContentIndexProps<T> {
  title: string;
  description: string;
  path: string;
  kicker: string;
  heading: string;
  intro: string;
  items: T[] | undefined;
  isLoading: boolean;
  isError: boolean;
  refetch: () => void;
  emptyBody: string;
  emptyAction?: { label: string; href: string };
  renderItem: (item: T) => ReactNode;
  getKey: (item: T) => string;
}

/**
 * Reusable index shell for a content type (research / blueprints / knowledge).
 * Handles loading, error, and empty states consistently. Only published items
 * reach it (the hooks filter), so an empty list is the honest state until a
 * library publishes.
 */
export function ContentIndex<T>({
  title,
  description,
  path,
  kicker,
  heading,
  intro,
  items,
  isLoading,
  isError,
  refetch,
  emptyBody,
  emptyAction,
  renderItem,
  getKey,
}: ContentIndexProps<T>) {
  const label = title.split(" · ")[0];
  return (
    <StudioPage
      title={title}
      description={description}
      path={path}
      breadcrumb={[
        { label: "Home", href: "/" },
        { label, href: path },
      ]}
    >
      <section className="container-wide py-14 md:py-20">
        <p className="mono-label">{kicker}</p>
        <h1 className="mt-4 max-w-3xl font-display text-[clamp(2rem,5vw,3.5rem)] font-semibold leading-[1.02] tracking-[-0.03em] text-ink">
          {heading}
        </h1>
        <p className="mt-4 max-w-[62ch] text-lg leading-relaxed text-subtle">{intro}</p>

        <div className="mt-10">
          {isLoading && <StateLoading rows={3} />}
          {isError && <StateError onRetry={refetch} />}
          {!isLoading && !isError && (!items || items.length === 0) && (
            <StateEmpty title="Publishing soon" body={emptyBody} action={emptyAction} />
          )}
          {items && items.length > 0 && (
            <div className="grid gap-3">{items.map((item) => (
              <div key={getKey(item)}>{renderItem(item)}</div>
            ))}</div>
          )}
        </div>
      </section>
    </StudioPage>
  );
}
