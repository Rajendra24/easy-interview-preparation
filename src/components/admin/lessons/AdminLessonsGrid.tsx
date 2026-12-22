'use client';

import {Calendar, Clock} from 'lucide-react';
import {AdminLearningPathStatusBadge} from '@/components/admin/learning-paths/AdminLearningPathBadges';
import type {ResolvedLesson} from '@/types/adminLessons';
import {AdminLessonActionMenu} from './AdminLessonActionMenu';
import {AdminLessonHierarchyBadges, AdminLessonIconBadge} from './AdminLessonBadges';

interface AdminLessonsGridProps {
  lessons: ResolvedLesson[];
  onPreview: (lesson: ResolvedLesson) => void;
  onToggleArchive: (lesson: ResolvedLesson) => void;
}

export function AdminLessonsGrid({
  lessons,
  onPreview,
  onToggleArchive,
}: AdminLessonsGridProps) {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
      {lessons.map((lesson) => (
        <article
          key={lesson.id}
          className="flex flex-col justify-between rounded-card border border-border bg-surface p-5 shadow-card transition-colors duration-200 ease-out hover:border-brand/40"
        >
          <div>
            {/* Header: Icon, Title, Slug & Status */}
            <div className="flex items-start justify-between gap-3">
              <div className="flex min-w-0 items-center gap-3">
                <AdminLessonIconBadge tone={lesson.tone} />
                <div className="min-w-0">
                  <h3 className="truncate type-h4 text-ink">{lesson.title}</h3>
                  <p className="truncate font-mono type-caption text-ink-muted">
                    {lesson.slug}
                  </p>
                </div>
              </div>

              <AdminLearningPathStatusBadge status={lesson.status} />
            </div>

            {/* Derived Content Hierarchy */}
            <div className="mt-3.5">
              <AdminLessonHierarchyBadges lesson={lesson} />
            </div>

            {/* Short Description */}
            {lesson.description && (
              <p className="mt-3 line-clamp-2 type-small text-ink-secondary">
                {lesson.description}
              </p>
            )}
          </div>

          {/* Footer: Duration, Last Updated & Actions */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-3.5">
            <div className="flex flex-col gap-1">
              <span className="inline-flex items-center gap-1.5 font-mono type-caption font-semibold tabular-nums text-ink">
                <Clock
                  className="h-3.5 w-3.5 shrink-0 text-brand"
                  strokeWidth={1.85}
                  aria-hidden="true"
                />
                <span>{lesson.durationMinutes} min</span>
              </span>
              <span className="inline-flex items-center gap-1.5 type-caption text-ink-muted">
                <Calendar
                  className="h-3.5 w-3.5 shrink-0"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span>{lesson.updatedAt}</span>
              </span>
            </div>

            <AdminLessonActionMenu
              lesson={lesson}
              openUpward
              onPreview={onPreview}
              onToggleArchive={onToggleArchive}
            />
          </div>
        </article>
      ))}
    </div>
  );
}
