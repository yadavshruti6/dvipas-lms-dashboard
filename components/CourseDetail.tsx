"use client";

import Link from "next/link";
import type { Course } from "@/lib/data";
import {
  completedLessonCount,
  courseProgress,
  formatDuration,
  totalDurationMinutes,
  type CompletedSet,
} from "@/lib/progress";
import CourseThumbnail from "@/components/CourseThumbnail";
import LessonItem from "@/components/LessonItem";
import ProgressBar from "@/components/ProgressBar";

interface CourseDetailProps {
  course: Course;
  completed: CompletedSet;
  onToggleLesson: (lessonId: string) => void;
  onSetCourseComplete: (lessonIds: string[], complete: boolean) => void;
}

export default function CourseDetail({
  course,
  completed,
  onToggleLesson,
  onSetCourseComplete,
}: CourseDetailProps) {
  const progress = courseProgress(course, completed);
  const done = completedLessonCount(course, completed);
  const total = course.lessons.length;
  const allDone = total > 0 && done === total;
  const lessonIds = course.lessons.map((l) => l.id);

  return (
    <div>
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-indigo-600 hover:text-indigo-800 focus-visible:outline-2 focus-visible:outline-indigo-600"
      >
        <svg
          className="h-4 w-4"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="m15 18-6-6 6-6" />
        </svg>
        Back to dashboard
      </Link>

      <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="relative">
          <CourseThumbnail course={course} />
          <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-black/30 to-transparent" />
        </div>
        <div className="p-5 sm:p-7">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
            <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-indigo-700">
              {course.category}
            </span>
            <span className="rounded-full bg-slate-100 px-2.5 py-1 text-slate-700">
              {course.level}
            </span>
            <span className="rounded-full bg-slate-100 px-2.5 py-1 text-slate-700">
              {total} lessons · {formatDuration(totalDurationMinutes(course))}
            </span>
          </div>

          <h1 className="mt-4 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            {course.title}
          </h1>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base">
            {course.description}
          </p>
          <p className="mt-2 text-sm text-slate-500">
            Instructor: {course.instructor}
          </p>

          <div className="mt-6 rounded-xl bg-slate-50 p-4" aria-live="polite">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium text-slate-700">
                {done} of {total} lessons completed
              </span>
              <span className="text-lg font-bold text-slate-900">{progress}%</span>
            </div>
            <ProgressBar
              value={progress}
              label={`${course.title} progress`}
              className="mt-2"
            />
            {allDone && (
              <p className="mt-3 flex items-center gap-1.5 text-sm font-semibold text-emerald-700">
                <svg
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                Course complete — well done!
              </p>
            )}
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => onSetCourseComplete(lessonIds, true)}
              disabled={allDone}
              className="rounded-full bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-indigo-600"
            >
              Mark all complete
            </button>
            <button
              type="button"
              onClick={() => onSetCourseComplete(lessonIds, false)}
              disabled={done === 0}
              className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:border-slate-400 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-indigo-600"
            >
              Reset course
            </button>
          </div>
        </div>
      </div>

      <section aria-labelledby="lessons-heading" className="mt-8">
        <h2
          id="lessons-heading"
          className="text-xl font-bold tracking-tight text-slate-900"
        >
          Lessons
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Tick a lesson off when you finish it — your progress saves
          automatically on this device.
        </p>
        <ul className="mt-4 space-y-3">
          {course.lessons.map((lesson, index) => (
            <LessonItem
              key={lesson.id}
              lesson={lesson}
              index={index}
              completed={completed.has(lesson.id)}
              onToggle={onToggleLesson}
            />
          ))}
        </ul>
      </section>
    </div>
  );
}
