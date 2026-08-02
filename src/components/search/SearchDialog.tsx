import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { useSearch } from "@/hooks/useContent";

const KIND_LABEL: Record<string, string> = {
  venture: "Venture",
  research: "Research",
  blueprint: "Blueprint",
  knowledge: "Knowledge",
  person: "Person",
  program: "Program",
};

/**
 * Global search (spec §14.3). Opens from the header and ⌘/Ctrl+K. Indexes only
 * published content (repository.search). Debounced, keyboard-navigable via cmdk,
 * results after 2 characters. Empty states suggest, never blame.
 */
export function SearchDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [debounced, setDebounced] = useState("");

  useEffect(() => {
    const id = window.setTimeout(() => setDebounced(query), 200);
    return () => window.clearTimeout(id);
  }, [query]);

  // Reset on close.
  useEffect(() => {
    if (!open) {
      setQuery("");
      setDebounced("");
    }
  }, [open]);

  const { data: results = [], isFetching } = useSearch(debounced);

  const go = (route: string) => {
    onOpenChange(false);
    navigate(route);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-xl overflow-hidden border-[var(--hairline-strong)] bg-surface-1 p-0 shadow-2xl shadow-black/60">
        <DialogTitle className="sr-only">Search PlotArmour Studio</DialogTitle>
        <Command shouldFilter={false} className="bg-transparent [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-[0.12em] [&_[cmdk-group-heading]]:text-subtle">
          <CommandInput
            value={query}
            onValueChange={setQuery}
            placeholder="Search ventures, research, programs…"
          />
          <CommandList>
            {debounced.trim().length < 2 ? (
              <div className="px-4 py-6 text-center text-sm text-subtle">
                Type at least 2 characters. Try “Keystone”, “manufacturing”, or “internship”.
              </div>
            ) : results.length === 0 && !isFetching ? (
              <CommandEmpty>
                <div className="px-2 py-4 text-center">
                  <p className="text-sm text-ink">No matches for “{debounced}”.</p>
                  <p className="mt-1 text-[13px] text-subtle">
                    Try a broader term, or browse{" "}
                    <button type="button" onClick={() => go("/ventures")} className="text-ink underline underline-offset-4">
                      ventures
                    </button>
                    .
                  </p>
                </div>
              </CommandEmpty>
            ) : (
              <CommandGroup heading={`${results.length} result${results.length === 1 ? "" : "s"}`}>
                {results.map((r) => (
                  <CommandItem
                    key={r.id}
                    value={`${r.title} ${r.id}`}
                    onSelect={() => go(r.route)}
                    className="flex flex-col items-start gap-1 !py-2.5 aria-selected:bg-surface-2"
                  >
                    <span className="flex items-center gap-2">
                      <span className="rounded-sm bg-surface-2 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.1em] text-subtle">
                        {KIND_LABEL[r.kind] ?? r.kind}
                      </span>
                      <span className="text-sm font-medium text-ink">{r.title}</span>
                    </span>
                    <span className="line-clamp-1 text-[13px] text-subtle">{r.excerpt}</span>
                  </CommandItem>
                ))}
              </CommandGroup>
            )}
          </CommandList>
        </Command>
      </DialogContent>
    </Dialog>
  );
}
