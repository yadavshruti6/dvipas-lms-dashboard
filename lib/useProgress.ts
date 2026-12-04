"use client";

import { useCallback, useEffect, useState } from "react";
import {
  PROGRESS_STORAGE_KEY,
  parseStoredProgress,
  seedProgress,
  serializeProgress,
} from "@/lib/storage";

export interface ProgressState {
  /** Completed lesson ids. Empty until the stored state has been read. */
  completed: Set<string>;
  /** True while the initial localStorage read is still pending. */
  loading: boolean;
  toggleLesson: (lessonId: string) => void;
  setCourseComplete: (lessonIds: string[], complete: boolean) => void;
  resetProgress: () => void;
}

/**
 * Owns lesson-completion state and persists it to localStorage under a
 * versioned key. On first load the stored value wins; with nothing stored,
 * the sample seed is used so the dashboard is not entirely empty.
 */
export function useProgress(): ProgressState {
  // Lazily read localStorage on the client during the first render.
  // The server renders with an empty set; while `loading` is true the UI
  // only shows skeletons, so the rendered output stays identical.
  const [completed, setCompleted] = useState<Set<string>>(() => {
    if (typeof window === "undefined") return new Set<string>();
    try {
      const stored = parseStoredProgress(
        window.localStorage.getItem(PROGRESS_STORAGE_KEY),
      );
      return stored ?? seedProgress();
    } catch {
      return seedProgress();
    }
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time post-mount reveal, not a derived-state cascade
    setLoading(false);
  }, []);

  useEffect(() => {
    if (loading) return;
    try {
      window.localStorage.setItem(
        PROGRESS_STORAGE_KEY,
        serializeProgress(completed),
      );
    } catch {
      // Storage full / unavailable (e.g. private mode): keep in-memory state.
    }
  }, [completed, loading]);

  const toggleLesson = useCallback((lessonId: string) => {
    setCompleted((prev) => {
      const next = new Set(prev);
      if (next.has(lessonId)) next.delete(lessonId);
      else next.add(lessonId);
      return next;
    });
  }, []);

  const setCourseComplete = useCallback((lessonIds: string[], complete: boolean) => {
    setCompleted((prev) => {
      const next = new Set(prev);
      for (const id of lessonIds) {
        if (complete) next.add(id);
        else next.delete(id);
      }
      return next;
    });
  }, []);

  const resetProgress = useCallback(() => {
    setCompleted(new Set());
  }, []);

  return { completed, loading, toggleLesson, setCourseComplete, resetProgress };
}
