import type { Course, CourseCategory } from "./data";

/** A set of lesson ids the student has marked complete. */
export type CompletedSet = ReadonlySet<string>;

export type CourseStatus = "not-started" | "in-progress" | "completed";

export const STATUS_LABELS: Record<CourseStatus, string> = {
  "not-started": "Not Started",
  "in-progress": "In Progress",
  completed: "Completed",
};

export const STATUS_FILTERS = ["all", "in-progress", "completed", "not-started"] as const;
export type StatusFilter = (typeof STATUS_FILTERS)[number];

export const STATUS_FILTER_LABELS: Record<StatusFilter, string> = {
  all: "All",
  "in-progress": "In Progress",
  completed: "Completed",
  "not-started": "Not Started",
};

/**
 * Percentage of a course's lessons completed, rounded to the nearest
 * whole number. A course with no lessons is 0%.
 */
export function courseProgress(course: Course, completed: CompletedSet): number {
  const total = course.lessons.length;
  if (total === 0) return 0;
  const done = course.lessons.filter((lesson) => completed.has(lesson.id)).length;
  return Math.round((done / total) * 100);
}

export function courseStatus(course: Course, completed: CompletedSet): CourseStatus {
  const progress = courseProgress(course, completed);
  if (progress === 0) return "not-started";
  if (progress === 100) return "completed";
  return "in-progress";
}

export function completedLessonCount(course: Course, completed: CompletedSet): number {
  return course.lessons.filter((lesson) => completed.has(lesson.id)).length;
}

export function totalDurationMinutes(course: Course): number {
  return course.lessons.reduce((sum, lesson) => sum + lesson.durationMinutes, 0);
}

export function formatDuration(totalMinutes: number): string {
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  if (hours === 0) return `${minutes} min`;
  if (minutes === 0) return `${hours}h`;
  return `${hours}h ${minutes}m`;
}

export interface OverallStats {
  enrolledCourses: number;
  totalLessons: number;
  completedLessons: number;
  pendingLessons: number;
  /** Overall completion %, rounded. 0 when there are no lessons at all. */
  overallCompletion: number;
}

export function overallStats(courses: Course[], completed: CompletedSet): OverallStats {
  const totalLessons = courses.reduce((sum, c) => sum + c.lessons.length, 0);
  const completedLessons = courses.reduce(
    (sum, c) => sum + completedLessonCount(c, completed),
    0,
  );
  return {
    enrolledCourses: courses.length,
    totalLessons,
    completedLessons,
    pendingLessons: totalLessons - completedLessons,
    overallCompletion:
      totalLessons === 0 ? 0 : Math.round((completedLessons / totalLessons) * 100),
  };
}

export interface CourseFilters {
  query: string;
  category: CourseCategory | "all";
  status: StatusFilter;
}

/** Filter courses by search text (title/description), category and status. */
export function filterCourses(
  courses: Course[],
  completed: CompletedSet,
  filters: CourseFilters,
): Course[] {
  const query = filters.query.trim().toLowerCase();
  return courses.filter((course) => {
    if (query) {
      const haystack = `${course.title} ${course.description}`.toLowerCase();
      if (!haystack.includes(query)) return false;
    }
    if (filters.category !== "all" && course.category !== filters.category) {
      return false;
    }
    if (filters.status !== "all" && courseStatus(course, completed) !== filters.status) {
      return false;
    }
    return true;
  });
}
