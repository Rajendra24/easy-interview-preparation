'use client';

import {Clock} from 'lucide-react';
import {AdminLearningPathStatusBadge} from '@/components/admin/learning-paths/AdminLearningPathBadges';
import type {ResolvedLesson} from '@/types/adminLessons';
import {AdminLessonActionMenu} from './AdminLessonActionMenu';
import {AdminLessonHierarchyBadges, AdminLessonIconBadge} from './AdminLessonBadges';

interface AdminLessonsTableProps {
  lessons: ResolvedLesson[];
  startIndex: number;
  onPreview: (lesson: ResolvedLesson) => void;
  onToggleArchive: (lesson: ResolvedLesson) => void;
}

export function AdminLessonsTable({
  lessons,
  startIndex,
  onPreview,
  onToggleArchive,
}: AdminLessonsTableProps) {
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
                Lesson
              </th>
              <th
                scope="col"
                className="px-4 py-3.5 type-small font-semibold text-ink whitespace-nowrap"
              >
                Content Hierarchy
              </th>
              <th
                scope="col"
                className="px-4 py-3.5 type-small font-semibold text-ink whitespace-nowrap"
              >
                Duration
              </th>
              <th
                scope="col"
                className="px-4 py-3.5 text-center type-small font-semibold text-ink whitespace-nowrap"
              >
                Status
              </th>
              <th
                scope="col"
                className="px-4 py-3.5 type-small font-semibold text-ink whitespace-nowrap"
              >
                Last Updated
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
            {lessons.map((lesson, index) => {
              const rowNumber = startIndex + index + 1;
              const openUpward =
                lessons.length >= 3 && index >= lessons.length - 2;
              const [datePart, timePart] = lesson.updatedAt.split(', 2025, ');

              return (
                <tr
                  key={lesson.id}
                  className="transition-colors duration-150 ease-out hover:bg-canvas/50 dark:hover:bg-subtle/25"
                >
                  <td className="px-4 py-4 text-center font-mono type-small font-medium tabular-nums text-ink-secondary">
                    {rowNumber}
                  </td>

                  <td className="px-4 py-4">
                    <div className="flex items-center gap-3">
                      <AdminLessonIconBadge tone={lesson.tone} />
                      <div className="min-w-0">
                        <p className="max-w-xs truncate type-small font-semibold text-ink">
                          {lesson.title}
                        </p>
                        <p className="max-w-xs truncate font-mono type-caption text-ink-muted">
                          {lesson.slug}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-4 py-4">
                    <AdminLessonHierarchyBadges lesson={lesson} />
                  </td>

                  <td className="px-4 py-4 whitespace-nowrap">
                    <span className="inline-flex items-center gap-1.5 font-mono type-small tabular-nums text-ink-secondary">
                      <Clock
                        className="h-4 w-4 shrink-0 text-ink-muted"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      <span>{lesson.durationMinutes} min</span>
                    </span>
                  </td>

                  <td className="px-4 py-4 text-center">
                    <AdminLearningPathStatusBadge status={lesson.status} />
                  </td>

                  <td className="px-4 py-4 whitespace-nowrap type-caption text-ink-secondary">
                    {timePart ? (
                      <div className="flex flex-col">
                        <span className="font-medium text-ink">
                          {datePart}, 2025
                        </span>
                        <span className="tabular-nums text-ink-muted">
                          {timePart}
                        </span>
                      </div>
                    ) : (
                      <span>{lesson.updatedAt}</span>
                    )}
                  </td>

                  <td className="px-4 py-4 text-center">
                    <AdminLessonActionMenu
                      lesson={lesson}
                      openUpward={openUpward}
                      onPreview={onPreview}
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
