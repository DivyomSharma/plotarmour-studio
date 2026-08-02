import { type ReactNode } from "react";
import { Link } from "react-router-dom";
import { AlertTriangle, Inbox, RotateCw, SearchX, Archive } from "lucide-react";

/**
 * Reusable data-state surfaces (spec §7). Every data-backed view uses these so
 * loading, empty, no-results, error, and archived states are consistent and
 * never render blank space.
 */

/** Skeleton rows that preserve the eventual layout. */
export function StateLoading({ rows = 3, label = "Loading" }: { rows?: number; label?: string }) {
  return (
    <div role="status" aria-live="polite" className="space-y-3">
      <span className="sr-only">{label}…</span>
      {Array.from({ length: rows }).map((_, i) => (
        <div
          key={i}
          className="h-20 animate-pulse rounded-lg border border-[var(--hairline)] bg-surface-1"
        />
      ))}
    </div>
  );
}

interface StateShellProps {
  icon: ReactNode;
  title: string;
  body: string;
  children?: ReactNode;
}

function StateShell({ icon, title, body, children }: StateShellProps) {
  return (
    <div className="flex flex-col items-start rounded-lg border border-[var(--hairline)] bg-surface-1 p-8 md:p-10">
      <span className="grid h-10 w-10 place-items-center rounded-md border border-[var(--hairline-strong)] text-subtle">
        {icon}
      </span>
      <h3 className="mt-4 font-display text-xl font-semibold text-ink">{title}</h3>
      <p className="mt-2 max-w-[52ch] text-sm leading-relaxed text-subtle">{body}</p>
      {children && <div className="mt-5 flex flex-wrap gap-3">{children}</div>}
    </div>
  );
}

/** Nothing exists yet — explain what, why it matters, and the next action. */
export function StateEmpty({
  title = "Nothing here yet",
  body,
  action,
}: {
  title?: string;
  body: string;
  action?: { label: string; href: string };
}) {
  return (
    <StateShell icon={<Inbox className="h-5 w-5" />} title={title} body={body}>
      {action && (
        <Link to={action.href} className="studio-button studio-button-secondary">
          {action.label}
        </Link>
      )}
    </StateShell>
  );
}

/** Search/filter returned nothing — preserve filters, offer one-click clear. */
export function StateNoResults({
  query,
  onClear,
}: {
  query?: string;
  onClear?: () => void;
}) {
  return (
    <StateShell
      icon={<SearchX className="h-5 w-5" />}
      title="No matches"
      body={
        query
          ? `Nothing matched “${query}”. Try a broader term or adjust the filters — the active filters are still applied.`
          : "No items match the active filters. Try clearing a filter or exploring an adjacent category."
      }
    >
      {onClear && (
        <button type="button" onClick={onClear} className="studio-button studio-button-secondary">
          Clear filters
        </button>
      )}
    </StateShell>
  );
}

/** Something failed — plain language, retained content, retry/contact path. */
export function StateError({
  onRetry,
  body = "Something went wrong loading this. Your place is kept — try again, or reach the team if it persists.",
}: {
  onRetry?: () => void;
  body?: string;
}) {
  return (
    <StateShell icon={<AlertTriangle className="h-5 w-5" />} title="Couldn't load this" body={body}>
      {onRetry && (
        <button type="button" onClick={onRetry} className="studio-button studio-button-secondary">
          <RotateCw className="h-4 w-4" /> Retry
        </button>
      )}
      <a href="mailto:career.theplotarmour@gmail.com" className="studio-button studio-button-ghost">
        Contact the team
      </a>
    </StateShell>
  );
}

/** Archived item — preserve canonical URL, show archive date + successor. */
export function StateArchived({
  archivedAt,
  successor,
}: {
  archivedAt?: string;
  successor?: { label: string; href: string };
}) {
  return (
    <StateShell
      icon={<Archive className="h-5 w-5" />}
      title="Archived"
      body={`This has been archived${
        archivedAt ? ` (${new Date(archivedAt).toLocaleDateString()})` : ""
      } and is kept for reference. Its link stays stable.`}
    >
      {successor && (
        <Link to={successor.href} className="studio-button studio-button-secondary">
          {successor.label}
        </Link>
      )}
    </StateShell>
  );
}
