'use client';

import {useMemo, useState} from 'react';
import {
  Archive,
  FileEdit,
  FolderSearch,
  MessageSquareText,
  Plus,
  Send,
  X,
} from 'lucide-react';
import {useAdminWorkspace} from '@/components/admin/AdminWorkspaceContext';
import {Button} from '@/components/ui/Button';
import {ButtonLink} from '@/components/ui/ButtonLink';
import {EmptyStateCard} from '@/components/ui/EmptyStateCard';
import {
  INTERVIEW_QUESTION_DIFFICULTY_ORDER,
  getInterviewQuestionFilterOptions,
  resolveInterviewQuestions,
} from '@/data/adminInterviewQuestions';
import type {ContentStatus} from '@/types/adminCategoryForm';
import type {
  InterviewQuestion,
  InterviewQuestionDifficultyFilter,
  InterviewQuestionFilterState,
  InterviewQuestionSortDirection,
  InterviewQuestionSortField,
  InterviewQuestionStatusFilter,
  InterviewQuestionViewMode,
  ResolvedInterviewQuestion,
} from '@/types/adminInterviewQuestions';
import {
  AdminInterviewQuestionConfirmModal,
  AdminInterviewQuestionDetailModal,
} from './AdminInterviewQuestionModals';
import {AdminInterviewQuestionsGrid} from './AdminInterviewQuestionsGrid';
import {AdminInterviewQuestionsPagination} from './AdminInterviewQuestionsPagination';
import {AdminInterviewQuestionsSummaryCards} from './AdminInterviewQuestionsSummaryCards';
import {AdminInterviewQuestionsTable} from './AdminInterviewQuestionsTable';
import {AdminInterviewQuestionsToolbar} from './AdminInterviewQuestionsToolbar';

const INITIAL_FILTERS: InterviewQuestionFilterState = {
  categoryId: 'all',
  learningPathId: 'all',
  subjectId: 'all',
  difficulty: 'all',
  status: 'all',
};

const STATUS_LABELS: Record<ContentStatus, string> = {
  published: 'Published',
  draft: 'Draft',
  in_review: 'In Review',
  archived: 'Archived',
};

const STATUS_SORT_ORDER: Record<ContentStatus, number> = {
  published: 1,
  in_review: 2,
  draft: 3,
  archived: 4,
};

interface PendingArchiveAction {
  mode: 'single' | 'bulk';
  question?: ResolvedInterviewQuestion;
  ids: string[];
  isRestore: boolean;
}

interface AdminInterviewQuestionsViewProps {
  initialQuestions: InterviewQuestion[];
}

export function AdminInterviewQuestionsView({
  initialQuestions,
}: AdminInterviewQuestionsViewProps) {
  const {notify} = useAdminWorkspace();
  const [questions, setQuestions] =
    useState<InterviewQuestion[]>(initialQuestions);
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] =
    useState<InterviewQuestionFilterState>(INITIAL_FILTERS);
  const [viewMode, setViewMode] = useState<InterviewQuestionViewMode>('list');
  const [sortField, setSortField] =
    useState<InterviewQuestionSortField>('updatedAt');
  const [sortDirection, setSortDirection] =
    useState<InterviewQuestionSortDirection>('desc');
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(() => new Set());
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [previewQuestion, setPreviewQuestion] =
    useState<ResolvedInterviewQuestion | null>(null);
  const [pendingArchive, setPendingArchive] =
    useState<PendingArchiveAction | null>(null);

  const resolvedQuestions = useMemo(
    () => resolveInterviewQuestions(questions),
    [questions],
  );

  const filterOptions = useMemo(
    () =>
      getInterviewQuestionFilterOptions({
        categoryId: filters.categoryId,
        learningPathId: filters.learningPathId,
      }),
    [filters.categoryId, filters.learningPathId],
  );

  const filteredAndSortedQuestions = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    const filtered = resolvedQuestions.filter((question) => {
      if (
        filters.categoryId !== 'all' &&
        question.categoryId !== filters.categoryId
      ) {
        return false;
      }
      if (
        filters.learningPathId !== 'all' &&
        question.learningPathId !== filters.learningPathId
      ) {
        return false;
      }
      if (
        filters.subjectId !== 'all' &&
        question.subjectId !== filters.subjectId
      ) {
        return false;
      }
      if (
        filters.difficulty !== 'all' &&
        question.difficulty !== filters.difficulty
      ) {
        return false;
      }
      if (filters.status !== 'all' && question.status !== filters.status) {
        return false;
      }

      if (!normalizedQuery) return true;

      return (
        question.questionText.toLowerCase().includes(normalizedQuery) ||
        question.subjectName.toLowerCase().includes(normalizedQuery) ||
        question.learningPathName.toLowerCase().includes(normalizedQuery) ||
        question.categoryName.toLowerCase().includes(normalizedQuery) ||
        (question.sectionName?.toLowerCase().includes(normalizedQuery) ??
          false) ||
        (question.topicName?.toLowerCase().includes(normalizedQuery) ??
          false) ||
        (question.tags?.some((tag) =>
          tag.toLowerCase().includes(normalizedQuery),
        ) ??
          false)
      );
    });

    const directionFactor = sortDirection === 'asc' ? 1 : -1;

    return [...filtered].sort((a, b) => {
      let comparison = 0;

      switch (sortField) {
        case 'questionText':
          comparison = a.questionText.localeCompare(b.questionText);
          break;
        case 'subjectName':
          comparison = a.subjectName.localeCompare(b.subjectName);
          break;
        case 'difficulty':
          comparison =
            INTERVIEW_QUESTION_DIFFICULTY_ORDER[a.difficulty] -
            INTERVIEW_QUESTION_DIFFICULTY_ORDER[b.difficulty];
          break;
        case 'status':
          comparison = STATUS_SORT_ORDER[a.status] - STATUS_SORT_ORDER[b.status];
          break;
        case 'updatedAt':
        default:
          comparison = a.updatedAtOrder - b.updatedAtOrder;
          break;
      }

      if (comparison !== 0) return comparison * directionFactor;
      return a.id.localeCompare(b.id);
    });
  }, [resolvedQuestions, searchQuery, filters, sortField, sortDirection]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredAndSortedQuestions.length / pageSize),
  );
  const safeCurrentPage = Math.min(currentPage, totalPages);
  const startIndex = (safeCurrentPage - 1) * pageSize;

  const paginatedQuestions = useMemo(
    () =>
      filteredAndSortedQuestions.slice(startIndex, startIndex + pageSize),
    [filteredAndSortedQuestions, startIndex, pageSize],
  );

  const hasActiveFilters =
    searchQuery.trim().length > 0 ||
    filters.categoryId !== 'all' ||
    filters.learningPathId !== 'all' ||
    filters.subjectId !== 'all' ||
    filters.difficulty !== 'all' ||
    filters.status !== 'all';

  // Search & Cascading Filter Handlers
  function handleSearchChange(value: string) {
    setSearchQuery(value);
    setCurrentPage(1);
    setOpenMenuId(null);
  }

  function handleCategoryChange(nextCategoryId: string) {
    setFilters((prev) => {
      const nextOptions = getInterviewQuestionFilterOptions({
        categoryId: nextCategoryId,
        learningPathId: prev.learningPathId,
      });

      const nextLearningPathId =
        prev.learningPathId !== 'all' &&
        nextOptions.eligibleLearningPathIds.has(prev.learningPathId)
          ? prev.learningPathId
          : 'all';

      const subjectScopeOptions = getInterviewQuestionFilterOptions({
        categoryId: nextCategoryId,
        learningPathId: nextLearningPathId,
      });

      const nextSubjectId =
        prev.subjectId !== 'all' &&
        subjectScopeOptions.eligibleSubjectIds.has(prev.subjectId)
          ? prev.subjectId
          : 'all';

      return {
        ...prev,
        categoryId: nextCategoryId,
        learningPathId: nextLearningPathId,
        subjectId: nextSubjectId,
      };
    });
    setCurrentPage(1);
    setOpenMenuId(null);
  }

  function handleLearningPathChange(nextLearningPathId: string) {
    setFilters((prev) => {
      const nextOptions = getInterviewQuestionFilterOptions({
        categoryId: prev.categoryId,
        learningPathId: nextLearningPathId,
      });

      const nextSubjectId =
        prev.subjectId !== 'all' &&
        nextOptions.eligibleSubjectIds.has(prev.subjectId)
          ? prev.subjectId
          : 'all';

      return {
        ...prev,
        learningPathId: nextLearningPathId,
        subjectId: nextSubjectId,
      };
    });
    setCurrentPage(1);
    setOpenMenuId(null);
  }

  function handleSubjectChange(nextSubjectId: string) {
    setFilters((prev) => ({...prev, subjectId: nextSubjectId}));
    setCurrentPage(1);
    setOpenMenuId(null);
  }

  function handleDifficultyChange(
    nextDifficulty: InterviewQuestionDifficultyFilter,
  ) {
    setFilters((prev) => ({...prev, difficulty: nextDifficulty}));
    setCurrentPage(1);
    setOpenMenuId(null);
  }

  function handleStatusChange(nextStatus: InterviewQuestionStatusFilter) {
    setFilters((prev) => ({...prev, status: nextStatus}));
    setCurrentPage(1);
    setOpenMenuId(null);
  }

  function handleClearFilters() {
    setSearchQuery('');
    setFilters(INITIAL_FILTERS);
    setCurrentPage(1);
    setOpenMenuId(null);
  }

  // Sorting Handler
  function handleSortChange(field: InterviewQuestionSortField) {
    if (sortField === field) {
      setSortDirection((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortField(field);
      setSortDirection(field === 'updatedAt' ? 'desc' : 'asc');
    }
    setCurrentPage(1);
    setOpenMenuId(null);
  }

  // Pagination Handlers
  function handlePageChange(page: number) {
    setCurrentPage(page);
    setOpenMenuId(null);
  }

  function handlePageSizeChange(nextSize: number) {
    setPageSize(nextSize);
    setCurrentPage(1);
    setOpenMenuId(null);
  }

  // Selection Handlers (tracked strictly by stable InterviewQuestion IDs)
  function handleToggleRowSelection(questionId: string) {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(questionId)) {
        next.delete(questionId);
      } else {
        next.add(questionId);
      }
      return next;
    });
  }

  function handleToggleSelectAllVisible(
    visibleIds: string[],
    selectAll: boolean,
  ) {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      for (const id of visibleIds) {
        if (selectAll) {
          next.add(id);
        } else {
          next.delete(id);
        }
      }
      return next;
    });
  }

  // UI-Only Status & Archive Actions
  function handleRowStatusChange(
    question: ResolvedInterviewQuestion,
    nextStatus: ContentStatus,
  ) {
    setQuestions((prev) =>
      prev.map((item) =>
        item.id === question.id ? {...item, status: nextStatus} : item,
      ),
    );
    notify(
      `Updated interview question ${question.id} status to ${STATUS_LABELS[nextStatus]} (UI demo only).`,
    );
  }

  function handleRequestArchiveToggle(question: ResolvedInterviewQuestion) {
    const isRestore = question.status === 'archived';
    if (isRestore) {
      setQuestions((prev) =>
        prev.map((item) =>
          item.id === question.id ? {...item, status: 'draft'} : item,
        ),
      );
      notify(
        `Restored interview question ${question.id} to Draft (UI demo only).`,
      );
      return;
    }

    setPendingArchive({
      mode: 'single',
      question,
      ids: [question.id],
      isRestore: false,
    });
  }

  function handleBulkStatusChange(nextStatus: ContentStatus) {
    const targetIds = Array.from(selectedIds);
    if (targetIds.length === 0) return;

    if (nextStatus === 'archived') {
      setPendingArchive({
        mode: 'bulk',
        ids: targetIds,
        isRestore: false,
      });
      return;
    }

    const idSet = new Set(targetIds);
    setQuestions((prev) =>
      prev.map((item) =>
        idSet.has(item.id) ? {...item, status: nextStatus} : item,
      ),
    );
    setSelectedIds(new Set());
    notify(
      `Updated ${targetIds.length} selected ${targetIds.length === 1 ? 'interview question' : 'interview questions'} to ${STATUS_LABELS[nextStatus]} (UI demo only).`,
    );
  }

  function handleConfirmArchive() {
    if (!pendingArchive) return;
    const idSet = new Set(pendingArchive.ids);

    setQuestions((prev) =>
      prev.map((item) =>
        idSet.has(item.id) ? {...item, status: 'archived'} : item,
      ),
    );

    setSelectedIds((prev) => {
      const next = new Set(prev);
      for (const id of pendingArchive.ids) {
        next.delete(id);
      }
      return next;
    });

    notify(
      pendingArchive.mode === 'single'
        ? `Archived interview question ${pendingArchive.ids[0]} in local UI preview state.`
        : `Archived ${pendingArchive.ids.length} selected interview questions in local UI preview state.`,
    );
    setPendingArchive(null);
  }

  const selectedCount = selectedIds.size;

  return (
    <div className="flex flex-col gap-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <h2 className="type-h1 text-ink">Interview Questions</h2>
          <p className="mt-1 type-small text-ink-secondary">
            Manage and organize interview questions for different roles and
            technologies.
          </p>
        </div>

        <ButtonLink
          href="/admin/interviews/new"
          variant="primary"
          size="md"
          leftIcon={
            <Plus
              className="h-icon-sm w-icon-sm"
              strokeWidth={2.2}
              aria-hidden="true"
            />
          }
          className="w-full sm:w-auto"
        >
          Add Interview Question
        </ButtonLink>
      </div>

      {/* 5 Data-Consistent Summary Statistics Cards */}
      <AdminInterviewQuestionsSummaryCards questions={questions} />

      {/* Search Bar, List/Grid Toggle & 5 Cascading Filters */}
      <AdminInterviewQuestionsToolbar
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
        filters={filters}
        learningPathOptions={filterOptions.learningPathOptions}
        subjectOptions={filterOptions.subjectOptions}
        onCategoryChange={handleCategoryChange}
        onLearningPathChange={handleLearningPathChange}
        onSubjectChange={handleSubjectChange}
        onDifficultyChange={handleDifficultyChange}
        onStatusChange={handleStatusChange}
        onClearFilters={handleClearFilters}
        hasActiveFilters={hasActiveFilters}
        viewMode={viewMode}
        onViewModeChange={(mode) => {
          setViewMode(mode);
          setOpenMenuId(null);
        }}
      />

      {/* Bulk Selection Action Bar (UI-Only) */}
      {selectedCount > 0 && (
        <div
          role="region"
          aria-label="Bulk selection actions"
          className="flex flex-col gap-3 rounded-card-compact border border-brand/30 bg-brand-soft/65 px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-pill bg-brand px-2 font-mono type-caption font-bold text-brand-foreground tabular-nums">
              {selectedCount}
            </span>
            <p className="type-small font-semibold text-ink">
              {selectedCount === 1
                ? '1 interview question selected'
                : `${selectedCount.toLocaleString('en-US')} interview questions selected`}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button
              type="button"
              variant="secondary"
              size="md"
              onClick={() => handleBulkStatusChange('draft')}
              leftIcon={
                <FileEdit
                  className="h-3.5 w-3.5"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              }
            >
              Mark as Draft
            </Button>

            <Button
              type="button"
              variant="secondary"
              size="md"
              onClick={() => handleBulkStatusChange('in_review')}
              leftIcon={
                <Send
                  className="h-3.5 w-3.5"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              }
            >
              Send for Review
            </Button>

            <Button
              type="button"
              variant="secondary"
              size="md"
              onClick={() => handleBulkStatusChange('archived')}
              leftIcon={
                <Archive
                  className="h-3.5 w-3.5"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              }
            >
              Archive
            </Button>

            <button
              type="button"
              onClick={() => setSelectedIds(new Set())}
              aria-label="Clear selection"
              className="inline-flex h-8 items-center gap-1 rounded-control px-2.5 type-caption font-semibold text-ink-secondary transition-colors hover:bg-surface/80 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
            >
              <X className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
              <span>Clear</span>
            </button>
          </div>
        </div>
      )}

      {/* List View, Grid View, or Empty States */}
      {questions.length === 0 ? (
        <EmptyStateCard
          variant="card"
          icon={
            <MessageSquareText
              className="h-icon-md w-icon-md"
              strokeWidth={1.75}
            />
          }
          title="No Interview Questions Yet"
          description="Create your first interview question to get started."
          actionLabel="Add Interview Question"
          actionHref="/admin/interviews/new"
        />
      ) : paginatedQuestions.length === 0 ? (
        <EmptyStateCard
          variant="card"
          icon={
            <FolderSearch className="h-icon-md w-icon-md" strokeWidth={1.75} />
          }
          title="No Interview Questions Found"
          description="Try adjusting your search or filters."
          actionLabel="Clear Filters"
          onAction={handleClearFilters}
        />
      ) : viewMode === 'list' ? (
        <AdminInterviewQuestionsTable
          questions={paginatedQuestions}
          startIndex={startIndex}
          selectedIds={selectedIds}
          onToggleRowSelection={handleToggleRowSelection}
          onToggleSelectAllVisible={handleToggleSelectAllVisible}
          sortField={sortField}
          sortDirection={sortDirection}
          onSortChange={handleSortChange}
          openMenuId={openMenuId}
          onOpenMenuChange={setOpenMenuId}
          onViewDetails={setPreviewQuestion}
          onChangeStatus={handleRowStatusChange}
          onRequestArchiveToggle={handleRequestArchiveToggle}
        />
      ) : (
        <AdminInterviewQuestionsGrid
          questions={paginatedQuestions}
          selectedIds={selectedIds}
          onToggleRowSelection={handleToggleRowSelection}
          openMenuId={openMenuId}
          onOpenMenuChange={setOpenMenuId}
          onViewDetails={setPreviewQuestion}
          onChangeStatus={handleRowStatusChange}
          onRequestArchiveToggle={handleRequestArchiveToggle}
        />
      )}

      {/* Client-Side Pagination (shown whenever filtered results exist) */}
      {filteredAndSortedQuestions.length > 0 && (
        <AdminInterviewQuestionsPagination
          totalItems={filteredAndSortedQuestions.length}
          currentPage={safeCurrentPage}
          pageSize={pageSize}
          onPageChange={handlePageChange}
          onPageSizeChange={handlePageSizeChange}
        />
      )}

      {/* Read-Only Interview Question Detail Preview Modal */}
      <AdminInterviewQuestionDetailModal
        question={previewQuestion}
        onClose={() => setPreviewQuestion(null)}
      />

      {/* Archive Confirmation Modal */}
      <AdminInterviewQuestionConfirmModal
        open={pendingArchive !== null}
        title={
          pendingArchive?.mode === 'bulk'
            ? `Archive ${pendingArchive.ids.length} Selected Interview Questions?`
            : 'Archive Interview Question?'
        }
        description={
          pendingArchive?.mode === 'bulk'
            ? 'The selected interview questions will be moved to Archived status in this local UI preview session. No permanent backend changes are made.'
            : 'This interview question will be moved to Archived status in this local UI preview session. You can restore it anytime.'
        }
        confirmLabel="Archive"
        onCancel={() => setPendingArchive(null)}
        onConfirm={handleConfirmArchive}
      />
    </div>
  );
}
