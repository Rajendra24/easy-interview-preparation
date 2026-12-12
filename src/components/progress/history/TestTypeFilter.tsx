'use client';

import type {TestHistoryFilterType} from '@/types/progress';

interface TestTypeFilterProps {
  value: TestHistoryFilterType;
  onChange: (next: TestHistoryFilterType) => void;
}

const FILTER_OPTIONS: {id: TestHistoryFilterType; label: string}[] = [
  {id: 'all', label: 'All Tests'},
  {id: 'mock', label: 'Mock Test'},
  {id: 'topic', label: 'Topic Test'},
  {id: 'interview', label: 'Interview'},
];

export function TestTypeFilter({value, onChange}: TestTypeFilterProps) {
  return (
    <div
      role="group"
      aria-label="Filter by test type"
      className="flex flex-wrap items-center gap-1.5"
    >
      {FILTER_OPTIONS.map((option) => {
        const isActive = value === option.id;
        return (
          <button
            key={option.id}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(option.id)}
            className={[
              'inline-flex min-h-9 items-center rounded-control border px-3 type-caption font-semibold whitespace-nowrap transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus',
              isActive
                ? 'border-brand bg-brand-soft text-brand'
                : 'border-border bg-surface text-ink-secondary hover:border-brand/40 hover:bg-subtle hover:text-ink',
            ].join(' ')}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
