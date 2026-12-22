'use client';

import type {KeyboardEvent} from 'react';
import {
  Bell,
  Layers,
  Palette,
  Settings,
  Shield,
  User,
} from 'lucide-react';
import {ADMIN_SETTINGS_NAV_ITEMS} from '@/data/adminSettings';
import type {AdminSettingsSectionId} from '@/types/adminSettings';

interface AdminSettingsNavigationProps {
  activeSection: AdminSettingsSectionId;
  onSelectSection: (sectionId: AdminSettingsSectionId) => void;
  compact?: boolean;
}

const SECTION_ICONS: Record<
  AdminSettingsSectionId,
  typeof Settings
> = {
  general: Settings,
  profile: User,
  security: Shield,
  notifications: Bell,
  'content-review': Layers,
  appearance: Palette,
};

export function AdminSettingsNavigation({
  activeSection,
  onSelectSection,
  compact = false,
}: AdminSettingsNavigationProps) {
  function handleKeyDown(
    event: KeyboardEvent<HTMLButtonElement>,
    currentIndex: number,
  ) {
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      event.preventDefault();
      const next =
        ADMIN_SETTINGS_NAV_ITEMS[
          (currentIndex + 1) % ADMIN_SETTINGS_NAV_ITEMS.length
        ];
      if (next) onSelectSection(next.id);
      return;
    }

    if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      event.preventDefault();
      const prev =
        ADMIN_SETTINGS_NAV_ITEMS[
          (currentIndex - 1 + ADMIN_SETTINGS_NAV_ITEMS.length) %
            ADMIN_SETTINGS_NAV_ITEMS.length
        ];
      if (prev) onSelectSection(prev.id);
    }
  }

  return (
    <nav
      aria-label="Admin settings sections"
      className={`rounded-card border border-border bg-surface shadow-card ${
        compact ? 'p-2' : 'p-2.5 sm:p-3'
      }`}
    >
      <div
        role="tablist"
        aria-orientation="vertical"
        className="flex gap-1.5 overflow-x-auto pb-1 lg:flex-col lg:overflow-x-visible lg:pb-0"
      >
        {ADMIN_SETTINGS_NAV_ITEMS.map((item, index) => {
          const Icon = SECTION_ICONS[item.id];
          const isActive = activeSection === item.id;

          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              tabIndex={isActive ? 0 : -1}
              onClick={() => onSelectSection(item.id)}
              onKeyDown={(event) => handleKeyDown(event, index)}
              className={[
                'flex shrink-0 items-center gap-2.5 rounded-control text-left type-small transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer lg:w-full',
                compact ? 'px-3 py-2' : 'px-3.5 py-2.5',
                isActive
                  ? 'bg-brand-soft font-semibold text-brand'
                  : 'font-medium text-ink-secondary hover:bg-subtle hover:text-ink',
              ].join(' ')}
            >
              <Icon
                className={`h-4 w-4 shrink-0 ${
                  isActive ? 'text-brand' : 'text-ink-muted'
                }`}
                strokeWidth={1.85}
                aria-hidden="true"
              />
              <span className="whitespace-nowrap">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
