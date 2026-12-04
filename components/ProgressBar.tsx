interface ProgressBarProps {
  /** 0–100 */
  value: number;
  /** Accessible label, e.g. "Course progress". */
  label?: string;
  /** Show the numeric % next to the bar. */
  showValue?: boolean;
  className?: string;
}

export default function ProgressBar({
  value,
  label = "Progress",
  showValue = false,
  className = "",
}: ProgressBarProps) {
  const clamped = Math.max(0, Math.min(100, Math.round(value)));
  return (
    <div className={className}>
      <div
        className="h-2 w-full overflow-hidden rounded-full bg-slate-200"
        role="progressbar"
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label}
      >
        <div
          className="h-full rounded-full bg-indigo-600 transition-all duration-300"
          style={{ width: `${clamped}%` }}
        />
      </div>
      {showValue && (
        <span className="mt-1 block text-right text-xs font-semibold text-slate-600">
          {clamped}%
        </span>
      )}
    </div>
  );
}
