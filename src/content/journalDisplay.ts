import type { JournalType } from "./types";

/** Display vocabulary for journal entries — shared by the index and the post view. */
export const JOURNAL_TYPE_LABEL: Record<JournalType, string> = {
  "studio-note": "Studio note",
  "venture-update": "Venture update",
  perspective: "Perspective",
  "release-note": "Release note",
};

export const formatPostDate = (iso: string) =>
  new Date(iso).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
