'use client';

import {useMemo, useState} from 'react';
import {FolderSearch, Plus} from 'lucide-react';
import {useAdminWorkspace} from '@/components/admin/AdminWorkspaceContext';
import {ButtonLink} from '@/components/ui/ButtonLink';
import {EmptyStateCard} from '@/components/ui/EmptyStateCard';
import {
  getLessonHierarchyFilterOptions,
  resolveLessonItems,
} from '@/data/adminLessons';
import type {
  Lesson,
  LessonHierarchyFilterState,
  LessonStatusFilter,
  LessonViewMode,
  ResolvedLesson,
} from '@/types/adminLessons';
import {AdminLessonPreviewModal} from './AdminLessonPreviewModal';
import {AdminLessonsGrid} from './AdminLessonsGrid';
import {AdminLessonsPagination} from './AdminLessonsPagination';
import {AdminLessonsSummaryCards} from './AdminLessonsSummaryCards';
import {AdminLessonsTable} from './AdminLessonsTable';
import {AdminLessonsToolbar} from './AdminLessonsToolbar';

const INITIAL_FILTERS: LessonHierarchyFilterState = {
  categoryId: 'all',
  subcategoryId: 'all',
  learningPathId: 'all',
  subjectId: 'all',
  sectionId: 'all',
  topicId: 'all',
  status: 'all',
};

interface AdminLessonsViewProps {
  initialLessons: Lesson[];
}

export function AdminLessonsView({initialLessons}: AdminLessonsViewProps) {
  const {notify} = useAdminWorkspace();
  const [lessons, setLessons] = useState<Lesson[]>(initialLessons);
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] =
    useState<LessonHierarchyFilterState>(INITIAL_FILTERS);
  const [viewMode, setViewMode] = useState<LessonViewMode>('list');
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);
  const [previewLesson, setPreviewLesson] = useState<ResolvedLesson | null>(
    null,
  );

  const resolvedLessons = useMemo(
    () => resolveLessonItems(lessons),
    [lessons],
  );

  const hierarchyOptions = useMemo(
    () =>
      getLessonHierarchyFilterOptions({
        categoryId: filters.categoryId,
        subcategoryId: filters.subcategoryId,
        learningPathId: filters.learningPathId,
        subjectId: filters.subjectId,
        sectionId: filters.sectionId,
        topicId: filters.topicId,
      }),
    [
      filters.categoryId,
      filters.subcategoryId,
      filters.learningPathId,
      filters.subjectId,
      filters.sectionId,
      filters.topicId,
    ],
  );

  const filteredLessons = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    return resolvedLessons.filter((lesson) => {
      if (
        filters.categoryId !== 'all' &&
        lesson.categoryId !== filters.categoryId
      ) {
        return false;
      }
      if (
        filters.subcategoryId !== 'all' &&
        lesson.subcategoryId !== filters.subcategoryId
      ) {
        return false;
      }
      if (
        filters.learningPathId !== 'all' &&
        lesson.learningPathId !== filters.learningPathId
      ) {
        return false;
      }
      if (
        filters.subjectId !== 'all' &&
        lesson.subjectId !== filters.subjectId
      ) {
        return false;
      }
      if (
        filters.sectionId !== 'all' &&
        lesson.sectionId !== filters.sectionId
      ) {
        return false;
      }
      if (filters.topicId !== 'all' && lesson.topicId !== filters.topicId) {
        return false;
      }
      if (filters.status !== 'all' && lesson.status !== filters.status) {
        return false;
      }

      if (!normalizedQuery) return true;

      return (
        lesson.title.toLowerCase().includes(normalizedQuery) ||
        lesson.slug.toLowerCase().includes(normalizedQuery) ||
        (lesson.description?.toLowerCase().includes(normalizedQuery) ?? false) ||
        lesson.subjectName.toLowerCase().includes(normalizedQuery) ||
        lesson.sectionName.toLowerCase().includes(normalizedQuery) ||
        lesson.topicName.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [resolvedLessons, searchQuery, filters]);

  const totalPages = Math.max(1, Math.ceil(filteredLessons.length / pageSize));
  const safeCurrentPage = Math.min(currentPage, totalPages);
  const startIndex = (safeCurrentPage - 1) * pageSize;

  const paginatedLessons = useMemo(
    () => filteredLessons.slice(startIndex, startIndex + pageSize),
    [filteredLessons, startIndex, pageSize],
  );

  const hasActiveFilters =
    searchQuery.trim().length > 0 ||
    filters.categoryId !== 'all' ||
    filters.subcategoryId !== 'all' ||
    filters.learningPathId !== 'all' ||
    filters.subjectId !== 'all' ||
    filters.sectionId !== 'all' ||
    filters.topicId !== 'all' ||
    filters.status !== 'all';

  function handleSearchChange(value: string) {
    setSearchQuery(value);
    setCurrentPage(1);
  }

  function handleCategoryChange(categoryId: string) {
    setFilters((prev) => ({
      ...prev,
      categoryId,
      subcategoryId: 'all',
      learningPathId: 'all',
      subjectId: 'all',
      sectionId: 'all',
      topicId: 'all',
    }));
    setCurrentPage(1);
  }

  function handleSubcategoryChange(subcategoryId: string) {
    setFilters((prev) => ({
      ...prev,
      subcategoryId,
      learningPathId: 'all',
      subjectId: 'all',
      sectionId: 'all',
      topicId: 'all',
    }));
    setCurrentPage(1);
  }

  function handleLearningPathChange(learningPathId: string) {
    setFilters((prev) => ({
      ...prev,
      learningPathId,
      subjectId: 'all',
      sectionId: 'all',
      topicId: 'all',
    }));
    setCurrentPage(1);
  }

  function handleSubjectChange(subjectId: string) {
    setFilters((prev) => ({
      ...prev,
      subjectId,
      sectionId: 'all',
      topicId: 'all',
    }));
    setCurrentPage(1);
  }

  function handleSectionChange(sectionId: string) {
    setFilters((prev) => ({
      ...prev,
      sectionId,
      topicId: 'all',
    }));
    setCurrentPage(1);
  }

  function handleTopicChange(topicId: string) {
    setFilters((prev) => ({
      ...prev,
      topicId,
    }));
    setCurrentPage(1);
  }

  function handleStatusChange(status: LessonStatusFilter) {
    setFilters((prev) => ({
      ...prev,
      status,
    }));
    setCurrentPage(1);
  }

  function handlePageSizeChange(nextSize: number) {
    setPageSize(nextSize);
    setCurrentPage(1);
  }

  function handleResetFilters() {
    setSearchQuery('');
    setFilters(INITIAL_FILTERS);
    setCurrentPage(1);
  }

  function handleToggleArchive(lesson: ResolvedLesson) {
    const isCurrentlyArchived = lesson.status === 'archived';
    const nextStatus = isCurrentlyArchived ? 'published' : 'archived';

    setLessons((prev) =>
      prev.map((item) =>
        item.id === lesson.id ? {...item, status: nextStatus} : item,
      ),
    );

    notify(
      isCurrentlyArchived
        ? `Restored "${lesson.title}" to Published in local UI preview state.`
        : `Archived "${lesson.title}" in local UI preview state (no backend changes).`,
    );
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <h2 className="type-h1 text-ink">Lessons</h2>
          <p className="mt-1 type-small text-ink-secondary">
            Manage lessons across categories, learning paths and subjects.
          </p>
        </div>

        <ButtonLink
          href="/admin/lessons/new"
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
          Add Lesson
        </ButtonLink>
      </div>

      {/* 5 Data-Consistent Summary Cards */}
      <AdminLessonsSummaryCards lessons={lessons} />

      {/* Search Toolbar + 7 Cascading Hierarchy & Status Filters + List/Grid Toggle */}
      <AdminLessonsToolbar
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
        filters={filters}
        subcategoryOptions={hierarchyOptions.subcategoryOptions}
        learningPathOptions={hierarchyOptions.learningPathOptions}
        subjectOptions={hierarchyOptions.subjectOptions}
        sectionOptions={hierarchyOptions.sectionOptions}
        topicOptions={hierarchyOptions.topicOptions}
        onCategoryChange={handleCategoryChange}
        onSubcategoryChange={handleSubcategoryChange}
        onLearningPathChange={handleLearningPathChange}
        onSubjectChange={handleSubjectChange}
        onSectionChange={handleSectionChange}
        onTopicChange={handleTopicChange}
        onStatusChange={handleStatusChange}
        onResetFilters={handleResetFilters}
        hasActiveFilters={hasActiveFilters}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
      />

      {/* List View, Grid View, or Empty State */}
      {paginatedLessons.length === 0 ? (
        <EmptyStateCard
          variant="card"
          icon={
            <FolderSearch className="h-icon-md w-icon-md" strokeWidth={1.75} />
          }
          title="No lessons match your filters"
          description="Try adjusting your search query, content hierarchy dropdowns, or status filter to see available lessons."
          actionLabel="Reset filters"
          onAction={handleResetFilters}
        />
      ) : viewMode === 'list' ? (
        <AdminLessonsTable
          lessons={paginatedLessons}
          startIndex={startIndex}
          onPreview={setPreviewLesson}
          onToggleArchive={handleToggleArchive}
        />
      ) : (
        <AdminLessonsGrid
          lessons={paginatedLessons}
          onPreview={setPreviewLesson}
          onToggleArchive={handleToggleArchive}
        />
      )}

      {/* Client-side Pagination */}
      <AdminLessonsPagination
        totalItems={filteredLessons.length}
        currentPage={safeCurrentPage}
        pageSize={pageSize}
        onPageChange={setCurrentPage}
        onPageSizeChange={handlePageSizeChange}
      />

      {/* Lightweight UI-Only Mock Preview Modal */}
      <AdminLessonPreviewModal
        lesson={previewLesson}
        onClose={() => setPreviewLesson(null)}
      />
    </div>
  );
}
