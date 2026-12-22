interface CircularProgressProps {
  value: number;
  displayValue?: string;
  subtitle?: string;
  tone?: 'secondary' | 'success' | 'warning' | 'brand';
}

const strokeVarByTone = {
  secondary: 'var(--progress-fill)',
  success: 'var(--status-success)',
  warning: 'var(--status-warning)',
  brand: 'var(--action-primary)',
} as const;

export function CircularProgress({
  value,
  displayValue,
  subtitle = 'Overall Progress',
  tone = 'secondary',
}: CircularProgressProps) {
  const clamped = Math.max(0, Math.min(100, value));
  const radius = 50;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (clamped / 100) * circumference;
  const centerText = displayValue ?? `${clamped}%`;

  return (
    <div
      role="progressbar"
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={`${centerText} ${subtitle}`}
      className="relative inline-flex h-40 w-40 shrink-0 items-center justify-center"
    >
      <svg className="h-full w-full -rotate-90" viewBox="0 0 120 120" aria-hidden="true">
        <circle
          cx="60"
          cy="60"
          r={radius}
          fill="none"
          stroke="var(--border-default)"
          strokeWidth="8.5"
        />
        <circle
          cx="60"
          cy="60"
          r={radius}
          fill="none"
          stroke={strokeVarByTone[tone]}
          strokeWidth="8.5"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          className="transition-all duration-200 ease-out"
        />
      </svg>

      <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
        <span className="font-mono type-h2 font-bold leading-none tabular-nums text-ink">
          {centerText}
        </span>
        <span className="mt-1.5 max-w-20 text-balance type-caption leading-tight text-ink-muted">
          {subtitle}
        </span>
      </div>
    </div>
  );
}
