import Link from 'next/link';
import type {ReactNode} from 'react';
import {Inbox} from 'lucide-react';

interface EmptyStateCardProps {
  icon?: ReactNode;
  title: string;
  description: string;
  actionLabel?: string;
  actionHref?: string;
  onAction?: () => void;
  variant?: 'inline' | 'card';
  className?: string;
}

/**
 * Reusable production empty-state component built strictly with Theme Design System v1.1 tokens.
 * - `inline`: dashed neutral container used inside DashboardCards or sub-sections.
 * - `card`: standalone surface card used for full section empty states.
 */
export function EmptyStateCard({
  icon,
  title,
  description,
  actionLabel,
  actionHref,
  onAction,
  variant = 'inline',
  className = '',
}: EmptyStateCardProps) {
  const containerClasses =
    variant === 'card'
      ? 'flex flex-col items-center justify-center rounded-card border border-border bg-surface p-card-mobile text-center shadow-card sm:p-card-desktop'
      : 'flex flex-col items-center justify-center rounded-card-compact border border-dashed border-border bg-canvas/60 px-5 py-7 text-center';

  return (
    <div className={`${containerClasses} ${className}`.trim()}>
      <span
        aria-hidden="true"
        className="inline-flex h-11 w-11 items-center justify-center rounded-card-compact border border-border bg-surface text-ink-muted"
      >
        {icon ?? <Inbox className="h-icon-md w-icon-md" strokeWidth={1.75} />}
      </span>

      <h3 className="mt-3 type-small font-semibold text-ink">{title}</h3>
      <p className="mt-1 max-w-md type-caption text-ink-secondary">
        {description}
      </p>

      {actionLabel && actionHref && (
        <Link
          href={actionHref}
          className="mt-4 inline-flex min-h-control items-center justify-center rounded-control border border-border bg-surface px-4 type-small font-semibold text-brand hover:border-brand/40 hover:bg-brand-soft transition-colors duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
        >
          {actionLabel}
        </Link>
      )}

      {actionLabel && !actionHref && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="mt-4 inline-flex min-h-control items-center justify-center rounded-control border border-border bg-surface px-4 type-small font-semibold text-brand hover:border-brand/40 hover:bg-brand-soft transition-colors duration-200 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
