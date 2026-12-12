import Link from 'next/link';
import type {ReactNode} from 'react';
import type {ButtonSize, ButtonVariant} from './Button';

interface ButtonLinkProps {
  href: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  className?: string;
  children: ReactNode;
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

export function ButtonLink({
  href,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  leftIcon,
  rightIcon,
  className = '',
  children,
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={[
        'inline-flex items-center justify-center gap-label-gap rounded-control whitespace-nowrap shrink-0 transition-colors duration-200 ease-out',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-canvas',
        variantClasses[variant],
        sizeClasses[size],
        fullWidth ? 'w-full' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {leftIcon}
      <span>{children}</span>
      {rightIcon}
    </Link>
  );
}
