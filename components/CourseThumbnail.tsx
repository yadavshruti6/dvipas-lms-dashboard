import type { Course } from "@/lib/data";

/**
 * Self-contained course thumbnail: a CSS gradient plus an inline SVG icon.
 * No external images, so the app renders fully offline.
 */
export function CourseIcon({ icon, className = "h-12 w-12" }: { icon: Course["icon"]; className?: string }) {
  const common = {
    className,
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    viewBox: "0 0 24 24",
    "aria-hidden": true,
  };
  switch (icon) {
    case "code":
      return (
        <svg {...common}>
          <path d="m8 6-6 6 6 6" />
          <path d="m16 6 6 6-6 6" />
        </svg>
      );
    case "terminal":
      return (
        <svg {...common}>
          <rect x="2" y="4" width="20" height="16" rx="2" />
          <path d="m6 9 3 3-3 3" />
          <path d="M12 15h5" />
        </svg>
      );
    case "brackets":
      return (
        <svg {...common}>
          <path d="M8 3H7a2 2 0 0 0-2 2v4a2 2 0 0 1-2 2 2 2 0 0 1 2 2v4a2 2 0 0 0 2 2h1" />
          <path d="M16 3h1a2 2 0 0 1 2 2v4a2 2 0 0 0 2 2 2 2 0 0 0-2 2v4a2 2 0 0 1-2 2h-1" />
        </svg>
      );
    case "pen":
      return (
        <svg {...common}>
          <path d="M12 20h9" />
          <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
        </svg>
      );
  }
}

export default function CourseThumbnail({ course }: { course: Course }) {
  return (
    <div
      className={`relative flex h-36 items-center justify-center overflow-hidden bg-gradient-to-br ${course.gradient}`}
      aria-hidden="true"
    >
      <div className="absolute -right-6 -top-6 h-28 w-28 rounded-full bg-white/10" />
      <div className="absolute -bottom-8 -left-4 h-24 w-24 rounded-full bg-white/10" />
      <span className="relative text-white drop-shadow-sm">
        <CourseIcon icon={course.icon} className="h-14 w-14" />
      </span>
      <span className="absolute left-3 top-3 rounded-full bg-black/60 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-white">
        {course.category}
      </span>
    </div>
  );
}
