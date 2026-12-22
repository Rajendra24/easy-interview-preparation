'use client';

import {useMemo, useState} from 'react';
import {FolderSearch, Plus} from 'lucide-react';
import {useAdminWorkspace} from '@/components/admin/AdminWorkspaceContext';
import {ButtonLink} from '@/components/ui/ButtonLink';
import {EmptyStateCard} from '@/components/ui/EmptyStateCard';
import {
  getSubcategoryFilterOptions,
  resolveLearningPaths,
} from '@/data/adminLearningPaths';
import type {
  LearningPath,
  LearningPathStatusFilter,
  LearningPathViewMode,
  ResolvedLearningPath,
} from '@/types/adminLearningPaths';
import {AdminLearningPathsGrid} from './AdminLearningPathsGrid';
import {AdminLearningPathsPagination} from './AdminLearningPathsPagination';
import {AdminLearningPathsSummaryCards} from './AdminLearningPathsSummaryCards';
import {AdminLearningPathsTable} from './AdminLearningPathsTable';
import {AdminLearningPathsToolbar} from './AdminLearningPathsToolbar';

interface AdminLearningPathsViewProps {
  initialLearningPaths: LearningPath[];
}

export function AdminLearningPathsView({
  initialLearningPaths,
}: AdminLearningPathsViewProps) {
  const {notify} = useAdminWorkspace();
  const [learningPaths, setLearningPaths] =
    useState<LearningPath[]>(initialLearningPaths);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [subcategoryFilter, setSubcategoryFilter] = useState('all');
  const [statusFilter, setStatusFilter] =
    useState<LearningPathStatusFilter>('all');
  const [viewMode, setViewMode] = useState<LearningPathViewMode>('list');
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);

  const resolvedLearningPaths = useMemo(
    () => resolveLearningPaths(learningPaths),
    [learningPaths],
  );

  const subcategoryOptions = useMemo(
    () => getSubcategoryFilterOptions(categoryFilter),
    [categoryFilter],
  );

  const filteredLearningPaths = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    return resolvedLearningPaths.filter((path) => {
      if (categoryFilter !== 'all' && path.categoryId !== categoryFilter) {
        return false;
      }

      if (
        subcategoryFilter !== 'all' &&
        path.subcategoryId !== subcategoryFilter
      ) {
        return false;
      }

      if (statusFilter !== 'all' && path.status !== statusFilter) {
        return false;
      }

      if (!normalizedQuery) return true;

      return (
        path.name.toLowerCase().includes(normalizedQuery) ||
        path.description.toLowerCase().includes(normalizedQuery) ||
        path.categoryName.toLowerCase().includes(normalizedQuery) ||
        path.subcategoryName.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [
    resolvedLearningPaths,
    searchQuery,
    categoryFilter,
    subcategoryFilter,
    statusFilter,
  ]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredLearningPaths.length / pageSize),
  );
  const safeCurrentPage = Math.min(currentPage, totalPages);
  const startIndex = (safeCurrentPage - 1) * pageSize;

  const paginatedLearningPaths = useMemo(
    () => filteredLearningPaths.slice(startIndex, startIndex + pageSize),
    [filteredLearningPaths, startIndex, pageSize],
  );

  function handleSearchChange(value: string) {
    setSearchQuery(value);
    setCurrentPage(1);
  }

  function handleCategoryFilterChange(nextCategoryId: string) {
    setCategoryFilter(nextCategoryId);
    setSubcategoryFilter('all');
    setCurrentPage(1);
  }

  function handleSubcategoryFilterChange(nextSubcategoryId: string) {
    setSubcategoryFilter(nextSubcategoryId);
    setCurrentPage(1);
  }

  function handleStatusFilterChange(nextStatus: LearningPathStatusFilter) {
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
    setSubcategoryFilter('all');
    setStatusFilter('all');
    setCurrentPage(1);
  }

  function handleToggleArchive(learningPath: ResolvedLearningPath) {
    const isCurrentlyArchived = learningPath.status === 'archived';
    const nextStatus = isCurrentlyArchived ? 'published' : 'archived';

    setLearningPaths((prev) =>
      prev.map((item) =>
        item.id === learningPath.id ? {...item, status: nextStatus} : item,
      ),
    );

    notify(
      isCurrentlyArchived
        ? `Restored "${learningPath.name}" to Published in local UI preview state.`
        : `Archived "${learningPath.name}" in local UI preview state (no backend changes).`,
    );
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <h2 className="type-h1 text-ink">Learning Paths</h2>
          <p className="mt-1 type-small text-ink-secondary">
            Manage learning paths for different subcategories (e.g. CBSE Class
            10, B.Tech CSE, Frontend Development, etc.).
          </p>
        </div>

        <ButtonLink
          href="/admin/learning-paths/new"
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
          Add Learning Path
        </ButtonLink>
      </div>

      {/* 5 Summary Cards derived directly from the active mock dataset */}
      <AdminLearningPathsSummaryCards learningPaths={learningPaths} />

      {/* Search, Category, Dependent Subcategory, Status & View Toggle Toolbar */}
      <AdminLearningPathsToolbar
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
        categoryFilter={categoryFilter}
        onCategoryFilterChange={handleCategoryFilterChange}
        subcategoryFilter={subcategoryFilter}
        subcategoryOptions={subcategoryOptions}
        onSubcategoryFilterChange={handleSubcategoryFilterChange}
        statusFilter={statusFilter}
        onStatusFilterChange={handleStatusFilterChange}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
      />

      {/* List View or Grid View */}
      {paginatedLearningPaths.length === 0 ? (
        <EmptyStateCard
          variant="card"
          icon={
            <FolderSearch className="h-icon-md w-icon-md" strokeWidth={1.75} />
          }
          title="No learning paths match your filters"
          description="Try adjusting your search query, category, subcategory, or status filter to see available learning paths."
          actionLabel="Reset filters"
          onAction={handleResetFilters}
        />
      ) : viewMode === 'list' ? (
        <AdminLearningPathsTable
          learningPaths={paginatedLearningPaths}
          startIndex={startIndex}
          onToggleArchive={handleToggleArchive}
        />
      ) : (
        <AdminLearningPathsGrid
          learningPaths={paginatedLearningPaths}
          onToggleArchive={handleToggleArchive}
        />
      )}

      {/* Client-side Pagination */}
      <AdminLearningPathsPagination
        totalItems={filteredLearningPaths.length}
        currentPage={safeCurrentPage}
        pageSize={pageSize}
        onPageChange={setCurrentPage}
        onPageSizeChange={handlePageSizeChange}
      />
    </div>
  );
}
