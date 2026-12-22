'use client';

import {useEffect} from 'react';
import {Clock, Info, Pencil, X} from 'lucide-react';
import {AdminLearningPathStatusBadge} from '@/components/admin/learning-paths/AdminLearningPathBadges';
import {Button} from '@/components/ui/Button';
import {ButtonLink} from '@/components/ui/ButtonLink';
import type {ResolvedLesson} from '@/types/adminLessons';
import {AdminLessonHierarchyBadges, AdminLessonIconBadge} from './AdminLessonBadges';

interface AdminLessonPreviewModalProps {
  lesson: ResolvedLesson | null;
  onClose: () => void;
}

export function AdminLessonPreviewModal({
  lesson,
  onClose,
}: AdminLessonPreviewModalProps) {
  useEffect(() => {
    if (!lesson) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [lesson, onClose]);

  if (!lesson) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lesson-mock-preview-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/45 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-card border border-border bg-surface p-5 shadow-card sm:p-6"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Mock Preview Label Banner */}
        <div className="mb-4 flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-pill border border-info/25 bg-info-bg px-3 py-1 type-caption font-semibold text-info-text">
            <Info className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
            <span>Mock Preview (UI Demo — Read-Only Summary)</span>
          </span>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close lesson preview"
            className="inline-flex h-8 w-8 items-center justify-center rounded-control text-ink-muted transition-colors hover:bg-subtle hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
          >
            <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </button>
        </div>

        {/* Title, Slug & Status */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <AdminLessonIconBadge tone={lesson.tone} />
            <div className="min-w-0">
              <h3
                id="lesson-mock-preview-title"
                className="type-h3 font-bold text-ink"
              >
                {lesson.title}
              </h3>
              <p className="font-mono type-caption text-ink-muted">
                {lesson.slug}
              </p>
            </div>
          </div>

          <AdminLearningPathStatusBadge status={lesson.status} />
        </div>

        {/* Content Hierarchy */}
        <div className="mt-4 rounded-card-compact border border-border bg-canvas/60 p-3.5 dark:bg-subtle/25">
          <p className="mb-2 type-caption font-semibold text-ink-secondary">
            Content Hierarchy
          </p>
          <AdminLessonHierarchyBadges lesson={lesson} />
        </div>

        {/* Description & Meta */}
        {lesson.description && (
          <p className="mt-4 type-small leading-relaxed text-ink-secondary">
            {lesson.description}
          </p>
        )}

        <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-border pt-3.5 type-caption text-ink-secondary">
          <span className="inline-flex items-center gap-1.5 font-medium text-ink">
            <Clock className="h-3.5 w-3.5 text-ink-muted" strokeWidth={1.85} aria-hidden="true" />
            <span>{lesson.durationMinutes} min</span>
          </span>
          <span>Last Updated: {lesson.updatedAt}</span>
        </div>

        {/* Footer Actions */}
        <div className="mt-5 flex flex-col-reverse gap-2.5 border-t border-border pt-4 sm:flex-row sm:items-center sm:justify-end">
          <Button
            type="button"
            variant="secondary"
            size="md"
            onClick={onClose}
            className="w-full sm:w-auto"
          >
            Close
          </Button>
          <ButtonLink
            href={`/admin/lessons/${lesson.id}`}
            variant="primary"
            size="md"
            leftIcon={<Pencil className="h-4 w-4" strokeWidth={1.85} aria-hidden="true" />}
            className="w-full sm:w-auto"
          >
            Edit Lesson
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}
