'use client';

import type {AdminCategoryRecord} from '@/types/adminCategories';
import {AdminCategoryActionMenu} from './AdminCategoryActionMenu';
import {
  AdminCategoryIconBadge,
  AdminCategoryStatusBadge,
} from './AdminCategoryIcon';

interface AdminCategoriesTableProps {
  categories: AdminCategoryRecord[];
  startIndex: number;
  onToggleArchive: (category: AdminCategoryRecord) => void;
}

export function AdminCategoriesTable({
  categories,
  startIndex,
  onToggleArchive,
}: AdminCategoriesTableProps) {
  return (
    <div className="rounded-card border border-border bg-surface shadow-card transition-colors duration-200 ease-out">
      <div className="w-full overflow-x-auto lg:overflow-visible">
        <table className="w-full min-w-max border-collapse text-left lg:min-w-full">
          <thead>
            <tr className="border-b border-border bg-canvas/70 dark:bg-subtle/30">
              <th
                scope="col"
                className="w-14 px-4 py-3.5 text-center type-small font-semibold text-ink"
              >
                #
              </th>
              <th
                scope="col"
                className="px-4 py-3.5 type-small font-semibold text-ink whitespace-nowrap"
              >
                Category
              </th>
              <th
                scope="col"
                className="px-4 py-3.5 type-small font-semibold text-ink"
              >
                Description
              </th>
              <th
                scope="col"
                className="px-4 py-3.5 text-center type-small font-semibold text-ink whitespace-nowrap"
              >
                Subcategories
              </th>
              <th
                scope="col"
                className="px-4 py-3.5 text-center type-small font-semibold text-ink whitespace-nowrap"
              >
                Learning Paths
              </th>
              <th
                scope="col"
                className="px-4 py-3.5 text-center type-small font-semibold text-ink whitespace-nowrap"
              >
                Subjects
              </th>
              <th
                scope="col"
                className="px-4 py-3.5 text-center type-small font-semibold text-ink whitespace-nowrap"
              >
                Status
              </th>
              <th
                scope="col"
                className="px-4 py-3.5 text-center type-small font-semibold text-ink whitespace-nowrap"
              >
                Actions
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-border">
            {categories.map((category, index) => {
              const rowNumber = startIndex + index + 1;
              const openUpward =
                categories.length >= 3 && index >= categories.length - 2;

              return (
                <tr
                  key={category.id}
                  className="transition-colors duration-150 ease-out hover:bg-canvas/50 dark:hover:bg-subtle/25"
                >
                  <td className="px-4 py-4 text-center font-mono type-small font-medium tabular-nums text-ink-secondary">
                    {rowNumber}
                  </td>

                  <td className="px-4 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <AdminCategoryIconBadge
                        icon={category.icon}
                        tone={category.tone}
                      />
                      <span className="type-small font-semibold text-ink">
                        {category.name}
                      </span>
                    </div>
                  </td>

                  <td className="max-w-sm px-4 py-4 type-small text-ink-secondary">
                    <p className="line-clamp-2">{category.description}</p>
                  </td>

                  <td className="px-4 py-4 text-center">
                    <span className="inline-flex min-w-10 items-center justify-center rounded-pill bg-subtle px-3 py-1 font-mono type-caption font-semibold tabular-nums text-ink-secondary">
                      {category.subcategoriesCount}
                    </span>
                  </td>

                  <td className="px-4 py-4 text-center">
                    <span className="inline-flex min-w-10 items-center justify-center rounded-pill bg-subtle px-3 py-1 font-mono type-caption font-semibold tabular-nums text-ink-secondary">
                      {category.learningPathsCount}
                    </span>
                  </td>

                  <td className="px-4 py-4 text-center">
                    <span className="inline-flex min-w-10 items-center justify-center rounded-pill bg-subtle px-3 py-1 font-mono type-caption font-semibold tabular-nums text-ink-secondary">
                      {category.subjectsCount}
                    </span>
                  </td>

                  <td className="px-4 py-4 text-center">
                    <AdminCategoryStatusBadge status={category.status} />
                  </td>

                  <td className="px-4 py-4 text-center">
                    <AdminCategoryActionMenu
                      category={category}
                      openUpward={openUpward}
                      onToggleArchive={onToggleArchive}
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
