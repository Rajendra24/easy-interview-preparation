'use client';

import {useMemo, useState} from 'react';
import {FolderSearch, Plus} from 'lucide-react';
import {useAdminWorkspace} from '@/components/admin/AdminWorkspaceContext';
import {ButtonLink} from '@/components/ui/ButtonLink';
import {EmptyStateCard} from '@/components/ui/EmptyStateCard';
import {
  getSubjectLearningPathFilterOptions,
  resolveSubjectListItems,
} from '@/data/adminSubjects';
import type {
  LearningPathSubject,
  Subject,
  SubjectListItem,
  SubjectStatusFilter,
  SubjectViewMode,
} from '@/types/adminSubjects';
import {AdminSubjectsGrid} from './AdminSubjectsGrid';
import {AdminSubjectsPagination} from './AdminSubjectsPagination';
import {AdminSubjectsSummaryCards} from './AdminSubjectsSummaryCards';
import {AdminSubjectsTable} from './AdminSubjectsTable';
import {AdminSubjectsToolbar} from './AdminSubjectsToolbar';

interface AdminSubjectsViewProps {
  initialSubjects: Subject[];
  mappings: LearningPathSubject[];
}

export function AdminSubjectsView({
  initialSubjects,
  mappings,
}: AdminSubjectsViewProps) {
  const {notify} = useAdminWorkspace();
  const [subjects, setSubjects] = useState<Subject[]>(initialSubjects);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [learningPathFilter, setLearningPathFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState<SubjectStatusFilter>('all');
  const [viewMode, setViewMode] = useState<SubjectViewMode>('list');
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);

  const resolvedSubjects = useMemo(
    () => resolveSubjectListItems(subjects, mappings),
    [subjects, mappings],
  );

  const learningPathOptions = useMemo(
    () => getSubjectLearningPathFilterOptions(categoryFilter),
    [categoryFilter],
  );

  const filteredSubjects = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    return resolvedSubjects.filter((subject) => {
      if (
        categoryFilter !== 'all' &&
        !subject.categoryCoverage.some((cat) => cat.id === categoryFilter)
      ) {
        return false;
      }

      if (
        learningPathFilter !== 'all' &&
        !subject.learningPathIds.includes(learningPathFilter)
      ) {
        return false;
      }

      if (statusFilter !== 'all' && subject.status !== statusFilter) {
        return false;
      }

      if (!normalizedQuery) return true;

      return (
        subject.name.toLowerCase().includes(normalizedQuery) ||
        subject.description.toLowerCase().includes(normalizedQuery) ||
        subject.slug.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [
    resolvedSubjects,
    searchQuery,
    categoryFilter,
    learningPathFilter,
    statusFilter,
  ]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredSubjects.length / pageSize),
  );
  const safeCurrentPage = Math.min(currentPage, totalPages);
  const startIndex = (safeCurrentPage - 1) * pageSize;

  const paginatedSubjects = useMemo(
    () => filteredSubjects.slice(startIndex, startIndex + pageSize),
    [filteredSubjects, startIndex, pageSize],
  );

  function handleSearchChange(value: string) {
    setSearchQuery(value);
    setCurrentPage(1);
  }

  function handleCategoryFilterChange(nextCategoryId: string) {
    setCategoryFilter(nextCategoryId);
    setLearningPathFilter('all');
    setCurrentPage(1);
  }

  function handleLearningPathFilterChange(nextLearningPathId: string) {
    setLearningPathFilter(nextLearningPathId);
    setCurrentPage(1);
  }

  function handleStatusFilterChange(nextStatus: SubjectStatusFilter) {
    setStatusFilter(nextStatus);
    setCurrentPage(1);
  }

  function handlePageSizeChange(nextSize: number) {
    setPageSize(nextSize);
    setCurrentPage(1);
  }

  function handleResetFilters() {
    setSearchQuery('');
    setCategoryFilter('all');
    setLearningPathFilter('all');
    setStatusFilter('all');
    setCurrentPage(1);
  }

  function handleToggleArchive(subject: SubjectListItem) {
    const isCurrentlyArchived = subject.status === 'archived';
    const nextStatus = isCurrentlyArchived ? 'published' : 'archived';

    setSubjects((prev) =>
      prev.map((item) =>
        item.id === subject.id ? {...item, status: nextStatus} : item,
      ),
    );

    notify(
      isCurrentlyArchived
        ? `Restored "${subject.name}" to Published in local UI preview state.`
        : `Archived "${subject.name}" in local UI preview state (no backend changes).`,
    );
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <h2 className="type-h1 text-ink">Subjects</h2>
          <p className="mt-1 type-small text-ink-secondary">
            Manage reusable subjects (e.g. Mathematics, JavaScript, Data
            Structures) and their learning path mappings.
          </p>
        </div>

        <ButtonLink
          href="/admin/subjects/new"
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
          Add Subject
        </ButtonLink>
      </div>

      {/* 5 Summary Cards derived directly from subjects and mappings */}
      <AdminSubjectsSummaryCards subjects={subjects} mappings={mappings} />

      {/* Search, Derived Category, Dependent Learning Path, Status & View Toggle */}
      <AdminSubjectsToolbar
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
        categoryFilter={categoryFilter}
        onCategoryFilterChange={handleCategoryFilterChange}
        learningPathFilter={learningPathFilter}
        learningPathOptions={learningPathOptions}
        onLearningPathFilterChange={handleLearningPathFilterChange}
        statusFilter={statusFilter}
        onStatusFilterChange={handleStatusFilterChange}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
      />

      {/* List View or Grid View */}
      {paginatedSubjects.length === 0 ? (
        <EmptyStateCard
          variant="card"
          icon={
            <FolderSearch className="h-icon-md w-icon-md" strokeWidth={1.75} />
          }
          title="No subjects match your filters"
          description="Try adjusting your search query, category, learning path, or status filter to see available subjects."
          actionLabel="Reset filters"
          onAction={handleResetFilters}
        />
      ) : viewMode === 'list' ? (
        <AdminSubjectsTable
          subjects={paginatedSubjects}
          startIndex={startIndex}
          onToggleArchive={handleToggleArchive}
        />
      ) : (
        <AdminSubjectsGrid
          subjects={paginatedSubjects}
          onToggleArchive={handleToggleArchive}
        />
      )}

      {/* Client-side Pagination */}
      <AdminSubjectsPagination
        totalItems={filteredSubjects.length}
        currentPage={safeCurrentPage}
        pageSize={pageSize}
        onPageChange={setCurrentPage}
        onPageSizeChange={handlePageSizeChange}
      />
    </div>
  );
}
