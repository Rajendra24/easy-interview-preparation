'use client';

import type {ResolvedLearningPath} from '@/types/adminLearningPaths';
import {AdminLearningPathActionMenu} from './AdminLearningPathActionMenu';
import {
  AdminLearningPathCategoryPill,
  AdminLearningPathIconBadge,
  AdminLearningPathStatusBadge,
  AdminLearningPathSubcategoryBadge,
} from './AdminLearningPathBadges';

interface AdminLearningPathsTableProps {
  learningPaths: ResolvedLearningPath[];
  startIndex: number;
  onToggleArchive: (learningPath: ResolvedLearningPath) => void;
}

export function AdminLearningPathsTable({
  learningPaths,
  startIndex,
  onToggleArchive,
}: AdminLearningPathsTableProps) {
  return (
    <div className="rounded-card border border-border bg-surface shadow-card transition-colors duration-200 ease-out">
      <div className="w-full overflow-x-auto xl:overflow-visible">
        <table className="w-full min-w-max border-collapse text-left xl:min-w-full">
          <thead>
            <tr className="border-b border-border bg-canvas/70 dark:bg-subtle/30">
              <th
                scope="col"
                className="w-12 px-4 py-3.5 text-center type-small font-semibold text-ink"
              >
                #
              </th>
              <th
                scope="col"
                className="px-4 py-3.5 type-small font-semibold text-ink whitespace-nowrap"
              >
                Learning Path
              </th>
              <th
                scope="col"
                className="px-4 py-3.5 type-small font-semibold text-ink whitespace-nowrap"
              >
                Category
              </th>
              <th
                scope="col"
                className="px-4 py-3.5 type-small font-semibold text-ink whitespace-nowrap"
              >
                Subcategory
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
            {learningPaths.map((path, index) => {
              const rowNumber = startIndex + index + 1;
              const openUpward =
                learningPaths.length >= 3 && index >= learningPaths.length - 2;

              return (
                <tr
                  key={path.id}
                  className="transition-colors duration-150 ease-out hover:bg-canvas/50 dark:hover:bg-subtle/25"
                >
                  <td className="px-4 py-4 text-center font-mono type-small font-medium tabular-nums text-ink-secondary">
                    {rowNumber}
                  </td>

                  <td className="px-4 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <AdminLearningPathIconBadge
                        icon={path.icon}
                        tone={path.tone}
                      />
                      <span className="type-small font-semibold text-ink">
                        {path.name}
                      </span>
                    </div>
                  </td>

                  <td className="px-4 py-4 whitespace-nowrap">
                    <AdminLearningPathCategoryPill
                      name={path.categoryName}
                      icon={path.categoryIcon}
                      tone={path.categoryTone}
                    />
                  </td>

                  <td className="px-4 py-4 whitespace-nowrap">
                    <AdminLearningPathSubcategoryBadge
                      name={path.subcategoryName}
                    />
                  </td>

                  <td className="max-w-xs px-4 py-4 type-small text-ink-secondary">
                    <p className="line-clamp-2">{path.description}</p>
                  </td>

                  <td className="px-4 py-4 text-center">
                    <span className="inline-flex min-w-10 items-center justify-center rounded-pill bg-subtle px-3 py-1 font-mono type-caption font-semibold tabular-nums text-ink-secondary">
                      {path.subjectCount}
                    </span>
                  </td>

                  <td className="px-4 py-4 text-center">
                    <AdminLearningPathStatusBadge status={path.status} />
                  </td>

                  <td className="px-4 py-4 text-center">
                    <AdminLearningPathActionMenu
                      learningPath={path}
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
