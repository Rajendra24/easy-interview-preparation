'use client';

import {useEffect} from 'react';
import {
  AlertTriangle,
  BookOpen,
  Calendar,
  Info,
  MessageSquareText,
  Pencil,
  Tag,
  X,
} from 'lucide-react';
import {AdminLearningPathStatusBadge} from '@/components/admin/learning-paths/AdminLearningPathBadges';
import {PracticeQuestionDifficultyBadge} from '@/components/admin/questions/AdminPracticeQuestionBadges';
import {Button} from '@/components/ui/Button';
import {ButtonLink} from '@/components/ui/ButtonLink';
import type {ResolvedInterviewQuestion} from '@/types/adminInterviewQuestions';

interface AdminInterviewQuestionDetailModalProps {
  question: ResolvedInterviewQuestion | null;
  onClose: () => void;
}

export function AdminInterviewQuestionDetailModal({
  question,
  onClose,
}: AdminInterviewQuestionDetailModalProps) {
  useEffect(() => {
    if (!question) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [question, onClose]);

  if (!question) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="interview-question-detail-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/45 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-card border border-border bg-surface p-5 shadow-card sm:p-6"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="mb-4 flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-pill border border-info/25 bg-info-bg px-3 py-1 type-caption font-semibold text-info-text">
            <Info className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
            <span>Interview Question Preview (UI Demo — Read-Only)</span>
          </span>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close interview question preview"
            className="inline-flex h-8 w-8 items-center justify-center rounded-control text-ink-muted transition-colors hover:bg-subtle hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
          >
            <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </button>
        </div>

        {/* Metadata Badges */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-pill border border-brand/20 bg-brand-soft/75 px-2.5 py-0.5 type-caption font-semibold text-brand">
            <MessageSquareText
              className="h-3.5 w-3.5 shrink-0"
              strokeWidth={1.85}
              aria-hidden="true"
            />
            <span>{question.subjectName}</span>
          </span>
          <PracticeQuestionDifficultyBadge difficulty={question.difficulty} />
          <AdminLearningPathStatusBadge status={question.status} />
          <span className="font-mono type-caption text-ink-muted">
            ID: {question.id}
          </span>
        </div>

        {/* Full Interview Question Text */}
        <h3
          id="interview-question-detail-title"
          className="mt-4 type-h3 font-bold leading-snug text-ink"
        >
          {question.questionText}
        </h3>

        {/* Content Hierarchy */}
        <div className="mt-4 rounded-card-compact border border-border bg-canvas/60 p-3.5 dark:bg-subtle/25">
          <p className="type-caption font-semibold text-ink-secondary">
            Content Hierarchy
          </p>
          <p className="mt-1 flex flex-wrap items-center gap-1.5 type-small text-ink">
            <BookOpen
              className="h-4 w-4 shrink-0 text-brand"
              strokeWidth={1.85}
              aria-hidden="true"
            />
            <span>{question.categoryName}</span>
            <span className="text-ink-muted">&gt;</span>
            <span>{question.subcategoryName}</span>
            <span className="text-ink-muted">&gt;</span>
            <span>{question.learningPathName}</span>
            <span className="text-ink-muted">&gt;</span>
            <span className="font-semibold text-brand">
              {question.subjectName}
            </span>
            {question.sectionName && (
              <>
                <span className="text-ink-muted">&gt;</span>
                <span>{question.sectionName}</span>
              </>
            )}
            {question.topicName && (
              <>
                <span className="text-ink-muted">&gt;</span>
                <span>{question.topicName}</span>
              </>
            )}
          </p>
        </div>

        {/* Conceptual Interview Answer & Explanation */}
        {question.answer && (
          <div className="mt-4 rounded-card-compact border border-success/25 bg-success-bg/60 p-4">
            <p className="type-caption font-semibold text-success-text">
              Model Interview Answer &amp; Explanation
            </p>
            <p className="mt-1.5 type-small leading-relaxed text-ink">
              {question.answer}
            </p>
          </div>
        )}

        {/* Tags */}
        {question.tags && question.tags.length > 0 && (
          <div className="mt-4">
            <p className="inline-flex items-center gap-1.5 type-caption font-semibold text-ink-secondary">
              <Tag className="h-3.5 w-3.5" strokeWidth={1.85} aria-hidden="true" />
              <span>Related Topics &amp; Tags</span>
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              {question.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center rounded-pill border border-border bg-subtle px-2.5 py-0.5 type-caption font-medium text-ink-secondary"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Timestamps */}
        <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-border pt-3.5 type-caption text-ink-secondary">
          <span className="inline-flex items-center gap-1.5 font-mono tabular-nums">
            <Calendar
              className="h-3.5 w-3.5 text-ink-muted"
              strokeWidth={1.85}
              aria-hidden="true"
            />
            <span>Last Updated: {question.updatedAt}</span>
          </span>
        </div>

        {/* Footer */}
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
            href={`/admin/interviews/${question.id}`}
            variant="primary"
            size="md"
            leftIcon={
              <Pencil className="h-4 w-4" strokeWidth={1.85} aria-hidden="true" />
            }
            className="w-full sm:w-auto"
          >
            Edit Question
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}

interface AdminInterviewQuestionConfirmModalProps {
  open: boolean;
  title: string;
  description: string;
  confirmLabel: string;
  onCancel: () => void;
  onConfirm: () => void;
}

export function AdminInterviewQuestionConfirmModal({
  open,
  title,
  description,
  confirmLabel,
  onCancel,
  onConfirm,
}: AdminInterviewQuestionConfirmModalProps) {
  useEffect(() => {
    if (!open) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') onCancel();
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [open, onCancel]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="interview-question-confirm-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/45 p-4 backdrop-blur-xs"
      onClick={onCancel}
    >
      <div
        className="w-full max-w-md rounded-card border border-border bg-surface p-5 shadow-card sm:p-6"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start gap-3">
          <span
            aria-hidden="true"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-card-compact bg-warning-soft text-warning-text"
          >
            <AlertTriangle className="h-5 w-5" strokeWidth={2} />
          </span>
          <div className="min-w-0">
            <h3
              id="interview-question-confirm-title"
              className="type-h4 font-bold text-ink"
            >
              {title}
            </h3>
            <p className="mt-1.5 type-small leading-relaxed text-ink-secondary">
              {description}
            </p>
          </div>
        </div>

        <div className="mt-5 flex flex-col-reverse gap-2.5 border-t border-border pt-4 sm:flex-row sm:items-center sm:justify-end">
          <Button
            type="button"
            variant="secondary"
            size="md"
            onClick={onCancel}
            className="w-full sm:w-auto"
          >
            Cancel
          </Button>
          <Button
            type="button"
            variant="primary"
            size="md"
            onClick={onConfirm}
            className="w-full sm:w-auto"
          >
            {confirmLabel}
          </Button>
        </div>
      </div>
    </div>
  );
}
