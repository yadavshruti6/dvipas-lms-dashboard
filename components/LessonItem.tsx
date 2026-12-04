import type { Lesson } from "@/lib/data";

interface LessonItemProps {
  lesson: Lesson;
  index: number;
  completed: boolean;
  onToggle: (lessonId: string) => void;
}

export default function LessonItem({ lesson, index, completed, onToggle }: LessonItemProps) {
  return (
    <li
      className={`flex items-start gap-3 rounded-xl border p-4 transition ${
        completed
          ? "border-emerald-200 bg-emerald-50/60"
          : "border-slate-200 bg-white hover:border-slate-300"
      }`}
    >
      <input
        type="checkbox"
        id={`lesson-${lesson.id}`}
        checked={completed}
        onChange={() => onToggle(lesson.id)}
        className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer accent-indigo-600 focus-visible:outline-2 focus-visible:outline-indigo-600 focus-visible:outline-offset-2"
        aria-label={`Mark "${lesson.title}" as ${completed ? "not completed" : "completed"}`}
      />
      <label
        htmlFor={`lesson-${lesson.id}`}
        className="flex flex-1 cursor-pointer flex-col gap-0.5"
      >
        <span className="flex flex-wrap items-baseline gap-x-2">
          <span className="text-xs font-semibold text-slate-500">
            Lesson {index + 1}
          </span>
          <span
            className={`text-sm font-medium leading-snug sm:text-base ${
              completed ? "text-slate-500 line-through" : "text-slate-900"
            }`}
          >
            {lesson.title}
          </span>
        </span>
        <span className="text-sm text-slate-600">{lesson.summary}</span>
        <span className="text-xs text-slate-500">{lesson.durationMinutes} min</span>
      </label>
      {completed && (
        <span className="shrink-0 rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-semibold text-emerald-800">
          Done
        </span>
      )}
    </li>
  );
}
