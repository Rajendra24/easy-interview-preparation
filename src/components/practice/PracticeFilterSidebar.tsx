'use client';

import {Check, Filter, RotateCcw} from 'lucide-react';
import {Button} from '@/components/ui/Button';
import {SelectDropdown, type SelectDropdownOption} from '@/components/ui/SelectDropdown';
import type {
  PracticeDifficulty,
  PracticeTestStatus,
  PracticeTestTypeFilter,
} from '@/types/practice';

interface PracticeFilterSidebarProps {
  selectedDifficulties: PracticeDifficulty[];
  difficultyCounts: Record<PracticeDifficulty, number>;
  selectedTestTypes: PracticeTestTypeFilter[];
  selectedStatus: 'all' | PracticeTestStatus;
  selectedTopic: string;
  availableTopics: string[];
  hasActiveFilters: boolean;
  onToggleDifficulty: (difficulty: PracticeDifficulty) => void;
  onToggleTestType: (testType: PracticeTestTypeFilter) => void;
  onSelectStatus: (status: 'all' | PracticeTestStatus) => void;
  onSelectTopic: (topic: string) => void;
  onResetFilters: () => void;
}

const DIFFICULTY_ITEMS: Array<{id: PracticeDifficulty; label: string}> = [
  {id: 'beginner', label: 'Beginner'},
  {id: 'intermediate', label: 'Intermediate'},
  {id: 'advanced', label: 'Advanced'},
];

const TEST_TYPE_ITEMS: Array<{id: PracticeTestTypeFilter; label: string}> = [
  {id: 'mcq', label: 'MCQ'},
  {id: 'multiple-select', label: 'Multiple Select'},
  {id: 'true-false', label: 'True / False'},
  {id: 'coding-output', label: 'Coding (Output Based)'},
  {id: 'mixed', label: 'Mixed'},
];

const STATUS_OPTIONS: SelectDropdownOption<'all' | PracticeTestStatus>[] = [
  {value: 'all', label: 'All Tests'},
  {value: 'not-started', label: 'Not Started'},
  {value: 'in-progress', label: 'In Progress'},
  {value: 'completed', label: 'Completed'},
];

export function PracticeFilterSidebar({
  selectedDifficulties,
  difficultyCounts,
  selectedTestTypes,
  selectedStatus,
  selectedTopic,
  availableTopics,
  hasActiveFilters,
  onToggleDifficulty,
  onToggleTestType,
  onSelectStatus,
  onSelectTopic,
  onResetFilters,
}: PracticeFilterSidebarProps) {
  const topicOptions: SelectDropdownOption<string>[] = [
    {value: 'all', label: 'All Topics'},
    ...availableTopics.map((topic) => ({
      value: topic,
      label: topic,
    })),
  ];

  return (
    <aside
      aria-label="Filter practice tests"
      className="rounded-card border border-border bg-surface p-card-mobile shadow-card sm:p-card-tablet"
    >
      <div className="flex items-center gap-2 border-b border-border pb-3.5">
        <Filter
          className="h-icon-sm w-icon-sm shrink-0 text-brand"
          strokeWidth={1.85}
          aria-hidden="true"
        />
        <h2 className="type-h4 font-semibold text-ink">Filter Tests</h2>
      </div>

      <div className="mt-4 flex flex-col gap-5">
        {/* Difficulty Level */}
        <fieldset className="flex flex-col gap-2.5">
          <legend className="type-small font-semibold text-ink">
            Difficulty Level
          </legend>
          <div className="mt-1 flex flex-col gap-2">
            {DIFFICULTY_ITEMS.map((item) => {
              const checked = selectedDifficulties.includes(item.id);
              const count = difficultyCounts[item.id] ?? 0;

              return (
                <label
                  key={item.id}
                  className="flex cursor-pointer items-center justify-between gap-2 rounded-control px-1 py-1 type-small text-ink hover:bg-subtle/60 transition-colors"
                >
                  <span className="flex items-center gap-2.5">
                    <button
                      type="button"
                      role="checkbox"
                      aria-checked={checked}
                      aria-label={`Filter difficulty ${item.label}`}
                      onClick={() => onToggleDifficulty(item.id)}
                      className={[
                        'inline-flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus',
                        checked
                          ? 'border-brand bg-brand text-brand-foreground'
                          : 'border-border bg-canvas',
                      ].join(' ')}
                    >
                      {checked && (
                        <Check className="h-3 w-3" strokeWidth={2.5} aria-hidden="true" />
                      )}
                    </button>
                    <span
                      onClick={() => onToggleDifficulty(item.id)}
                      className={
                        checked ? 'font-medium text-ink' : 'text-ink-secondary'
                      }
                    >
                      {item.label}
                    </span>
                  </span>
                  <span className="font-mono type-caption text-ink-muted tabular-nums">
                    ({count})
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>

        {/* Test Type */}
        <fieldset className="border-t border-border pt-4 flex flex-col gap-2.5">
          <legend className="type-small font-semibold text-ink">
            Test Type
          </legend>
          <div className="mt-1 flex flex-col gap-2">
            {TEST_TYPE_ITEMS.map((item) => {
              const checked = selectedTestTypes.includes(item.id);

              return (
                <label
                  key={item.id}
                  className="flex cursor-pointer items-center gap-2.5 rounded-control px-1 py-1 type-small text-ink hover:bg-subtle/60 transition-colors"
                >
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={checked}
                    aria-label={`Filter test type ${item.label}`}
                    onClick={() => onToggleTestType(item.id)}
                    className={[
                      'inline-flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus',
                      checked
                        ? 'border-brand bg-brand text-brand-foreground'
                        : 'border-border bg-canvas',
                    ].join(' ')}
                  >
                    {checked && (
                      <Check className="h-3 w-3" strokeWidth={2.5} aria-hidden="true" />
                    )}
                  </button>
                  <span
                    onClick={() => onToggleTestType(item.id)}
                    className={
                      checked ? 'font-medium text-ink' : 'text-ink-secondary'
                    }
                  >
                    {item.label}
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>

        {/* Test Status */}
        <div className="border-t border-border pt-4 flex flex-col gap-2">
          <label
            id="practice-status-filter-label"
            className="type-small font-semibold text-ink"
          >
            Test Status
          </label>
          <SelectDropdown
            id="practice-status-filter"
            ariaLabelledBy="practice-status-filter-label"
            value={selectedStatus}
            options={STATUS_OPTIONS}
            align="left"
            className="w-full"
            onChange={(val) => onSelectStatus(val)}
          />
        </div>

        {/* Topic */}
        {availableTopics.length > 0 && (
          <div className="border-t border-border pt-4 flex flex-col gap-2">
            <label
              id="practice-topic-filter-label"
              className="type-small font-semibold text-ink"
            >
              Topic
            </label>
            <SelectDropdown
              id="practice-topic-filter"
              ariaLabelledBy="practice-topic-filter-label"
              value={selectedTopic}
              options={topicOptions}
              align="left"
              className="w-full"
              onChange={(val) => onSelectTopic(val)}
            />
          </div>
        )}

        {/* Reset Filters */}
        <Button
          type="button"
          variant="secondary"
          size="md"
          disabled={!hasActiveFilters}
          onClick={onResetFilters}
          leftIcon={<RotateCcw className="h-4 w-4 text-brand" strokeWidth={1.85} aria-hidden="true" />}
          className="w-full border-brand/40 text-brand hover:bg-brand-soft"
        >
          Reset Filters
        </Button>
      </div>
    </aside>
  );
}
