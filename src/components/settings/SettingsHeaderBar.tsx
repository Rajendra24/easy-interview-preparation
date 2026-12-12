import Link from 'next/link';
import {ChevronRight, Home, Settings} from 'lucide-react';

export function SettingsHeaderBar() {
  return (
    <div className="flex flex-col gap-3">
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 type-caption">
        <Link
          href="/dashboard"
          aria-label="Dashboard home"
          className="inline-flex items-center text-ink-muted hover:text-brand transition-colors duration-200 ease-out rounded-control focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
        >
          <Home className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
        </Link>
        <ChevronRight
          className="h-3.5 w-3.5 text-ink-muted"
          strokeWidth={1.75}
          aria-hidden="true"
        />
        <Link
          href="/dashboard"
          className="font-medium text-brand hover:underline rounded-control focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
        >
          Dashboard
        </Link>
        <span className="text-ink-muted" aria-hidden="true">
          /
        </span>
        <span className="font-semibold text-ink" aria-current="page">
          Settings
        </span>
      </nav>

      <div className="flex items-start gap-3">
        <span
          aria-hidden="true"
          className="mt-0.5 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-control bg-brand-soft text-brand"
        >
          <Settings className="h-6 w-6" strokeWidth={1.85} />
        </span>
        <div className="min-w-0">
          <h1 className="type-h2 text-ink">Settings</h1>
          <p className="mt-1 type-small text-ink-secondary">
            Personalize your learning experience and manage your account.
          </p>
        </div>
      </div>
    </div>
  );
}
