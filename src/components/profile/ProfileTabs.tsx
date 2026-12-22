'use client';

import {GraduationCap, Layers, Lock, Pencil, SlidersHorizontal} from 'lucide-react';
import type {ProfileTabId, ProfileTabOption} from '@/types/profile';

interface ProfileTabsProps {
  tabs: ProfileTabOption[];
  activeTab: ProfileTabId;
  onSelectTab: (tabId: ProfileTabId) => void;
}

const TAB_ICONS: Record<ProfileTabId, typeof Layers> = {
  overview: Layers,
  'learning-profile': GraduationCap,
  'edit-profile': Pencil,
  'change-password': Lock,
  preferences: SlidersHorizontal,
};

export function ProfileTabs({
  tabs,
  activeTab,
  onSelectTab,
}: ProfileTabsProps) {
  return (
    <div
      role="tablist"
      aria-label="Profile sections"
      className="flex items-center gap-1 overflow-x-auto border-b border-border"
    >
      {tabs.map((tab) => {
        const Icon = TAB_ICONS[tab.id];
        const isActive = activeTab === tab.id;

        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            id={`profile-tab-${tab.id}`}
            aria-selected={isActive}
            aria-controls={`profile-panel-${tab.id}`}
            onClick={() => onSelectTab(tab.id)}
            className={[
              'inline-flex min-h-control items-center gap-2 border-b-2 px-4 type-small font-semibold whitespace-nowrap shrink-0 transition-colors duration-200 ease-out cursor-pointer',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus',
              isActive
                ? 'border-brand text-brand'
                : 'border-transparent text-ink-secondary hover:border-border hover:text-ink',
            ].join(' ')}
          >
            <Icon className="h-icon-sm w-icon-sm shrink-0" strokeWidth={1.75} aria-hidden="true" />
            <span>{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
}
