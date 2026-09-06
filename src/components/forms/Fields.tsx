import { useEffect, useRef, useState } from "react";
import { CalendarIcon, Loader2, MapPin } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";

/**
 * Shared form field primitives (spec §27). One implementation so every Studio
 * form — venture enquiry, fellowship waitlist — has identical labelling, error
 * wiring (aria-invalid + aria-describedby), and focus treatment.
 */

export function FieldLabel({ htmlFor, label, required, hint }: { htmlFor: string; label: string; required?: boolean; hint?: string }) {
  return (
    <label htmlFor={htmlFor} className="flex items-center gap-2 text-[13px] font-medium text-ink">
      {label}
      {required && <span className="text-journal">*</span>}
      {hint && <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-subtle">{hint}</span>}
    </label>
  );
}

export function FieldError({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <p id={id} className="mt-1.5 text-[13px] text-journal">
      {children}
    </p>
  );
}

const controlClass =
  "mt-1.5 w-full rounded-md border border-[var(--hairline-strong)] bg-surface-1 px-3.5 py-2.5 text-sm text-ink placeholder:text-subtle focus:border-ink";

export function TextField({
  id, label, value, onChange, onBlur, error, required, type = "text", hint, placeholder,
}: {
  id: string; label: string; value: string; onChange: (v: string) => void; onBlur?: () => void;
  error?: string; required?: boolean; type?: string; hint?: string; placeholder?: string;
}) {
  return (
    <div>
      <FieldLabel htmlFor={id} label={label} required={required} hint={hint} />
      <input
        id={id}
        type={type}
        required={required}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-err` : undefined}
        className={controlClass}
      />
      {error && <FieldError id={`${id}-err`}>{error}</FieldError>}
    </div>
  );
}

export function SelectField({
  id, label, value, onChange, onBlur, error, required, options, placeholder, hint,
}: {
  id: string; label: string; value: string; onChange: (v: string) => void; onBlur?: () => void;
  error?: string; required?: boolean; options: string[]; placeholder: string; hint?: string;
}) {
  return (
    <div>
      <FieldLabel htmlFor={id} label={label} required={required} hint={hint} />
      <Select value={value || undefined} onValueChange={onChange}>
        <SelectTrigger
          id={id}
          onBlur={onBlur}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-err` : undefined}
          className={controlClass + " flex items-center justify-between [&>span]:text-left"}
        >
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent className="border-[var(--hairline-strong)] bg-surface-1 text-ink">
          {options.map((o) => (
            <SelectItem key={o} value={o} className="text-sm text-subtle focus:bg-white/5 focus:text-ink">
              {o}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      {error && <FieldError id={`${id}-err`}>{error}</FieldError>}
    </div>
  );
}

/** Parses a `yyyy-MM-dd` string as a local date (avoids UTC-shift off-by-one). */
function parseIsoDate(value: string): Date | undefined {
  if (!value) return undefined;
  const [y, m, d] = value.split("-").map(Number);
  if (!y || !m || !d) return undefined;
  return new Date(y, m - 1, d);
}

function toIsoDate(date: Date): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

/** Inbuilt calendar date picker, styled to match the other field primitives. */
export function DateField({
  id, label, value, onChange, onBlur, error, required, hint, placeholder = "Select a date",
}: {
  id: string; label: string; value: string; onChange: (v: string) => void; onBlur?: () => void;
  error?: string; required?: boolean; hint?: string; placeholder?: string;
}) {
  const [open, setOpen] = useState(false);
  const selected = parseIsoDate(value);

  return (
    <div>
      <FieldLabel htmlFor={id} label={label} required={required} hint={hint} />
      <Popover
        open={open}
        onOpenChange={(next) => {
          setOpen(next);
          if (!next) onBlur?.();
        }}
      >
        <PopoverTrigger asChild>
          <button
            type="button"
            id={id}
            aria-invalid={!!error}
            aria-describedby={error ? `${id}-err` : undefined}
            className={cn(controlClass, "flex items-center justify-between text-left", !value && "text-subtle")}
          >
            {selected ? selected.toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" }) : placeholder}
            <CalendarIcon className="h-4 w-4 shrink-0 opacity-60" />
          </button>
        </PopoverTrigger>
        <PopoverContent align="start" className="w-auto border-[var(--hairline-strong)] bg-surface-1 p-0">
          <Calendar
            mode="single"
            selected={selected}
            onSelect={(date) => {
              if (date) onChange(toIsoDate(date));
              setOpen(false);
              onBlur?.();
            }}
            initialFocus
          />
        </PopoverContent>
      </Popover>
      {error && <FieldError id={`${id}-err`}>{error}</FieldError>}
    </div>
  );
}

interface LocationSuggestion {
  label: string;
}

/** Real-location autocomplete backed by OpenStreetMap Nominatim (no API key). */
export function LocationField({
  id, label, value, onChange, onBlur, error, required, hint, placeholder = "City, country",
}: {
  id: string; label: string; value: string; onChange: (v: string) => void; onBlur?: () => void;
  error?: string; required?: boolean; hint?: string; placeholder?: string;
}) {
  const [suggestions, setSuggestions] = useState<LocationSuggestion[]>([]);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout>>();
  const abortRef = useRef<AbortController>();
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  const search = (query: string) => {
    clearTimeout(timeoutRef.current);
    abortRef.current?.abort();
    if (query.trim().length < 3) {
      setSuggestions([]);
      return;
    }
    timeoutRef.current = setTimeout(async () => {
      const controller = new AbortController();
      abortRef.current = controller;
      setLoading(true);
      try {
        const res = await fetch(
          `https://nominatim.openstreetmap.org/search?format=json&addressdetails=1&limit=5&q=${encodeURIComponent(query)}`,
          { signal: controller.signal, headers: { Accept: "application/json" } },
        );
        const data: Array<{ address?: Record<string, string>; display_name: string }> = await res.json();
        setSuggestions(
          data.map((item) => {
            const a = item.address ?? {};
            const city = a.city || a.town || a.village || a.county || "";
            const region = a.state || "";
            const country = a.country || "";
            const label = [city, region, country].filter(Boolean).join(", ") || item.display_name;
            return { label };
          }),
        );
        setOpen(true);
      } catch {
        // network hiccup — leave the field as free text
      } finally {
        setLoading(false);
      }
    }, 350);
  };

  return (
    <div ref={containerRef} className="relative">
      <FieldLabel htmlFor={id} label={label} required={required} hint={hint} />
      <div className="relative mt-1.5">
        <MapPin className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-subtle" />
        <input
          id={id}
          type="text"
          required={required}
          value={value}
          placeholder={placeholder}
          onChange={(e) => {
            onChange(e.target.value);
            search(e.target.value);
          }}
          onFocus={() => suggestions.length > 0 && setOpen(true)}
          onBlur={onBlur}
          autoComplete="off"
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-err` : undefined}
          className={controlClass.replace("mt-1.5 ", "").replace("px-3.5", "pl-9 pr-3.5")}
        />
        {loading && <Loader2 className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 animate-spin text-subtle" />}
      </div>
      {open && suggestions.length > 0 && (
        <ul className="absolute z-20 mt-1.5 w-full overflow-hidden rounded-md border border-[var(--hairline-strong)] bg-surface-1 shadow-lg">
          {suggestions.map((s) => (
            <li key={s.label}>
              <button
                type="button"
                className="block w-full px-3.5 py-2.5 text-left text-sm text-subtle hover:bg-white/5 hover:text-ink"
                onMouseDown={(e) => {
                  e.preventDefault();
                  onChange(s.label);
                  setSuggestions([]);
                  setOpen(false);
                }}
              >
                {s.label}
              </button>
            </li>
          ))}
        </ul>
      )}
      {error && <FieldError id={`${id}-err`}>{error}</FieldError>}
    </div>
  );
}

export function TextAreaField({
  id, label, value, onChange, onBlur, error, required, hint, rows = 4, placeholder,
}: {
  id: string; label: string; value: string; onChange: (v: string) => void; onBlur?: () => void;
  error?: string; required?: boolean; hint?: string; rows?: number; placeholder?: string;
}) {
  return (
    <div>
      <FieldLabel htmlFor={id} label={label} required={required} hint={hint} />
      <textarea
        id={id}
        required={required}
        rows={rows}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-err` : undefined}
        className={controlClass}
      />
      {error && <FieldError id={`${id}-err`}>{error}</FieldError>}
    </div>
  );
}

/**
 * Accessible error summary shown above a form on failed submit. It moves focus
 * to itself on every failed attempt — `attempt` is a counter the form bumps, so
 * a second submit with the same errors still announces. Focus happens in an
 * effect because the node does not exist yet when the submit handler runs.
 */
export function ErrorSummary({
  entries, attempt,
}: {
  entries: [string, string][];
  attempt: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const hasErrors = entries.length > 0;

  // Only refocus on a new submit attempt, not on every per-field blur error —
  // else picking a date or leaving any field scrolls the page back to top.
  useEffect(() => {
    if (attempt > 0 && hasErrors) ref.current?.focus();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [attempt]);

  if (!hasErrors) return null;
  return (
    <div
      ref={ref}
      tabIndex={-1}
      role="alert"
      className="mb-6 rounded-md border border-journal/40 bg-journal/10 p-4 text-sm"
    >
      <p className="font-medium text-ink">Please fix the following:</p>
      <ul className="mt-2 list-disc space-y-1 pl-5 text-subtle">
        {entries.map(([field, msg]) => (
          <li key={field}>
            <a href={`#f-${field}`} className="underline underline-offset-2 hover:text-ink">
              {msg}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
