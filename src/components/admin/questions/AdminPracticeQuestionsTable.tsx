'use client';

import {useEffect, useRef} from 'react';
import {ArrowDown, ArrowUp, ArrowUpDown} from 'lucide-react';
import {AdminLearningPathStatusBadge} from '@/components/admin/learning-paths/AdminLearningPathBadges';
import type {ContentStatus} from '@/types/adminCategoryForm';
import type {
  PracticeQuestionSortDirection,
  PracticeQuestionSortField,
  ResolvedPracticeQuestion,
} from '@/types/adminPracticeQuestions';
import {AdminPracticeQuestionActionMenu} from './AdminPracticeQuestionActionMenu';
import {
  PracticeQuestionDifficultyBadge,
  PracticeQuestionTypeBadge,
} from './AdminPracticeQuestionBadges';

interface AdminPracticeQuestionsTableProps {
  questions: ResolvedPracticeQuestion[];
  startIndex: number;
  selectedIds: Set<string>;
  onToggleRowSelection: (questionId: string) => void;
  onToggleSelectAllVisible: (visibleIds: string[], selectAll: boolean) => void;
  sortField: PracticeQuestionSortField;
  sortDirection: PracticeQuestionSortDirection;
  onSortChange: (field: PracticeQuestionSortField) => void;
  openMenuId: string | null;
  onOpenMenuChange: (questionId: string | null) => void;
  onViewDetails: (question: ResolvedPracticeQuestion) => void;
  onChangeStatus: (
    question: ResolvedPracticeQuestion,
    nextStatus: ContentStatus,
  ) => void;
  onRequestArchiveToggle: (question: ResolvedPracticeQuestion) => void;
}

export function AdminPracticeQuestionsTable({
  questions,
  startIndex,
  selectedIds,
  onToggleRowSelection,
  onToggleSelectAllVisible,
  sortField,
  sortDirection,
  onSortChange,
  openMenuId,
  onOpenMenuChange,
  onViewDetails,
  onChangeStatus,
  onRequestArchiveToggle,
}: AdminPracticeQuestionsTableProps) {
  const selectAllCheckboxRef = useRef<HTMLInputElement>(null);

  const visibleIds = questions.map((item) => item.id);
  const selectedVisibleCount = visibleIds.filter((id) =>
    selectedIds.has(id),
  ).length;
  const allVisibleSelected =
    visibleIds.length > 0 && selectedVisibleCount === visibleIds.length;
  const someVisibleSelected =
    selectedVisibleCount > 0 && selectedVisibleCount < visibleIds.length;

  useEffect(() => {
    if (selectAllCheckboxRef.current) {
      selectAllCheckboxRef.current.indeterminate = someVisibleSelected;
    }
  }, [someVisibleSelected]);

  function renderSortIcon(field: PracticeQuestionSortField) {
    if (sortField !== field) {
      return (
        <ArrowUpDown
          className="h-3.5 w-3.5 shrink-0 text-ink-muted"
          strokeWidth={1.85}
          aria-hidden="true"
        />
      );
    }
    return sortDirection === 'asc' ? (
      <ArrowUp
        className="h-3.5 w-3.5 shrink-0 text-brand"
        strokeWidth={2.2}
        aria-hidden="true"
      />
    ) : (
      <ArrowDown
        className="h-3.5 w-3.5 shrink-0 text-brand"
        strokeWidth={2.2}
        aria-hidden="true"
      />
    );
  }

  function getAriaSort(
    field: PracticeQuestionSortField,
  ): 'ascending' | 'descending' | 'none' {
    if (sortField !== field) return 'none';
    return sortDirection === 'asc' ? 'ascending' : 'descending';
  }

  function splitUpdatedTimestamp(timestamp: string): {
    datePart: string;
    timePart: string | null;
  } {
    const lastComma = timestamp.lastIndexOf(', ');
    if (lastComma === -1) {
      return {datePart: timestamp, timePart: null};
    }
    return {
      datePart: timestamp.slice(0, lastComma),
      timePart: timestamp.slice(lastComma + 2),
    };
  }

  return (
    <div className="rounded-card border border-border bg-surface shadow-card transition-colors duration-200 ease-out">
      <div className="w-full overflow-x-auto xl:overflow-visible">
        <table className="w-full min-w-4xl border-collapse text-left xl:min-w-0 xl:table-fixed">
          <colgroup>
            <col className="w-10" />
            <col className="w-9" />
            <col className="w-auto" />
            <col className="w-36" />
            <col className="w-32" />
            <col className="w-28" />
            <col className="w-26" />
            <col className="w-28" />
            <col className="w-20" />
          </colgroup>

          <thead>
            <tr className="border-b border-border bg-canvas/75 dark:bg-subtle/35">
              <th scope="col" className="py-3.5 pr-1.5 pl-4 text-center">
                <input
                  ref={selectAllCheckboxRef}
                  type="checkbox"
                  checked={allVisibleSelected}
                  onChange={() =>
                    onToggleSelectAllVisible(visibleIds, !allVisibleSelected)
                  }
                  aria-label={
                    allVisibleSelected
                      ? 'Deselect all visible questions on this page'
                      : 'Select all visible questions on this page'
                  }
                  className="h-4 w-4 rounded-sm border-border accent-brand cursor-pointer"
                />
              </th>

              <th
                scope="col"
                className="px-2 py-3.5 text-center type-small font-semibold text-ink"
              >
                #
              </th>

              <th
                scope="col"
                aria-sort={getAriaSort('questionText')}
                className="px-2.5 py-3.5 type-small font-semibold text-ink whitespace-nowrap"
              >
                <button
                  type="button"
                  onClick={() => onSortChange('questionText')}
                  className="inline-flex items-center gap-1 rounded-sm transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
                >
                  <span>Question</span>
                  {renderSortIcon('questionText')}
                </button>
              </th>

              <th
                scope="col"
                className="px-2.5 py-3.5 type-small font-semibold text-ink whitespace-nowrap"
              >
                Type
              </th>

              <th
                scope="col"
                aria-sort={getAriaSort('difficulty')}
                className="px-2.5 py-3.5 type-small font-semibold text-ink whitespace-nowrap"
              >
                <button
                  type="button"
                  onClick={() => onSortChange('difficulty')}
                  className="inline-flex items-center gap-1 rounded-sm transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
                >
                  <span>Difficulty</span>
                  {renderSortIcon('difficulty')}
                </button>
              </th>

              <th
                scope="col"
                aria-sort={getAriaSort('subjectName')}
                className="px-2.5 py-3.5 type-small font-semibold text-ink whitespace-nowrap"
              >
                <button
                  type="button"
                  onClick={() => onSortChange('subjectName')}
                  className="inline-flex items-center gap-1 rounded-sm transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
                >
                  <span>Subject</span>
                  {renderSortIcon('subjectName')}
                </button>
              </th>

              <th
                scope="col"
                aria-sort={getAriaSort('status')}
                className="px-2.5 py-3.5 type-small font-semibold text-ink whitespace-nowrap"
              >
                <button
                  type="button"
                  onClick={() => onSortChange('status')}
                  className="inline-flex items-center gap-1 rounded-sm transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
                >
                  <span>Status</span>
                  {renderSortIcon('status')}
                </button>
              </th>

              <th
                scope="col"
                aria-sort={getAriaSort('updatedAt')}
                className="px-2.5 py-3.5 type-small font-semibold text-ink whitespace-nowrap"
              >
                <button
                  type="button"
                  onClick={() => onSortChange('updatedAt')}
                  className="inline-flex items-center gap-1 rounded-sm transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
                >
                  <span>Updated</span>
                  {renderSortIcon('updatedAt')}
                </button>
              </th>

              <th
                scope="col"
                className="py-3.5 pr-3 pl-2 text-center type-small font-semibold text-ink whitespace-nowrap"
              >
                Actions
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-border">
            {questions.map((question, index) => {
              const rowNumber = startIndex + index + 1;
              const isSelected = selectedIds.has(question.id);
              const openUpward =
                questions.length >= 4 && index >= questions.length - 3;
              const {datePart, timePart} = splitUpdatedTimestamp(
                question.updatedAt,
              );

              return (
                <tr
                  key={question.id}
                  className={[
                    'transition-colors duration-150 ease-out',
                    isSelected
                      ? 'bg-brand-soft/45'
                      : 'hover:bg-canvas/55 dark:hover:bg-subtle/25',
                  ].join(' ')}
                >
                  <td className="py-3.5 pr-1.5 pl-4 text-center">
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => onToggleRowSelection(question.id)}
                      aria-label={`Select question ${rowNumber}: ${question.questionText}`}
                      className="h-4 w-4 rounded-sm border-border accent-brand cursor-pointer"
                    />
                  </td>

                  <td className="px-2 py-3.5 text-center font-mono type-small font-medium tabular-nums text-ink-secondary">
                    {rowNumber}
                  </td>

                  <td className="min-w-0 px-2.5 py-3.5">
                    <button
                      type="button"
                      onClick={() => onViewDetails(question)}
                      title={question.questionText}
                      className="block w-full truncate text-left type-small font-medium text-ink transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
                    >
                      {question.questionText}
                    </button>
                  </td>

                  <td className="px-2.5 py-3.5 whitespace-nowrap">
                    <PracticeQuestionTypeBadge type={question.questionType} />
                  </td>

                  <td className="px-2.5 py-3.5 whitespace-nowrap">
                    <PracticeQuestionDifficultyBadge
                      difficulty={question.difficulty}
                    />
                  </td>

                  <td className="min-w-0 px-2.5 py-3.5">
                    <span
                      title={question.subjectName}
                      className="block truncate type-small font-medium text-ink"
                    >
                      {question.subjectName}
                    </span>
                  </td>

                  <td className="px-2.5 py-3.5 whitespace-nowrap">
                    <AdminLearningPathStatusBadge status={question.status} />
                  </td>

                  <td
                    title={question.updatedAt}
                    className="px-2.5 py-3.5 whitespace-nowrap type-caption text-ink-secondary"
                  >
                    {timePart ? (
                      <div className="flex flex-col leading-tight">
                        <span className="font-medium text-ink">{datePart}</span>
                        <span className="mt-0.5 font-mono tabular-nums text-ink-muted">
                          {timePart}
                        </span>
                      </div>
                    ) : (
                      <span className="font-mono tabular-nums">
                        {question.updatedAt}
                      </span>
                    )}
                  </td>

                  <td className="py-3.5 pr-3 pl-2 text-center whitespace-nowrap">
                    <AdminPracticeQuestionActionMenu
                      question={question}
                      isOpen={openMenuId === question.id}
                      onToggleOpen={onOpenMenuChange}
                      openUpward={openUpward}
                      onViewDetails={onViewDetails}
                      onChangeStatus={onChangeStatus}
                      onRequestArchiveToggle={onRequestArchiveToggle}
                    />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
