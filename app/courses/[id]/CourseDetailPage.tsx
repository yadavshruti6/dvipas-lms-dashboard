"use client";

import { getCourseById } from "@/lib/data";
import { useProgress } from "@/lib/useProgress";
import CourseDetail from "@/components/CourseDetail";
import ErrorBoundary from "@/components/ErrorBoundary";
import { notFound } from "next/navigation";

/**
 * Client wrapper for the course detail page: owns the shared progress
 * state (localStorage-backed) and hands it to the presentational
 * CourseDetail component. The server page resolves the course first.
 */
export default function CourseDetailPage({ courseId }: { courseId: string }) {
  const course = getCourseById(courseId);
  const { completed, loading, toggleLesson, setCourseComplete } = useProgress();

  if (!course) notFound();

  if (loading) {
    return (
      <div role="status" aria-label="Loading course">
        <div className="h-6 w-32 animate-pulse rounded bg-slate-200" />
        <div className="mt-4 h-72 animate-pulse rounded-2xl bg-slate-200" />
        <div className="mt-8 space-y-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="h-20 animate-pulse rounded-xl border border-slate-200 bg-slate-100"
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <ErrorBoundary>
      <CourseDetail
        course={course}
        completed={completed}
        onToggleLesson={toggleLesson}
        onSetCourseComplete={setCourseComplete}
      />
    </ErrorBoundary>
  );
}
