import Link from "next/link";
import type { Course } from "@/lib/data";
import {
  completedLessonCount,
  courseProgress,
  courseStatus,
  formatDuration,
  totalDurationMinutes,
  STATUS_LABELS,
  type CompletedSet,
} from "@/lib/progress";
import CourseThumbnail from "./CourseThumbnail";
import ProgressBar from "./ProgressBar";

const STATUS_BADGE: Record<string, string> = {
  "not-started": "bg-slate-100 text-slate-700",
  "in-progress": "bg-amber-100 text-amber-800",
  completed: "bg-emerald-100 text-emerald-800",
};

interface CourseCardProps {
  course: Course;
  completed: CompletedSet;
}

export default function CourseCard({ course, completed }: CourseCardProps) {
  const progress = courseProgress(course, completed);
  const done = completedLessonCount(course, completed);
  const total = course.lessons.length;
  const status = courseStatus(course, completed);

  return (
    <Link
      href={`/courses/${course.id}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-2 focus-visible:outline-indigo-600"
      aria-label={`${course.title} — ${progress}% complete`}
    >
      <CourseThumbnail course={course} />
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-2 flex items-center justify-between gap-2">
          <span className="text-xs font-semibold uppercase tracking-wide text-indigo-600">
            {course.category}
          </span>
          <span
            className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${STATUS_BADGE[status]}`}
          >
            {STATUS_LABELS[status]}
          </span>
        </div>
        <h3 className="text-lg font-semibold leading-snug text-slate-900 group-hover:text-indigo-700">
          {course.title}
        </h3>
        <p className="mt-1.5 line-clamp-2 flex-1 text-sm leading-relaxed text-slate-600">
          {course.description}
        </p>
        <p className="mt-3 text-xs text-slate-500">
          {total} lessons · {formatDuration(totalDurationMinutes(course))} ·{" "}
          {course.level}
        </p>
        <div className="mt-4">
          <div className="mb-1.5 flex items-center justify-between text-xs font-medium">
            <span className="text-slate-600">
              {done} of {total} lessons completed
            </span>
            <span className="font-semibold text-slate-900">{progress}%</span>
          </div>
          <ProgressBar value={progress} label={`${course.title} progress`} />
        </div>
      </div>
    </Link>
  );
}
