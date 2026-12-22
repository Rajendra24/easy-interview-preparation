'use client';

import {useId, useState, type InputHTMLAttributes, type ReactNode} from 'react';
import {AlertCircle, Eye, EyeOff} from 'lucide-react';

interface FormFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  labelIcon?: ReactNode;
  leftIcon?: ReactNode;
  hint?: string;
  error?: string;
  showRequiredMark?: boolean;
}

export function FormField({
  label,
  labelIcon,
  leftIcon,
  hint,
  error,
  showRequiredMark = false,
  type = 'text',
  id,
  className = '',
  ...props
}: FormFieldProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const messageId = `${inputId}-message`;
  const [showPassword, setShowPassword] = useState(false);

  const isPassword = type === 'password';
  const resolvedType = isPassword ? (showPassword ? 'text' : 'password') : type;
  const hasMessage = Boolean(error || hint);

  return (
    <div className="flex flex-col">
      <label
        htmlFor={inputId}
        className="mb-label-gap inline-flex items-center gap-label-gap type-small font-semibold text-ink"
      >
        {labelIcon && (
          <span className="inline-flex shrink-0 text-ink-secondary" aria-hidden="true">
            {labelIcon}
          </span>
        )}
        <span>{label}</span>
        {showRequiredMark && (
          <span className="text-error" aria-hidden="true">
            *
          </span>
        )}
      </label>

      <div className="relative flex items-center">
        {leftIcon && (
          <span
            className="pointer-events-none absolute left-3.5 inline-flex shrink-0 text-ink-secondary"
            aria-hidden="true"
          >
            {leftIcon}
          </span>
        )}

        <input
          id={inputId}
          type={resolvedType}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={hasMessage ? messageId : undefined}
          className={[
            'w-full min-h-control rounded-control border bg-surface px-4 type-small text-ink placeholder:text-ink-muted transition-colors duration-200 ease-out',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:border-brand',
            'disabled:opacity-60 disabled:cursor-not-allowed',
            leftIcon ? 'pl-11' : '',
            isPassword ? 'pr-12' : '',
            error ? 'border-error focus-visible:ring-error' : 'border-border hover:border-brand/50',
            className,
          ]
            .filter(Boolean)
            .join(' ')}
          {...props}
        />

        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            className="absolute right-0 inline-flex h-control w-control items-center justify-center rounded-control text-ink-muted hover:text-ink transition-colors duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
          >
            {showPassword ? (
              <EyeOff className="h-icon-sm w-icon-sm" strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Eye className="h-icon-sm w-icon-sm" strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>
        )}
      </div>

      {error ? (
        <p
          id={messageId}
          role="alert"
          className="mt-hint-gap inline-flex items-center gap-1.5 type-caption text-error-text"
        >
          <AlertCircle className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p id={messageId} className="mt-hint-gap type-caption text-ink-muted">
          {hint}
        </p>
      ) : null}
    </div>
  );
}
