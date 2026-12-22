'use client';

import {
  AdminLearningPathCategoryPill,
  AdminLearningPathStatusBadge,
} from '@/components/admin/learning-paths/AdminLearningPathBadges';
import type {SubjectListItem} from '@/types/adminSubjects';
import {AdminSubjectActionMenu} from './AdminSubjectActionMenu';
import {AdminSubjectIconBadge} from './AdminSubjectBadges';

interface AdminSubjectsTableProps {
  subjects: SubjectListItem[];
  startIndex: number;
  onToggleArchive: (subject: SubjectListItem) => void;
}

export function AdminSubjectsTable({
  subjects,
  startIndex,
  onToggleArchive,
}: AdminSubjectsTableProps) {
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
                Subject
              </th>
              <th
                scope="col"
                className="px-4 py-3.5 type-small font-semibold text-ink whitespace-nowrap"
              >
                Category Coverage
              </th>
              <th
                scope="col"
                className="px-4 py-3.5 text-center type-small font-semibold text-ink whitespace-nowrap"
              >
                Learning Paths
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
            {subjects.map((subject, index) => {
              const rowNumber = startIndex + index + 1;
              const openUpward =
                subjects.length >= 3 && index >= subjects.length - 2;

              return (
                <tr
                  key={subject.id}
                  className="transition-colors duration-150 ease-out hover:bg-canvas/50 dark:hover:bg-subtle/25"
                >
                  <td className="px-4 py-4 text-center font-mono type-small font-medium tabular-nums text-ink-secondary">
                    {rowNumber}
                  </td>

                  <td className="px-4 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <AdminSubjectIconBadge
                        icon={subject.icon}
                        tone={subject.tone}
                      />
                      <span className="type-small font-semibold text-ink">
                        {subject.name}
                      </span>
                    </div>
                  </td>

                  <td className="px-4 py-4">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {subject.categoryCoverage.length > 0 ? (
                        subject.categoryCoverage.map((category) => (
                          <AdminLearningPathCategoryPill
                            key={category.id}
                            name={category.name}
                            icon={category.icon}
                            tone={category.tone}
                          />
                        ))
                      ) : (
                        <span className="type-caption text-ink-muted">
                          Unmapped
                        </span>
                      )}
                    </div>
                  </td>

                  <td className="px-4 py-4 text-center">
                    <span className="inline-flex min-w-10 items-center justify-center rounded-pill bg-subtle px-3 py-1 font-mono type-caption font-semibold tabular-nums text-ink-secondary">
                      {subject.learningPathCount}
                    </span>
                  </td>

                  <td className="max-w-xs px-4 py-4 type-small text-ink-secondary">
                    <p className="line-clamp-2">{subject.description}</p>
                  </td>

                  <td className="px-4 py-4 text-center">
                    <AdminLearningPathStatusBadge status={subject.status} />
                  </td>

                  <td className="px-4 py-4 text-center">
                    <AdminSubjectActionMenu
                      subject={subject}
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
