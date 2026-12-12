'use client';

import {
  Bookmark,
  FileCheck2,
  Layers,
  LayoutGrid,
  UserCheck,
} from 'lucide-react';
import type {PracticeCategoryId, PracticeCategoryOption} from '@/types/practice';

interface PracticeCategoryTabsProps {
  categories: PracticeCategoryOption[];
  activeCategory: PracticeCategoryId;
  onSelectCategory: (category: PracticeCategoryId) => void;
}

const CATEGORY_ICONS: Record<PracticeCategoryId, typeof LayoutGrid> = {
  all: LayoutGrid,
  'topic-wise': Layers,
  'full-length': FileCheck2,
  interview: UserCheck,
  'my-tests': Bookmark,
};

export function PracticeCategoryTabs({
  categories,
  activeCategory,
  onSelectCategory,
}: PracticeCategoryTabsProps) {
  return (
    <div
      role="tablist"
      aria-label="Practice test categories"
      className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5 lg:gap-3"
    >
      {categories.map((category) => {
        const Icon = CATEGORY_ICONS[category.id];
        const isActive = activeCategory === category.id;

        return (
          <button
            key={category.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onSelectCategory(category.id)}
            className={[
              'inline-flex min-h-control items-center justify-center gap-2 rounded-card-compact border px-3.5 py-2.5 type-small font-semibold whitespace-nowrap transition-colors duration-200 ease-out cursor-pointer',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus',
              isActive
                ? 'border-brand bg-brand text-brand-foreground shadow-header'
                : 'border-border bg-surface text-ink-secondary hover:border-brand/40 hover:bg-subtle hover:text-ink',
            ].join(' ')}
          >
            <Icon className="h-icon-sm w-icon-sm shrink-0" strokeWidth={1.75} aria-hidden="true" />
            <span className="truncate">{category.label}</span>
          </button>
        );
      })}
    </div>
  );
}
