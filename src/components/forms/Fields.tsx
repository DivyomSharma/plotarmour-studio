import { useEffect, useRef } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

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

  useEffect(() => {
    if (hasErrors) ref.current?.focus();
  }, [attempt, hasErrors]);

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
