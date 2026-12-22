'use client';

import {GitFork} from 'lucide-react';
import {
  AdminLearningPathCategoryPill,
  AdminLearningPathStatusBadge,
} from '@/components/admin/learning-paths/AdminLearningPathBadges';
import type {SubjectListItem} from '@/types/adminSubjects';
import {AdminSubjectActionMenu} from './AdminSubjectActionMenu';
import {AdminSubjectIconBadge} from './AdminSubjectBadges';

interface AdminSubjectsGridProps {
  subjects: SubjectListItem[];
  onToggleArchive: (subject: SubjectListItem) => void;
}

export function AdminSubjectsGrid({
  subjects,
  onToggleArchive,
}: AdminSubjectsGridProps) {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
      {subjects.map((subject) => (
        <article
          key={subject.id}
          className="flex flex-col justify-between rounded-card border border-border bg-surface p-5 shadow-card transition-colors duration-200 ease-out hover:border-brand/40"
        >
          <div>
            {/* Icon, Subject Name & Status */}
            <div className="flex items-start justify-between gap-3">
              <div className="flex min-w-0 items-center gap-3">
                <AdminSubjectIconBadge
                  icon={subject.icon}
                  tone={subject.tone}
                />
                <div className="min-w-0">
                  <h3 className="truncate type-h4 text-ink">{subject.name}</h3>
                </div>
              </div>

              <AdminLearningPathStatusBadge status={subject.status} />
            </div>

            {/* Derived Category Coverage Badges */}
            <div className="mt-3.5 flex flex-wrap items-center gap-1.5">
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
                  No categories mapped
                </span>
              )}
            </div>

            {/* Description */}
            <p className="mt-3 line-clamp-2 type-small text-ink-secondary">
              {subject.description}
            </p>
          </div>

          {/* Footer: Mapped Learning Path Count + Actions */}
          <div className="mt-5 flex items-center justify-between gap-3 border-t border-border pt-3.5">
            <div className="inline-flex items-center gap-2 type-small text-ink-secondary">
              <GitFork
                className="h-4 w-4 shrink-0 text-brand"
                strokeWidth={1.85}
                aria-hidden="true"
              />
              <span className="font-mono font-bold tabular-nums text-ink">
                {subject.learningPathCount}
              </span>
              <span className="type-caption text-ink-muted">
                {subject.learningPathCount === 1
                  ? 'Learning Path'
                  : 'Learning Paths'}
              </span>
            </div>

            <AdminSubjectActionMenu
              subject={subject}
              openUpward
              onToggleArchive={onToggleArchive}
            />
          </div>
        </article>
      ))}
    </div>
  );
}
