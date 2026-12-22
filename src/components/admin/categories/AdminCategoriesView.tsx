'use client';

import {useMemo, useState} from 'react';
import {FolderSearch, Plus} from 'lucide-react';
import {useAdminWorkspace} from '@/components/admin/AdminWorkspaceContext';
import {ButtonLink} from '@/components/ui/ButtonLink';
import {EmptyStateCard} from '@/components/ui/EmptyStateCard';
import type {
  AdminCategoriesCatalogTotals,
  AdminCategoryRecord,
  AdminCategoryStatusFilter,
  AdminCategoryViewMode,
} from '@/types/adminCategories';
import {AdminCategoriesGrid} from './AdminCategoriesGrid';
import {AdminCategoriesPagination} from './AdminCategoriesPagination';
import {AdminCategoriesSummaryCards} from './AdminCategoriesSummaryCards';
import {AdminCategoriesTable} from './AdminCategoriesTable';
import {AdminCategoriesToolbar} from './AdminCategoriesToolbar';

interface AdminCategoriesViewProps {
  initialCategories: AdminCategoryRecord[];
  catalogTotals: AdminCategoriesCatalogTotals;
}

export function AdminCategoriesView({
  initialCategories,
  catalogTotals,
}: AdminCategoriesViewProps) {
  const {notify} = useAdminWorkspace();
  const [categories, setCategories] =
    useState<AdminCategoryRecord[]>(initialCategories);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] =
    useState<AdminCategoryStatusFilter>('all');
  const [viewMode, setViewMode] = useState<AdminCategoryViewMode>('list');
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const filteredCategories = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    return categories.filter((category) => {
      const matchesStatus =
        statusFilter === 'all' || category.status === statusFilter;

      if (!matchesStatus) return false;
      if (!normalizedQuery) return true;

      return (
        category.name.toLowerCase().includes(normalizedQuery) ||
        category.description.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [categories, searchQuery, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredCategories.length / pageSize));
  const safeCurrentPage = Math.min(currentPage, totalPages);
  const startIndex = (safeCurrentPage - 1) * pageSize;

  const paginatedCategories = useMemo(
    () => filteredCategories.slice(startIndex, startIndex + pageSize),
    [filteredCategories, startIndex, pageSize],
  );

  function handleSearchChange(value: string) {
    setSearchQuery(value);
    setCurrentPage(1);
  }

  function handleStatusFilterChange(value: AdminCategoryStatusFilter) {
    setStatusFilter(value);
    setCurrentPage(1);
  }

  function handlePageSizeChange(nextSize: number) {
    setPageSize(nextSize);
    setCurrentPage(1);
  }

  function handleResetFilters() {
    setSearchQuery('');
    setStatusFilter('all');
    setCurrentPage(1);
  }

  function handleToggleArchive(category: AdminCategoryRecord) {
    const isCurrentlyArchived = category.status === 'archived';
    const nextStatus = isCurrentlyArchived ? 'published' : 'archived';

    setCategories((prev) =>
      prev.map((item) =>
        item.id === category.id ? {...item, status: nextStatus} : item,
      ),
    );

    notify(
      isCurrentlyArchived
        ? `Restored "${category.name}" to Published in local UI preview state.`
        : `Archived "${category.name}" in local UI preview state (no backend changes).`,
    );
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <h2 className="type-h1 text-ink">Categories</h2>
          <p className="mt-1 type-small text-ink-secondary">
            Manage content categories and their subcategories (e.g. School &rarr;
            Class 10, College &rarr; B.Tech, etc.).
          </p>
        </div>

        <ButtonLink
          href="/admin/categories/new"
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
          Add Category
        </ButtonLink>
      </div>

      {/* Summary Cards */}
      <AdminCategoriesSummaryCards
        categories={categories}
        catalogTotals={catalogTotals}
      />

      {/* Search, Status Filter & View Toggle Toolbar */}
      <AdminCategoriesToolbar
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
        statusFilter={statusFilter}
        onStatusFilterChange={handleStatusFilterChange}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
      />

      {/* List View or Grid View */}
      {paginatedCategories.length === 0 ? (
        <EmptyStateCard
          variant="card"
          icon={<FolderSearch className="h-icon-md w-icon-md" strokeWidth={1.75} />}
          title="No categories match your filters"
          description="Try adjusting your search query or status filter to see available categories."
          actionLabel="Reset filters"
          onAction={handleResetFilters}
        />
      ) : viewMode === 'list' ? (
        <AdminCategoriesTable
          categories={paginatedCategories}
          startIndex={startIndex}
          onToggleArchive={handleToggleArchive}
        />
      ) : (
        <AdminCategoriesGrid
          categories={paginatedCategories}
          onToggleArchive={handleToggleArchive}
        />
      )}

      {/* Client-side Pagination */}
      <AdminCategoriesPagination
        totalItems={filteredCategories.length}
        currentPage={safeCurrentPage}
        pageSize={pageSize}
        onPageChange={setCurrentPage}
        onPageSizeChange={handlePageSizeChange}
      />
    </div>
  );
}
