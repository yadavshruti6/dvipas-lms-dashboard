"use client";

import { useMemo, useState } from "react";
import { COURSES, type CourseCategory } from "@/lib/data";
import {
  filterCourses,
  overallStats,
  type StatusFilter,
} from "@/lib/progress";
import { useProgress } from "@/lib/useProgress";
import CourseCard from "@/components/CourseCard";
import ErrorBoundary from "@/components/ErrorBoundary";
import FilterTabs from "@/components/FilterTabs";
import SearchBar from "@/components/SearchBar";
import StatsCard from "@/components/StatsCard";
import { CourseGridSkeleton, StatsSkeleton } from "@/components/Skeletons";

const ICONS = {
  book: (
    <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
    </svg>
  ),
  chart: (
    <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 3v18h18" />
      <path d="m7 15 4-6 4 3 5-8" />
    </svg>
  ),
  check: (
    <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  ),
  clock: (
    <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 6v6l4 2" />
    </svg>
  ),
};

export default function DashboardPage() {
  const { completed, loading, resetProgress } = useProgress();
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<StatusFilter>("all");
  const [category, setCategory] = useState<CourseCategory | "all">("all");
  const [confirmReset, setConfirmReset] = useState(false);

  const stats = useMemo(() => overallStats(COURSES, completed), [completed]);
  const visibleCourses = useMemo(
    () => filterCourses(COURSES, completed, { query, category, status }),
    [completed, query, category, status],
  );

  const filtersActive =
    query.trim() !== "" || status !== "all" || category !== "all";

  const clearFilters = () => {
    setQuery("");
    setStatus("all");
    setCategory("all");
  };

  return (
    <div>
      {/* Welcome */}
      <section aria-labelledby="welcome-heading">
        <h1
          id="welcome-heading"
          className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
        >
          Welcome back, Shruti
        </h1>
        <p className="mt-1 text-sm text-slate-600 sm:text-base">
          Keep going — here is where your learning stands today.
        </p>
      </section>

      {/* Stats */}
      <section aria-label="Learning statistics" className="mt-6">
        {loading ? (
          <StatsSkeleton />
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatsCard
              label="Enrolled courses"
              value={String(stats.enrolledCourses)}
              subtext={`${stats.totalLessons} lessons in total`}
              icon={ICONS.book}
            />
            <StatsCard
              label="Overall completion"
              value={`${stats.overallCompletion}%`}
              subtext={`${stats.completedLessons} of ${stats.totalLessons} lessons done`}
              icon={ICONS.chart}
            />
            <StatsCard
              label="Completed lessons"
              value={String(stats.completedLessons)}
              subtext="Nice work — keep the streak going"
              icon={ICONS.check}
            />
            <StatsCard
              label="Pending lessons"
              value={String(stats.pendingLessons)}
              subtext="Still to go"
              icon={ICONS.clock}
            />
          </div>
        )}
      </section>

      {/* Search + filters */}
      <section aria-label="Find a course" className="mt-8">
        <div className="flex flex-col gap-4">
          <SearchBar value={query} onChange={setQuery} />
          <FilterTabs
            status={status}
            onStatusChange={setStatus}
            category={category}
            onCategoryChange={setCategory}
          />
        </div>
      </section>

      {/* Course grid */}
      <section aria-labelledby="courses-heading" className="mt-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2
            id="courses-heading"
            className="text-xl font-bold tracking-tight text-slate-900"
          >
            My Courses
            {!loading && (
              <span
                aria-live="polite"
                className="ml-2 text-sm font-medium text-slate-500"
              >
                ({visibleCourses.length} of {COURSES.length})
              </span>
            )}
          </h2>
          {!loading && stats.completedLessons > 0 && (
            <button
              type="button"
              onClick={() => {
                if (confirmReset) {
                  resetProgress();
                  setConfirmReset(false);
                } else {
                  setConfirmReset(true);
                }
              }}
              onBlur={() => setConfirmReset(false)}
              className="rounded-full border border-slate-300 bg-white px-3.5 py-1.5 text-sm font-medium text-slate-700 hover:border-red-400 hover:text-red-700 focus-visible:outline-2 focus-visible:outline-indigo-600"
            >
              {confirmReset ? "Click again to confirm reset" : "Reset progress"}
            </button>
          )}
        </div>

        <ErrorBoundary>
          {loading ? (
            <div className="mt-4">
              <CourseGridSkeleton />
            </div>
          ) : visibleCourses.length === 0 ? (
            <div className="mt-4 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
              <h3 className="text-lg font-semibold text-slate-900">
                No courses found
              </h3>
              <p className="mx-auto mt-1 max-w-md text-sm text-slate-600">
                Nothing matches{" "}
                {query.trim() ? (
                  <>
                    “<span className="font-medium">{query.trim()}</span>”
                  </>
                ) : (
                  "these filters"
                )}
                {category !== "all" && <> in {category}</>}
                {status !== "all" && (
                  <> with status {status.replace("-", " ")}</>
                )}
                . Try a different search or clear the filters.
              </p>
              {filtersActive && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="mt-4 rounded-full bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-indigo-600"
                >
                  Clear filters
                </button>
              )}
            </div>
          ) : (
            <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {visibleCourses.map((course) => (
                <CourseCard
                  key={course.id}
                  course={course}
                  completed={completed}
                />
              ))}
            </div>
          )}
        </ErrorBoundary>
      </section>

      <p className="mt-10 text-center text-xs text-slate-500">
        Sample courses shown for demonstration. Progress is saved in your
        browser only.
      </p>
    </div>
  );
}
