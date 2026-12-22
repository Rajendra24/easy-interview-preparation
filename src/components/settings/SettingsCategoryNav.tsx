'use client';

import type {ReactNode} from 'react';
import {
  Bell,
  BookOpen,
  ChevronRight,
  Info,
  Settings,
  Shield,
  User,
} from 'lucide-react';
import type {SettingsCategoryId, SettingsCategoryItem} from '@/types/settings';

interface SettingsCategoryNavProps {
  categories: SettingsCategoryItem[];
  activeCategory: SettingsCategoryId;
  dirtyCategories: Partial<Record<SettingsCategoryId, boolean>>;
  onSelectCategory: (categoryId: SettingsCategoryId) => void;
}

const CATEGORY_ICONS: Record<SettingsCategoryId, ReactNode> = {
  general: <Settings className="h-icon-md w-icon-md" strokeWidth={1.75} />,
  notifications: <Bell className="h-icon-md w-icon-md" strokeWidth={1.75} />,
  learning: <BookOpen className="h-icon-md w-icon-md" strokeWidth={1.75} />,
  privacy: <Shield className="h-icon-md w-icon-md" strokeWidth={1.75} />,
  account: <User className="h-icon-md w-icon-md" strokeWidth={1.75} />,
  about: <Info className="h-icon-md w-icon-md" strokeWidth={1.75} />,
};

export function SettingsCategoryNav({
  categories,
  activeCategory,
  dirtyCategories,
  onSelectCategory,
}: SettingsCategoryNavProps) {
  return (
    <nav
      aria-label="Settings categories"
      className="rounded-card border border-border bg-surface p-3 shadow-card"
    >
      <div
        role="tablist"
        aria-orientation="vertical"
        className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1"
      >
        {categories.map((category) => {
          const isActive = category.id === activeCategory;
          const hasUnsaved = Boolean(dirtyCategories[category.id]);

          return (
            <button
              key={category.id}
              id={`settings-tab-${category.id}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`settings-panel-${category.id}`}
              onClick={() => onSelectCategory(category.id)}
              className={[
                'group flex w-full items-center justify-between gap-3 rounded-control border p-3 text-left transition-colors duration-200 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus',
                isActive
                  ? 'border-brand/30 bg-brand-soft text-brand'
                  : 'border-border/70 bg-canvas/50 text-ink hover:border-brand/30 hover:bg-subtle/70',
              ].join(' ')}
            >
              <div className="flex min-w-0 items-center gap-3">
                <span
                  aria-hidden="true"
                  className={[
                    'inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-control transition-colors duration-200 ease-out',
                    isActive
                      ? 'bg-surface text-brand shadow-header'
                      : 'bg-surface text-ink-secondary group-hover:text-brand',
                  ].join(' ')}
                >
                  {CATEGORY_ICONS[category.id]}
                </span>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span
                      className={[
                        'type-small font-semibold truncate',
                        isActive ? 'text-brand' : 'text-ink',
                      ].join(' ')}
                    >
                      {category.title}
                    </span>
                    {category.badge && (
                      <span className="shrink-0 rounded-pill bg-success-bg px-2 py-0.5 type-caption font-semibold text-success-text">
                        {category.badge}
                      </span>
                    )}
                    {hasUnsaved && (
                      <span
                        title="Unsaved changes"
                        className="inline-block h-2 w-2 shrink-0 rounded-pill bg-brand-accent"
                        aria-label="Unsaved changes"
                      />
                    )}
                  </div>
                  <p className="mt-0.5 truncate type-caption text-ink-secondary">
                    {category.description}
                  </p>
                </div>
              </div>

              <ChevronRight
                className={[
                  'h-4 w-4 shrink-0 transition-transform duration-200 ease-out',
                  isActive
                    ? 'text-brand translate-x-0.5'
                    : 'text-ink-muted group-hover:text-brand group-hover:translate-x-0.5',
                ].join(' ')}
                strokeWidth={1.85}
                aria-hidden="true"
              />
            </button>
          );
        })}
      </div>
    </nav>
  );
}
