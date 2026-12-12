import type {ReactNode} from 'react';

export type SettingsRowIconTone =
  | 'brand'
  | 'info'
  | 'secondary'
  | 'warning'
  | 'accent'
  | 'success';

interface SettingsPreferenceRowProps {
  icon: ReactNode;
  iconTone?: SettingsRowIconTone;
  title: string;
  description: string;
  htmlFor?: string;
  badge?: string;
  control: ReactNode;
}

const TONE_CLASSES: Record<SettingsRowIconTone, string> = {
  brand: 'bg-brand-soft text-brand',
  info: 'bg-info-bg text-info-text',
  secondary: 'bg-secondary-soft text-brand-secondary-text',
  warning: 'bg-warning-soft text-warning-text',
  accent: 'bg-accent-soft text-brand-accent-text',
  success: 'bg-success-soft text-success-text',
};

/**
 * Reusable row layout for settings preferences (icon + title/description + interactive control).
 */
export function SettingsPreferenceRow({
  icon,
  iconTone = 'brand',
  title,
  description,
  htmlFor,
  badge,
  control,
}: SettingsPreferenceRowProps) {
  const titleBlock = (
    <div className="min-w-0">
      <div className="flex flex-wrap items-center gap-2">
        <span className="type-small font-semibold text-ink">{title}</span>
        {badge && (
          <span className="rounded-pill border border-border bg-subtle px-2 py-0.5 type-caption font-medium text-ink-muted">
            {badge}
          </span>
        )}
      </div>
      <p className="mt-0.5 type-caption text-ink-secondary">{description}</p>
    </div>
  );

  return (
    <div className="flex flex-col gap-3 rounded-control border border-border/70 bg-canvas/50 p-3.5 transition-colors duration-200 ease-out hover:border-border sm:flex-row sm:items-center sm:justify-between sm:gap-4">
      <div className="flex min-w-0 items-start gap-3 sm:items-center">
        <span
          aria-hidden="true"
          className={[
            'inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-control',
            TONE_CLASSES[iconTone],
          ].join(' ')}
        >
          {icon}
        </span>

        {htmlFor ? (
          <label htmlFor={htmlFor} className="min-w-0 cursor-pointer">
            {titleBlock}
          </label>
        ) : (
          titleBlock
        )}
      </div>

      <div className="flex shrink-0 items-center sm:justify-end">{control}</div>
    </div>
  );
}
