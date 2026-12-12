import type {ReactNode} from 'react';

interface DashboardCardProps {
  id?: string;
  title?: string;
  icon?: ReactNode;
  headerAction?: ReactNode;
  className?: string;
  children: ReactNode;
}

export function DashboardCard({
  id,
  title,
  icon,
  headerAction,
  className = '',
  children,
}: DashboardCardProps) {
  return (
    <section
      id={id}
      className={[
        'flex flex-col rounded-card border border-border bg-surface p-card-mobile shadow-card transition-colors duration-200 ease-out sm:p-card-tablet lg:p-card-desktop',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {title && (
        <header className="mb-4 flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            {icon && (
              <span className="inline-flex shrink-0 text-brand" aria-hidden="true">
                {icon}
              </span>
            )}
            <h2 className="type-h4 truncate text-ink">{title}</h2>
          </div>
          {headerAction && <div className="shrink-0">{headerAction}</div>}
        </header>
      )}
      {children}
    </section>
  );
}
