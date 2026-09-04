import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { SEMANTIC_ACCENTS, type SemanticAccent } from "@/content/types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Semantic accent → CSS custom property, for inline color/box-shadow styles. */
export const accentVar: Record<SemanticAccent, string> = Object.fromEntries(
  SEMANTIC_ACCENTS.map((a) => [a, `var(--${a})`])
) as Record<SemanticAccent, string>;

/** Medium date: "Jan 5, 2026". */
export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });

/** Short date: "Jan 5". */
export const formatDateShort = (iso: string) =>
  new Date(iso).toLocaleDateString(undefined, { month: "short", day: "numeric" });

/** Google-Sheets dd/mm/yyyy → "Mon YYYY"; falls back when blank/unparseable. */
export const formatSheetDate = (dateStr: string, fallback: string): string => {
  if (!dateStr) return fallback;
  const [day, month, year] = dateStr.split("/");
  if (!day || !month || !year) return dateStr;
  const date = new Date(Number(year), Number(month) - 1, Number(day));
  if (Number.isNaN(date.getTime())) return dateStr;
  return date.toLocaleDateString("en-US", { month: "short", year: "numeric" });
};
