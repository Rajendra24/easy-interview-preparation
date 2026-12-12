'use client';

export interface ToggleSwitchProps {
  id?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  ariaLabel: string;
  disabled?: boolean;
}

/**
 * Reusable accessible toggle switch following UI/UX Design System v1.1 tokens.
 */
export function ToggleSwitch({
  id,
  checked,
  onChange,
  ariaLabel,
  disabled = false,
}: ToggleSwitchProps) {
  return (
    <button
      id={id}
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={ariaLabel}
      disabled={disabled}
      onClick={() => {
        if (!disabled) {
          onChange(!checked);
        }
      }}
      className={[
        'relative inline-flex h-7 w-12 shrink-0 items-center rounded-pill border transition-colors duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus',
        disabled
          ? 'cursor-not-allowed border-border/70 bg-subtle opacity-60'
          : checked
            ? 'cursor-pointer border-brand bg-brand'
            : 'cursor-pointer border-border bg-canvas hover:border-brand/50',
      ].join(' ')}
    >
      <span
        aria-hidden="true"
        className={[
          'inline-block h-5 w-5 rounded-pill bg-surface shadow-header transition-transform duration-200 ease-out',
          checked ? 'translate-x-6' : 'translate-x-0.5',
        ].join(' ')}
      />
    </button>
  );
}
