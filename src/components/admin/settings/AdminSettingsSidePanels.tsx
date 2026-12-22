'use client';

import {
  Bell,
  Calendar,
  Info,
  Lightbulb,
  Monitor,
  Moon,
  Palette,
  Settings,
  ShieldCheck,
  Sun,
  User,
} from 'lucide-react';
import type {Theme} from '@/components/ThemeProvider';
import {
  ADMIN_QUICK_TIPS_ITEMS,
  formatSettingsLastUpdated,
} from '@/data/adminSettings';
import type {AdminTheme} from '@/types/adminSettings';

interface AdminSettingsSidePanelsProps {
  roleLabel: string;
  maintenanceMode: boolean;
  themePreference: AdminTheme;
  resolvedTheme: Theme;
  mounted: boolean;
  lastUpdatedAt: string;
  compact?: boolean;
}

const TIP_ICONS: Record<string, typeof Settings> = {
  'tip-platform-details': Settings,
  'tip-review-approval': ShieldCheck,
  'tip-notifications': Bell,
  'tip-theme': Palette,
};

function formatThemeOverviewLabel(
  themePreference: AdminTheme,
  resolvedTheme: Theme,
  mounted: boolean,
): string {
  if (!mounted) return 'Light';
  if (themePreference === 'dark') return 'Dark';
  if (themePreference === 'system') {
    return resolvedTheme === 'dark' ? 'System (Dark)' : 'System (Light)';
  }
  return 'Light';
}

export function AdminSettingsSidePanels({
  roleLabel,
  maintenanceMode,
  themePreference,
  resolvedTheme,
  mounted,
  lastUpdatedAt,
  compact = false,
}: AdminSettingsSidePanelsProps) {
  const activePreference: AdminTheme = mounted ? themePreference : 'light';
  const themeLabel = formatThemeOverviewLabel(
    themePreference,
    resolvedTheme,
    mounted,
  );
  const ThemeIcon =
    activePreference === 'dark'
      ? Moon
      : activePreference === 'system'
        ? Monitor
        : Sun;

  return (
    <aside
      aria-label="Settings overview and quick tips"
      className={`flex flex-col ${compact ? 'gap-4' : 'gap-5'}`}
    >
      {/* Settings Overview */}
      <section
        aria-labelledby="settings-overview-heading"
        className={`rounded-card border border-border bg-surface shadow-card ${
          compact ? 'p-4' : 'p-5'
        }`}
      >
        <div className="flex items-center gap-2.5 border-b border-border pb-3">
          <Info className="h-5 w-5 shrink-0 text-brand" strokeWidth={1.9} aria-hidden="true" />
          <h2
            id="settings-overview-heading"
            className="type-h3 font-bold text-ink"
          >
            Settings Overview
          </h2>
        </div>

        <dl className="mt-3 divide-y divide-border">
          <div className="flex items-center justify-between gap-3 py-2.5 first:pt-1">
            <dt className="type-small text-ink-secondary">Platform Status</dt>
            <dd className="flex items-center gap-1.5">
              {maintenanceMode ? (
                <span className="inline-flex items-center gap-1.5 rounded-pill border border-warning/30 bg-warning-bg px-2.5 py-0.5 type-caption font-semibold text-warning-text">
                  <span className="h-1.5 w-1.5 rounded-pill bg-warning" aria-hidden="true" />
                  <span>Maintenance (Demo)</span>
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 rounded-pill border border-success/30 bg-success-bg px-2.5 py-0.5 type-caption font-semibold text-success-text">
                  <span className="h-1.5 w-1.5 rounded-pill bg-success" aria-hidden="true" />
                  <span>Active</span>
                </span>
              )}
            </dd>
          </div>

          <div className="flex items-center justify-between gap-3 py-2.5">
            <dt className="type-small text-ink-secondary">Admin Role</dt>
            <dd className="flex items-center gap-1.5 type-small font-semibold text-ink">
              <User className="h-4 w-4 shrink-0 text-brand" strokeWidth={1.85} aria-hidden="true" />
              <span>{roleLabel}</span>
            </dd>
          </div>

          <div className="flex items-center justify-between gap-3 py-2.5">
            <dt className="type-small text-ink-secondary">Current Theme</dt>
            <dd className="flex items-center gap-1.5 type-small font-semibold text-ink">
              <ThemeIcon className="h-4 w-4 shrink-0 text-brand" strokeWidth={1.85} aria-hidden="true" />
              <span>{themeLabel}</span>
            </dd>
          </div>

          <div className="flex items-center justify-between gap-3 py-2.5 last:pb-0">
            <dt className="type-small text-ink-secondary">Last Updated</dt>
            <dd className="flex items-center gap-1.5 text-right type-caption font-semibold text-ink">
              <Calendar className="h-4 w-4 shrink-0 text-brand" strokeWidth={1.85} aria-hidden="true" />
              <span>{formatSettingsLastUpdated(lastUpdatedAt)}</span>
            </dd>
          </div>
        </dl>

        <p className="mt-3 border-t border-border pt-2.5 type-caption text-ink-muted">
          UI-first mock state — preferences persist in browser storage only.
        </p>
      </section>

      {/* Quick Tips */}
      <section
        aria-labelledby="settings-quick-tips-heading"
        className={`rounded-card border border-border bg-surface shadow-card ${
          compact ? 'p-4' : 'p-5'
        }`}
      >
        <div className="flex items-center gap-2.5 border-b border-border pb-3">
          <Lightbulb className="h-5 w-5 shrink-0 text-brand" strokeWidth={1.9} aria-hidden="true" />
          <h2
            id="settings-quick-tips-heading"
            className="type-h3 font-bold text-ink"
          >
            Quick Tips
          </h2>
        </div>

        <ul className={`mt-3.5 flex flex-col ${compact ? 'gap-2.5' : 'gap-3'}`}>
          {ADMIN_QUICK_TIPS_ITEMS.map((tip) => {
            const Icon = TIP_ICONS[tip.id] ?? Settings;
            return (
              <li
                key={tip.id}
                className="flex items-start gap-3 rounded-card-compact border border-border/80 bg-canvas/55 p-3"
              >
                <span
                  aria-hidden="true"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-control border border-brand/20 bg-brand-soft text-brand"
                >
                  <Icon className="h-4 w-4" strokeWidth={1.9} />
                </span>
                <div className="min-w-0">
                  <p className="type-small font-semibold text-ink">
                    {tip.title}
                  </p>
                  <p className="mt-0.5 type-caption leading-relaxed text-ink-secondary">
                    {tip.description}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </section>
    </aside>
  );
}
