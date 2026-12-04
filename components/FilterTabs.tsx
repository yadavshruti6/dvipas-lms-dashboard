import type { CourseCategory } from "@/lib/data";
import { CATEGORIES } from "@/lib/data";
import {
  STATUS_FILTERS,
  STATUS_FILTER_LABELS,
  type StatusFilter,
} from "@/lib/progress";

interface FilterTabsProps {
  status: StatusFilter;
  onStatusChange: (status: StatusFilter) => void;
  category: CourseCategory | "all";
  onCategoryChange: (category: CourseCategory | "all") => void;
}

const PILL_BASE =
  "rounded-full border px-3.5 py-1.5 text-sm font-medium transition focus-visible:outline-2 focus-visible:outline-indigo-600";
const PILL_ACTIVE = "border-indigo-600 bg-indigo-600 text-white";
const PILL_INACTIVE =
  "border-slate-300 bg-white text-slate-700 hover:border-indigo-400 hover:text-indigo-700";

export default function FilterTabs({
  status,
  onStatusChange,
  category,
  onCategoryChange,
}: FilterTabsProps) {
  return (
    <div className="flex flex-col gap-3">
      <div
        className="flex flex-wrap gap-2"
        role="group"
        aria-label="Filter by completion status"
      >
        {STATUS_FILTERS.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => onStatusChange(s)}
            aria-pressed={status === s}
            className={`${PILL_BASE} ${status === s ? PILL_ACTIVE : PILL_INACTIVE}`}
          >
            {STATUS_FILTER_LABELS[s]}
          </button>
        ))}
      </div>
      <div
        className="flex flex-wrap gap-2"
        role="group"
        aria-label="Filter by category"
      >
        <button
          type="button"
          onClick={() => onCategoryChange("all")}
          aria-pressed={category === "all"}
          className={`${PILL_BASE} ${category === "all" ? PILL_ACTIVE : PILL_INACTIVE}`}
        >
          All Categories
        </button>
        {CATEGORIES.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => onCategoryChange(c)}
            aria-pressed={category === c}
            className={`${PILL_BASE} ${category === c ? PILL_ACTIVE : PILL_INACTIVE}`}
          >
            {c}
          </button>
        ))}
      </div>
    </div>
  );
}
