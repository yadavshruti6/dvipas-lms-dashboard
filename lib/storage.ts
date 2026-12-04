import { DEFAULT_COMPLETED_LESSON_IDS } from "./data";

/**
 * Versioned localStorage key for lesson-completion state.
 * Bump the version if the stored shape ever changes.
 */
export const PROGRESS_STORAGE_KEY = "dvipas-lms-progress-v1";

/** Stored shape: a plain JSON array of completed lesson ids. */
export function parseStoredProgress(raw: string | null): Set<string> | null {
  if (raw === null) return null;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return null;
    return new Set(parsed.filter((id): id is string => typeof id === "string"));
  } catch {
    return null;
  }
}

export function serializeProgress(completed: ReadonlySet<string>): string {
  return JSON.stringify([...completed]);
}

/** Seed state used on a first visit (no stored progress yet). */
export function seedProgress(): Set<string> {
  return new Set(DEFAULT_COMPLETED_LESSON_IDS);
}
