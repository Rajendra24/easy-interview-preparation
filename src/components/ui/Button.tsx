'use client';

import type {ButtonHTMLAttributes, ReactNode} from 'react';
import {Loader2} from 'lucide-react';

export type ButtonVariant = 'primary' | 'accent' | 'secondary' | 'ghost';
export type ButtonSize = 'md' | 'lg';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  isLoading?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-brand text-brand-foreground hover:bg-brand-hover border border-transparent shadow-header',
  accent:
    'bg-brand-accent text-brand-accent-foreground hover:bg-brand-accent-hover border border-transparent shadow-header',
  secondary:
    'bg-surface text-ink border border-border hover:bg-subtle hover:border-brand/50',
  ghost:
    'bg-transparent text-brand hover:bg-subtle border border-transparent',
};

const sizeClasses: Record<ButtonSize, string> = {
  md: 'min-h-control px-btn-x type-small font-semibold',
  lg: 'min-h-cta px-6 type-body font-semibold',
};

export function Button({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  isLoading = false,
  leftIcon,
  rightIcon,
  className = '',
  disabled,
  children,
  type = 'button',
  ...props
}: ButtonProps) {
  const isDisabled = disabled || isLoading;

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={isLoading || undefined}
      className={[
        'inline-flex items-center justify-center gap-label-gap rounded-control whitespace-nowrap shrink-0 transition-colors duration-200 ease-out cursor-pointer',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-surface',
        'disabled:opacity-60 disabled:cursor-not-allowed',
        variantClasses[variant],
        sizeClasses[size],
        fullWidth ? 'w-full' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...props}
    >
      {isLoading ? (
        <Loader2 className="h-icon-sm w-icon-sm animate-spin" strokeWidth={2} aria-hidden="true" />
      ) : (
        leftIcon
      )}
      <span>{children}</span>
      {!isLoading && rightIcon}
    </button>
  );
}
