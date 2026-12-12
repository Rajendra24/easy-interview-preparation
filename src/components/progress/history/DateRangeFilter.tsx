'use client';

import {HISTORY_DATE_RANGES} from '@/data/progressHistory';
import type {HistoryDateRangeId} from '@/types/progress';

interface DateRangeFilterProps {
  id: string;
  label: string;
  value: HistoryDateRangeId;
  onChange: (range: HistoryDateRangeId) => void;
}

export function DateRangeFilter({
  id,
  label,
  value,
  onChange,
}: DateRangeFilterProps) {
  return (
    <div className="inline-flex items-center">
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value as HistoryDateRangeId)}
        className="min-h-control rounded-control border border-border bg-surface px-3 type-caption font-semibold text-ink hover:border-brand/50 transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
      >
        {HISTORY_DATE_RANGES.map((range) => (
          <option key={range.id} value={range.id}>
            {range.label}
          </option>
        ))}
      </select>
    </div>
  );
}
