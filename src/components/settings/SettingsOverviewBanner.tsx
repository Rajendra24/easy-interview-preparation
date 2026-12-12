import {BookOpen, Laptop, Settings, SlidersHorizontal} from 'lucide-react';

export function SettingsOverviewBanner() {
  return (
    <section
      aria-label="Settings overview"
      className="dashboard-welcome-surface relative overflow-hidden rounded-card border border-border p-5 shadow-card sm:p-6"
    >
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-6">
        {/* Left Visual Motif (Theme-Token Composition) */}
        <div
          aria-hidden="true"
          className="relative flex h-24 w-40 shrink-0 items-center justify-center rounded-control border border-border/70 bg-surface/80 shadow-header"
        >
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-control bg-brand text-brand-foreground shadow-header">
              <Laptop className="h-6 w-6" strokeWidth={1.75} />
            </span>
            <div className="flex flex-col gap-1.5">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-control bg-accent-soft text-brand-accent-text">
                <Settings className="h-4 w-4" strokeWidth={1.9} />
              </span>
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-control bg-secondary-soft text-brand-secondary-text">
                <BookOpen className="h-4 w-4" strokeWidth={1.9} />
              </span>
            </div>
          </div>
          <span className="absolute -right-2 -top-2 inline-flex h-7 w-7 items-center justify-center rounded-pill border border-border bg-surface text-brand shadow-header">
            <SlidersHorizontal className="h-3.5 w-3.5" strokeWidth={2} />
          </span>
        </div>

        {/* Right Copy */}
        <div className="min-w-0 flex-1">
          <h2 className="type-h3 text-ink">Manage Your Preferences</h2>
          <p className="mt-1.5 max-w-2xl type-small text-ink-secondary">
            Customize the app, set your learning options, notifications,
            privacy, and account settings.
          </p>
        </div>
      </div>
    </section>
  );
}
