import { INTERNSHIP_ROLES, INTERNSHIP_TRACKS } from "@/content/studio";

/** The four internship tracks — same list everywhere it appears. */
export const roleTracks = INTERNSHIP_TRACKS;

/**
 * Positions offered on the agreement/completion surfaces. Derived from the
 * same role list as the application form, so an offered position always
 * matches one actually applied for.
 */
export const INTERN_POSITIONS = INTERNSHIP_ROLES.map((role) => role.title);

/** Departments named on the agreement form — one per role category. */
export const INTERN_DEPARTMENTS = [...new Set(INTERNSHIP_ROLES.map((role) => role.category))];

/** The department a given position's role belongs to. */
export function departmentForPosition(position: string): string {
  return INTERNSHIP_ROLES.find((role) => role.title === position)?.category ?? "";
}

/** The full role record for a given position title, if one exists. */
export function roleForPosition(position: string) {
  return INTERNSHIP_ROLES.find((role) => role.title === position);
}
