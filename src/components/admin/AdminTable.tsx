import { type ReactNode } from "react";
import { Download } from "lucide-react";

export interface Column<T> {
  key: string;
  header: string;
  render: (row: T) => ReactNode;
  className?: string;
}

interface AdminTableProps<T> {
  title: string;
  subtitle?: string;
  columns: Column<T>[];
  rows: T[];
  loading: boolean;
  error: string | null;
  empty: string;
  getKey: (row: T) => string;
  onExport?: () => void;
  toolbar?: ReactNode;
}

/** Shared admin list: header, optional CSV export, loading/error/empty, table. */
export function AdminTable<T>({
  title, subtitle, columns, rows, loading, error, empty, getKey, onExport, toolbar,
}: AdminTableProps<T>) {
  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-semibold tracking-[-0.02em] text-ink">{title}</h1>
          {subtitle && <p className="mt-1 text-sm text-subtle">{subtitle}</p>}
        </div>
        <div className="flex items-center gap-2">
          {toolbar}
          {onExport && rows.length > 0 && (
            <button
              type="button"
              onClick={onExport}
              className="inline-flex items-center gap-1.5 rounded-md border border-[var(--hairline-strong)] px-3 py-1.5 text-[13px] text-subtle transition-colors duration-fast hover:text-ink"
            >
              <Download className="h-3.5 w-3.5" /> Export CSV
            </button>
          )}
        </div>
      </div>

      <div className="mt-6 overflow-x-auto rounded-lg border border-[var(--hairline)]">
        <table className="w-full min-w-[640px] text-sm">
          <thead>
            <tr className="border-b border-[var(--hairline)] text-left font-mono text-[10px] uppercase tracking-[0.1em] text-subtle">
              {columns.map((c) => (
                <th key={c.key} className={`px-4 py-3 font-normal ${c.className ?? ""}`}>{c.header}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading && (
              <tr><td colSpan={columns.length} className="px-4 py-10 text-center text-subtle">Loading…</td></tr>
            )}
            {!loading && error && (
              <tr><td colSpan={columns.length} className="px-4 py-10 text-center text-journal">{error}</td></tr>
            )}
            {!loading && !error && rows.length === 0 && (
              <tr><td colSpan={columns.length} className="px-4 py-10 text-center text-subtle">{empty}</td></tr>
            )}
            {!loading && !error && rows.map((row) => (
              <tr key={getKey(row)} className="border-b border-[var(--hairline)] align-top last:border-0">
                {columns.map((c) => (
                  <td key={c.key} className={`px-4 py-3 ${c.className ?? ""}`}>{c.render(row)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const fmt = (iso: string) => new Date(iso).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
export { fmt as fmtDate };
