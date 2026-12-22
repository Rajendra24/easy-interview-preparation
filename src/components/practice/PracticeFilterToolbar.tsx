'use client';

import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import {Check, ChevronDown, Filter, RotateCcw, X} from 'lucide-react';
import {Button} from '@/components/ui/Button';
import {
  SelectDropdown,
  type SelectDropdownOption,
} from '@/components/ui/SelectDropdown';
import type {
  PracticeDifficulty,
  PracticeSortBy,
  PracticeTestStatus,
  PracticeTestTypeFilter,
} from '@/types/practice';

export interface PracticeFilterValues {
  difficulties: PracticeDifficulty[];
  testTypes: PracticeTestTypeFilter[];
  status: 'all' | PracticeTestStatus;
  topic: string;
}

interface PracticeFilterToolbarProps {
  selectedDifficulties: PracticeDifficulty[];
  difficultyCounts: Record<PracticeDifficulty, number>;
  selectedTestTypes: PracticeTestTypeFilter[];
  selectedStatus: 'all' | PracticeTestStatus;
  selectedTopic: string;
  availableTopics: string[];
  sortBy: PracticeSortBy;
  onToggleDifficulty: (difficulty: PracticeDifficulty) => void;
  onToggleTestType: (testType: PracticeTestTypeFilter) => void;
  onSelectStatus: (status: 'all' | PracticeTestStatus) => void;
  onSelectTopic: (topic: string) => void;
  onSortChange: (sortBy: PracticeSortBy) => void;
  onApplyFilters: (next: PracticeFilterValues) => void;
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
  {value: 'all', label: 'Status: All'},
  {value: 'not-started', label: 'Status: Not Started'},
  {value: 'in-progress', label: 'Status: In Progress'},
  {value: 'completed', label: 'Status: Completed'},
];

const DRAWER_STATUS_OPTIONS: SelectDropdownOption<'all' | PracticeTestStatus>[] = [
  {value: 'all', label: 'All Tests'},
  {value: 'not-started', label: 'Not Started'},
  {value: 'in-progress', label: 'In Progress'},
  {value: 'completed', label: 'Completed'},
];

const SORT_OPTIONS: SelectDropdownOption<PracticeSortBy>[] = [
  {value: 'latest', label: 'Sort by: Latest'},
  {value: 'difficulty', label: 'Sort by: Difficulty'},
  {value: 'questions-desc', label: 'Sort by: Most Questions'},
  {value: 'duration-asc', label: 'Sort by: Shortest Time'},
];

function getDifficultyLabel(id: PracticeDifficulty): string {
  return DIFFICULTY_ITEMS.find((item) => item.id === id)?.label ?? id;
}

function getTestTypeLabel(id: PracticeTestTypeFilter): string {
  return TEST_TYPE_ITEMS.find((item) => item.id === id)?.label ?? id;
}

function getStatusLabel(status: PracticeTestStatus): string {
  return (
    DRAWER_STATUS_OPTIONS.find((item) => item.value === status)?.label ?? status
  );
}

interface MultiSelectFilterDropdownProps<T extends string> {
  labelPrefix: string;
  items: Array<{id: T; label: string; count?: number}>;
  selectedValues: T[];
  ariaLabel: string;
  onToggle: (value: T) => void;
  onClear: () => void;
}

function MultiSelectFilterDropdown<T extends string>({
  labelPrefix,
  items,
  selectedValues,
  ariaLabel,
  onToggle,
  onClear,
}: MultiSelectFilterDropdownProps<T>) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;

    function handleOutsideClick(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
      }
    }

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const isFiltered = selectedValues.length > 0;
  const triggerText = useMemo(() => {
    if (selectedValues.length === 0) return `${labelPrefix}: All`;
    if (selectedValues.length === 1) {
      const match = items.find((item) => item.id === selectedValues[0]);
      return `${labelPrefix}: ${match?.label ?? selectedValues[0]}`;
    }
    return `${labelPrefix}: ${selectedValues.length} selected`;
  }, [items, labelPrefix, selectedValues]);

  return (
    <div ref={containerRef} className="relative inline-block">
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="true"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={ariaLabel}
        onClick={() => setOpen((prev) => !prev)}
        className={[
          'inline-flex min-h-control items-center justify-between gap-2 rounded-control border px-3 py-2 type-small font-medium whitespace-nowrap transition-colors duration-200 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus',
          open
            ? 'border-brand bg-brand-soft/60 text-brand ring-2 ring-focus'
            : isFiltered
              ? 'border-brand/40 bg-brand-soft text-brand'
              : 'border-border bg-surface text-ink hover:border-brand/50 hover:bg-subtle/60',
        ].join(' ')}
      >
        <span className="truncate">{triggerText}</span>
        <ChevronDown
          className={[
            'h-4 w-4 shrink-0 transition-transform duration-200 ease-out',
            open ? 'rotate-180 text-brand' : 'text-ink-secondary',
          ].join(' ')}
          strokeWidth={1.75}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div
          id={menuId}
          role="group"
          aria-label={ariaLabel}
          className="absolute top-full left-0 z-30 mt-1.5 min-w-56 rounded-control border border-border bg-surface p-2 shadow-card"
        >
          <div className="flex flex-col gap-1">
            {items.map((item) => {
              const checked = selectedValues.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  role="checkbox"
                  aria-checked={checked}
                  onClick={() => onToggle(item.id)}
                  className="flex w-full items-center justify-between gap-3 rounded-control px-2.5 py-2 text-left type-small transition-colors hover:bg-subtle cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                >
                  <span className="flex min-w-0 items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className={[
                        'inline-flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors',
                        checked
                          ? 'border-brand bg-brand text-brand-foreground'
                          : 'border-border bg-canvas',
                      ].join(' ')}
                    >
                      {checked && (
                        <Check className="h-3 w-3" strokeWidth={2.5} />
                      )}
                    </span>
                    <span
                      className={
                        checked
                          ? 'truncate font-medium text-ink'
                          : 'truncate text-ink-secondary'
                      }
                    >
                      {item.label}
                    </span>
                  </span>
                  {typeof item.count === 'number' && (
                    <span className="shrink-0 font-mono type-caption text-ink-muted tabular-nums">
                      ({item.count})
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {isFiltered && (
            <div className="mt-2 border-t border-border pt-2">
              <button
                type="button"
                onClick={onClear}
                className="w-full rounded-control px-2.5 py-1.5 text-center type-caption font-semibold text-brand hover:bg-brand-soft transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
              >
                Clear {labelPrefix}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

interface FilterChipProps {
  label: string;
  onRemove: () => void;
}

function FilterChip({label, onRemove}: FilterChipProps) {
  return (
    <span className="inline-flex items-center gap-1 rounded-pill border border-brand/25 bg-brand-soft px-2.5 py-1 type-caption font-medium text-brand">
      <span>{label}</span>
      <button
        type="button"
        onClick={onRemove}
        aria-label={`Remove ${label} filter`}
        className="inline-flex h-4 w-4 items-center justify-center rounded-pill text-brand hover:bg-surface/70 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
      >
        <X className="h-3 w-3" strokeWidth={2.25} aria-hidden="true" />
      </button>
    </span>
  );
}

export function PracticeFilterToolbar({
  selectedDifficulties,
  difficultyCounts,
  selectedTestTypes,
  selectedStatus,
  selectedTopic,
  availableTopics,
  sortBy,
  onToggleDifficulty,
  onToggleTestType,
  onSelectStatus,
  onSelectTopic,
  onSortChange,
  onApplyFilters,
  onResetFilters,
}: PracticeFilterToolbarProps) {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [draft, setDraft] = useState<PracticeFilterValues>({
    difficulties: selectedDifficulties,
    testTypes: selectedTestTypes,
    status: selectedStatus,
    topic: selectedTopic,
  });
  const drawerTriggerRef = useRef<HTMLButtonElement>(null);

  const topicToolbarOptions = useMemo<SelectDropdownOption<string>[]>(
    () => [
      {value: 'all', label: 'Topic: All'},
      ...availableTopics.map((topic) => ({
        value: topic,
        label: `Topic: ${topic}`,
      })),
    ],
    [availableTopics],
  );

  const topicDrawerOptions = useMemo<SelectDropdownOption<string>[]>(
    () => [
      {value: 'all', label: 'All Topics'},
      ...availableTopics.map((topic) => ({
        value: topic,
        label: topic,
      })),
    ],
    [availableTopics],
  );

  const difficultyItemsWithCounts = useMemo(
    () =>
      DIFFICULTY_ITEMS.map((item) => ({
        ...item,
        count: difficultyCounts[item.id] ?? 0,
      })),
    [difficultyCounts],
  );

  const activeFilterCount =
    selectedDifficulties.length +
    selectedTestTypes.length +
    (selectedStatus !== 'all' ? 1 : 0) +
    (selectedTopic !== 'all' ? 1 : 0);

  const hasFacetFilters = activeFilterCount > 0;

  // Lock body scroll and handle Escape key while responsive filter drawer is open
  useEffect(() => {
    if (!isDrawerOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsDrawerOpen(false);
        drawerTriggerRef.current?.focus();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isDrawerOpen]);

  function openDrawer() {
    setDraft({
      difficulties: [...selectedDifficulties],
      testTypes: [...selectedTestTypes],
      status: selectedStatus,
      topic: selectedTopic,
    });
    setIsDrawerOpen(true);
  }

  function closeDrawer() {
    setIsDrawerOpen(false);
    drawerTriggerRef.current?.focus();
  }

  function handleApplyDrawer() {
    onApplyFilters(draft);
    setIsDrawerOpen(false);
    drawerTriggerRef.current?.focus();
  }

  function handleResetDrawer() {
    setDraft({
      difficulties: [],
      testTypes: [],
      status: 'all',
      topic: 'all',
    });
  }

  function toggleDraftDifficulty(difficulty: PracticeDifficulty) {
    setDraft((prev) => ({
      ...prev,
      difficulties: prev.difficulties.includes(difficulty)
        ? prev.difficulties.filter((item) => item !== difficulty)
        : [...prev.difficulties, difficulty],
    }));
  }

  function toggleDraftTestType(testType: PracticeTestTypeFilter) {
    setDraft((prev) => ({
      ...prev,
      testTypes: prev.testTypes.includes(testType)
        ? prev.testTypes.filter((item) => item !== testType)
        : [...prev.testTypes, testType],
    }));
  }

  const activeChips: ReactNode[] = [];
  for (const diff of selectedDifficulties) {
    activeChips.push(
      <FilterChip
        key={`diff-${diff}`}
        label={getDifficultyLabel(diff)}
        onRemove={() => onToggleDifficulty(diff)}
      />,
    );
  }
  for (const type of selectedTestTypes) {
    activeChips.push(
      <FilterChip
        key={`type-${type}`}
        label={getTestTypeLabel(type)}
        onRemove={() => onToggleTestType(type)}
      />,
    );
  }
  if (selectedStatus !== 'all') {
    activeChips.push(
      <FilterChip
        key="status"
        label={getStatusLabel(selectedStatus)}
        onRemove={() => onSelectStatus('all')}
      />,
    );
  }
  if (selectedTopic !== 'all') {
    activeChips.push(
      <FilterChip
        key="topic"
        label={selectedTopic}
        onRemove={() => onSelectTopic('all')}
      />,
    );
  }

  return (
    <div className="flex flex-col gap-2.5">
      {/* Desktop Compact Horizontal Filter Toolbar */}
      <div
        role="region"
        aria-label="Practice test filters and sorting"
        className="hidden flex-wrap items-center gap-2 lg:flex"
      >
        <MultiSelectFilterDropdown
          labelPrefix="Difficulty"
          items={difficultyItemsWithCounts}
          selectedValues={selectedDifficulties}
          ariaLabel="Filter by difficulty level"
          onToggle={onToggleDifficulty}
          onClear={() =>
            onApplyFilters({
              difficulties: [],
              testTypes: selectedTestTypes,
              status: selectedStatus,
              topic: selectedTopic,
            })
          }
        />

        <MultiSelectFilterDropdown
          labelPrefix="Test Type"
          items={TEST_TYPE_ITEMS}
          selectedValues={selectedTestTypes}
          ariaLabel="Filter by test type"
          onToggle={onToggleTestType}
          onClear={() =>
            onApplyFilters({
              difficulties: selectedDifficulties,
              testTypes: [],
              status: selectedStatus,
              topic: selectedTopic,
            })
          }
        />

        <SelectDropdown
          id="practice-toolbar-status"
          ariaLabel="Filter by test status"
          value={selectedStatus}
          options={STATUS_OPTIONS}
          align="left"
          onChange={(val) => onSelectStatus(val)}
          triggerClassName={
            selectedStatus !== 'all'
              ? 'border-brand/40 bg-brand-soft text-brand'
              : 'bg-surface'
          }
        />

        {availableTopics.length > 0 && (
          <SelectDropdown
            id="practice-toolbar-topic"
            ariaLabel="Filter by topic"
            value={selectedTopic}
            options={topicToolbarOptions}
            align="left"
            className="max-w-60"
            onChange={(val) => onSelectTopic(val)}
            triggerClassName={
              selectedTopic !== 'all'
                ? 'border-brand/40 bg-brand-soft text-brand'
                : 'bg-surface'
            }
          />
        )}

        <SelectDropdown
          id="practice-sort-select"
          ariaLabel="Sort available tests"
          value={sortBy}
          options={SORT_OPTIONS}
          align="left"
          onChange={(val) => onSortChange(val)}
          triggerClassName="bg-surface"
        />
      </div>

      {/* Tablet / Mobile Compact Trigger Bar */}
      <div className="flex items-center justify-between gap-2.5 lg:hidden">
        <button
          ref={drawerTriggerRef}
          type="button"
          onClick={openDrawer}
          aria-expanded={isDrawerOpen}
          aria-controls="practice-filter-drawer"
          className={[
            'inline-flex min-h-control items-center gap-2 rounded-control border px-3.5 py-2 type-small font-semibold whitespace-nowrap transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus',
            hasFacetFilters
              ? 'border-brand/40 bg-brand-soft text-brand'
              : 'border-border bg-surface text-ink hover:border-brand/50 hover:bg-subtle/60',
          ].join(' ')}
        >
          <Filter className="h-4 w-4 shrink-0 text-brand" strokeWidth={1.85} aria-hidden="true" />
          <span>Filters</span>
          {activeFilterCount > 0 && (
            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-pill bg-brand px-1.5 font-mono type-caption font-bold text-brand-foreground tabular-nums">
              {activeFilterCount}
            </span>
          )}
        </button>

        <div className="min-w-0 flex-1 sm:max-w-56">
          <SelectDropdown
            id="practice-sort-select-mobile"
            ariaLabel="Sort available tests"
            value={sortBy}
            options={SORT_OPTIONS}
            align="right"
            className="w-full"
            onChange={(val) => onSortChange(val)}
            triggerClassName="bg-surface"
          />
        </div>
      </div>

      {/* Active Filter Indicators Row (only visible when filters are active) */}
      {hasFacetFilters && (
        <div
          aria-label="Active filters"
          className="flex flex-wrap items-center gap-2"
        >
          {activeChips}
          <button
            type="button"
            onClick={onResetFilters}
            className="inline-flex items-center gap-1 rounded-control px-2 py-1 type-caption font-semibold text-brand hover:bg-brand-soft transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
          >
            <RotateCcw className="h-3.5 w-3.5 shrink-0" strokeWidth={1.85} aria-hidden="true" />
            <span>Clear All</span>
          </button>
        </div>
      )}

      {/* Responsive Filter Drawer (Tablet / Mobile) */}
      {isDrawerOpen && (
        <div
          id="practice-filter-drawer"
          role="dialog"
          aria-modal="true"
          aria-labelledby="practice-filter-drawer-title"
          className="fixed inset-0 z-50 flex justify-end lg:hidden"
        >
          <div
            aria-hidden="true"
            onClick={closeDrawer}
            className="fixed inset-0 bg-ink/40 backdrop-blur-[1px]"
          />

          <div className="relative z-10 flex h-full w-full max-w-sm flex-col border-l border-border bg-surface shadow-card">
            {/* Drawer Header */}
            <div className="flex items-center justify-between border-b border-border px-5 py-4">
              <div className="flex items-center gap-2">
                <Filter
                  className="h-icon-sm w-icon-sm text-brand"
                  strokeWidth={1.85}
                  aria-hidden="true"
                />
                <h2
                  id="practice-filter-drawer-title"
                  className="type-h4 font-semibold text-ink"
                >
                  Filter Tests
                </h2>
              </div>
              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Close filters drawer"
                className="inline-flex h-9 w-9 items-center justify-center rounded-control text-ink-secondary hover:bg-subtle hover:text-ink cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
              >
                <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              </button>
            </div>

            {/* Drawer Body */}
            <div className="flex flex-1 flex-col gap-5 overflow-y-auto px-5 py-4">
              {/* Difficulty Level */}
              <fieldset className="flex flex-col gap-2.5">
                <legend className="type-small font-semibold text-ink">
                  Difficulty Level
                </legend>
                <div className="flex flex-col gap-1.5">
                  {difficultyItemsWithCounts.map((item) => {
                    const checked = draft.difficulties.includes(item.id);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="checkbox"
                        aria-checked={checked}
                        onClick={() => toggleDraftDifficulty(item.id)}
                        className="flex w-full items-center justify-between gap-2 rounded-control px-2 py-2 type-small text-ink hover:bg-subtle/60 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                      >
                        <span className="flex items-center gap-2.5">
                          <span
                            aria-hidden="true"
                            className={[
                              'inline-flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors',
                              checked
                                ? 'border-brand bg-brand text-brand-foreground'
                                : 'border-border bg-canvas',
                            ].join(' ')}
                          >
                            {checked && (
                              <Check className="h-3 w-3" strokeWidth={2.5} />
                            )}
                          </span>
                          <span
                            className={
                              checked
                                ? 'font-medium text-ink'
                                : 'text-ink-secondary'
                            }
                          >
                            {item.label}
                          </span>
                        </span>
                        <span className="font-mono type-caption text-ink-muted tabular-nums">
                          ({item.count})
                        </span>
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              {/* Test Type */}
              <fieldset className="flex flex-col gap-2.5 border-t border-border pt-4">
                <legend className="type-small font-semibold text-ink">
                  Test Type
                </legend>
                <div className="flex flex-col gap-1.5">
                  {TEST_TYPE_ITEMS.map((item) => {
                    const checked = draft.testTypes.includes(item.id);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="checkbox"
                        aria-checked={checked}
                        onClick={() => toggleDraftTestType(item.id)}
                        className="flex w-full items-center gap-2.5 rounded-control px-2 py-2 type-small text-ink hover:bg-subtle/60 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                      >
                        <span
                          aria-hidden="true"
                          className={[
                            'inline-flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors',
                            checked
                              ? 'border-brand bg-brand text-brand-foreground'
                              : 'border-border bg-canvas',
                          ].join(' ')}
                        >
                          {checked && (
                            <Check className="h-3 w-3" strokeWidth={2.5} />
                          )}
                        </span>
                        <span
                          className={
                            checked
                              ? 'font-medium text-ink'
                              : 'text-ink-secondary'
                          }
                        >
                          {item.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              {/* Test Status */}
              <div className="flex flex-col gap-2 border-t border-border pt-4">
                <label
                  id="practice-drawer-status-label"
                  className="type-small font-semibold text-ink"
                >
                  Test Status
                </label>
                <SelectDropdown
                  id="practice-drawer-status"
                  ariaLabelledBy="practice-drawer-status-label"
                  value={draft.status}
                  options={DRAWER_STATUS_OPTIONS}
                  align="left"
                  className="w-full"
                  onChange={(val) =>
                    setDraft((prev) => ({...prev, status: val}))
                  }
                />
              </div>

              {/* Topic */}
              {availableTopics.length > 0 && (
                <div className="flex flex-col gap-2 border-t border-border pt-4">
                  <label
                    id="practice-drawer-topic-label"
                    className="type-small font-semibold text-ink"
                  >
                    Topic
                  </label>
                  <SelectDropdown
                    id="practice-drawer-topic"
                    ariaLabelledBy="practice-drawer-topic-label"
                    value={draft.topic}
                    options={topicDrawerOptions}
                    align="left"
                    className="w-full"
                    onChange={(val) =>
                      setDraft((prev) => ({...prev, topic: val}))
                    }
                  />
                </div>
              )}
            </div>

            {/* Drawer Footer */}
            <div className="flex flex-col gap-2.5 border-t border-border px-5 py-4">
              <div className="flex items-center gap-2.5">
                <Button
                  type="button"
                  variant="secondary"
                  size="md"
                  onClick={closeDrawer}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button
                  type="button"
                  variant="primary"
                  size="md"
                  onClick={handleApplyDrawer}
                  className="flex-1"
                >
                  Apply Filters
                </Button>
              </div>
              <Button
                type="button"
                variant="secondary"
                size="md"
                onClick={handleResetDrawer}
                leftIcon={
                  <RotateCcw
                    className="h-4 w-4 text-brand"
                    strokeWidth={1.85}
                    aria-hidden="true"
                  />
                }
                className="w-full border-brand/30 text-brand hover:bg-brand-soft"
              >
                Reset Filters
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
