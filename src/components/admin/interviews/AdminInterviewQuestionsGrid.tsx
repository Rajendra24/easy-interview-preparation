'use client';

import {BookOpen, Calendar} from 'lucide-react';
import {AdminLearningPathStatusBadge} from '@/components/admin/learning-paths/AdminLearningPathBadges';
import {PracticeQuestionDifficultyBadge} from '@/components/admin/questions/AdminPracticeQuestionBadges';
import type {ContentStatus} from '@/types/adminCategoryForm';
import type {ResolvedInterviewQuestion} from '@/types/adminInterviewQuestions';
import {AdminInterviewQuestionActionMenu} from './AdminInterviewQuestionActionMenu';

interface AdminInterviewQuestionsGridProps {
  questions: ResolvedInterviewQuestion[];
  selectedIds: Set<string>;
  onToggleRowSelection: (questionId: string) => void;
  openMenuId: string | null;
  onOpenMenuChange: (questionId: string | null) => void;
  onViewDetails: (question: ResolvedInterviewQuestion) => void;
  onChangeStatus: (
    question: ResolvedInterviewQuestion,
    nextStatus: ContentStatus,
  ) => void;
  onRequestArchiveToggle: (question: ResolvedInterviewQuestion) => void;
}

export function AdminInterviewQuestionsGrid({
  questions,
  selectedIds,
  onToggleRowSelection,
  openMenuId,
  onOpenMenuChange,
  onViewDetails,
  onChangeStatus,
  onRequestArchiveToggle,
}: AdminInterviewQuestionsGridProps) {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
      {questions.map((question) => {
        const isSelected = selectedIds.has(question.id);

        return (
          <article
            key={question.id}
            className={[
              'flex flex-col justify-between rounded-card border bg-surface p-5 shadow-card transition-colors duration-200 ease-out',
              isSelected
                ? 'border-brand/50 bg-brand-soft/30'
                : 'border-border hover:border-brand/40',
            ].join(' ')}
          >
            <div>
              {/* Top Row: Selection Checkbox, Subject Chip, Status Badge */}
              <div className="flex items-start justify-between gap-2.5">
                <div className="flex min-w-0 items-center gap-2">
                  <input
                    type="checkbox"
                    checked={isSelected}
                    onChange={() => onToggleRowSelection(question.id)}
                    aria-label={`Select interview question ${question.id}`}
                    className="h-4 w-4 shrink-0 rounded-sm border-border accent-brand cursor-pointer"
                  />
                  <span className="inline-flex min-w-0 items-center gap-1.5 rounded-pill border border-brand/20 bg-brand-soft/75 px-2.5 py-0.5 type-caption font-semibold text-brand">
                    <BookOpen
                      className="h-3.5 w-3.5 shrink-0"
                      strokeWidth={1.85}
                      aria-hidden="true"
                    />
                    <span className="truncate">{question.subjectName}</span>
                  </span>
                </div>

                <AdminLearningPathStatusBadge status={question.status} />
              </div>

              {/* Interview Question Text */}
              <button
                type="button"
                onClick={() => onViewDetails(question)}
                title={question.questionText}
                className="mt-3.5 block w-full text-left type-small font-semibold leading-snug text-ink line-clamp-2 transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
              >
                {question.questionText}
              </button>

              {/* Difficulty & Context */}
              <div className="mt-3.5 flex flex-wrap items-center gap-2">
                <PracticeQuestionDifficultyBadge
                  difficulty={question.difficulty}
                />
                <span className="truncate type-caption text-ink-muted">
                  {question.learningPathName}
                  {question.topicName ? ` • ${question.topicName}` : ''}
                </span>
              </div>
            </div>

            {/* Footer: Last Updated & Actions */}
            <div className="mt-4 flex items-center justify-between gap-2 border-t border-border pt-3.5">
              <span className="inline-flex min-w-0 items-center gap-1.5 font-mono type-caption tabular-nums text-ink-muted">
                <Calendar
                  className="h-3.5 w-3.5 shrink-0"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span className="truncate">{question.updatedAt}</span>
              </span>

              <AdminInterviewQuestionActionMenu
                question={question}
                isOpen={openMenuId === question.id}
                onToggleOpen={onOpenMenuChange}
                openUpward
                onViewDetails={onViewDetails}
                onChangeStatus={onChangeStatus}
                onRequestArchiveToggle={onRequestArchiveToggle}
              />
            </div>
          </article>
        );
      })}
    </div>
  );
}
