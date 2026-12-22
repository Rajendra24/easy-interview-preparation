'use client';

import {
  FileCheck2,
  Layers,
  LayoutGrid,
  ListChecks,
  SlidersHorizontal,
} from 'lucide-react';
import type {PracticeCategoryId, PracticeCategoryOption} from '@/types/practice';

interface PracticeCategoryTabsProps {
  categories: PracticeCategoryOption[];
  activeCategory: PracticeCategoryId;
  onSelectCategory: (category: PracticeCategoryId) => void;
  onOpenCustomTest: () => void;
  disabled?: boolean;
}

const CATEGORY_ICONS: Partial<Record<PracticeCategoryId, typeof LayoutGrid>> = {
  all: LayoutGrid,
  'topic-wise': ListChecks,
  'section-wise': Layers,
  'full-length': FileCheck2,
};

export function PracticeCategoryTabs({
  categories,
  activeCategory,
  onSelectCategory,
  onOpenCustomTest,
  disabled = false,
}: PracticeCategoryTabsProps) {
  return (
    <div className="flex items-center justify-between gap-2 border-b border-border overflow-x-auto">
      <div
        role="tablist"
        aria-label="Practice test categories"
        className="flex flex-nowrap items-center gap-1 sm:flex-wrap sm:gap-2"
      >
        {categories.map((category) => {
          const Icon = CATEGORY_ICONS[category.id] ?? LayoutGrid;
          const isActive = activeCategory === category.id;

          return (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onSelectCategory(category.id)}
              className={[
                'relative inline-flex min-h-control items-center gap-2 border-b-2 px-3.5 py-2.5 type-small font-semibold whitespace-nowrap shrink-0 transition-colors duration-200 ease-out cursor-pointer',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus',
                isActive
                  ? 'border-brand text-brand'
                  : 'border-transparent text-ink-secondary hover:text-ink',
              ].join(' ')}
            >
              <Icon
                className="h-icon-sm w-icon-sm shrink-0"
                strokeWidth={1.85}
                aria-hidden="true"
              />
              <span>{category.label}</span>
            </button>
          );
        })}

        <button
          type="button"
          disabled={disabled}
          onClick={onOpenCustomTest}
          className="relative inline-flex min-h-control items-center gap-2 border-b-2 border-transparent px-3.5 py-2.5 type-small font-semibold text-ink-secondary whitespace-nowrap shrink-0 transition-colors duration-200 ease-out hover:text-brand disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
        >
          <SlidersHorizontal
            className="h-icon-sm w-icon-sm shrink-0 text-brand"
            strokeWidth={1.85}
            aria-hidden="true"
          />
          <span>Custom Test</span>
        </button>
      </div>
    </div>
  );
}
