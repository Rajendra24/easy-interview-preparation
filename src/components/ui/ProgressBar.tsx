interface ProgressBarProps {
  value: number;
  label?: string;
  tone?: 'brand' | 'secondary' | 'accent';
  showValue?: boolean;
}

const fillToneClasses = {
  brand: 'bg-brand',
  secondary: 'bg-brand-secondary',
  accent: 'bg-brand-accent',
} as const;

export function ProgressBar({
  value,
  label,
  tone = 'secondary',
  showValue = true,
}: ProgressBarProps) {
  const clamped = Math.max(0, Math.min(100, value));

  return (
    <div className="flex flex-col gap-1.5">
      {(label || showValue) && (
        <div className="flex items-center justify-between gap-2 type-caption">
          {label && <span className="font-medium text-ink">{label}</span>}
          {showValue && (
            <span className="font-mono font-semibold tabular-nums text-ink-secondary">
              {clamped}%
            </span>
          )}
        </div>
      )}
      <div
        role="progressbar"
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label ?? `Progress ${clamped}%`}
        className="h-2 w-full overflow-hidden rounded-pill bg-border/70"
      >
        <div
          className={`h-full rounded-pill transition-all duration-200 ease-out ${fillToneClasses[tone]}`}
          style={{width: `${clamped}%`}}
        />
      </div>
    </div>
  );
}
