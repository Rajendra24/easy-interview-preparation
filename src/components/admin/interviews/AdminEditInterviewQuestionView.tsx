'use client';

import Link from 'next/link';
import {useRouter} from 'next/navigation';
import {useCallback, useEffect, useMemo, useState, type MouseEvent} from 'react';
import {AlertTriangle, ChevronRight, FileX} from 'lucide-react';
import {Button} from '@/components/ui/Button';
import {EmptyStateCard} from '@/components/ui/EmptyStateCard';
import {buildEditInterviewQuestionForm} from '@/data/adminInterviewQuestions';
import type {
  AddInterviewQuestionFormData,
  ResolvedInterviewQuestion,
} from '@/types/adminInterviewQuestions';
import {AdminEditInterviewQuestionForm} from './AdminEditInterviewQuestionForm';
import {AdminEditInterviewQuestionInfoPanels} from './AdminEditInterviewQuestionInfoPanels';
import {
  cloneInterviewQuestionFormData,
  formatInterviewDemoUpdatedTimestamp,
  hasInterviewQuestionFormChanged,
} from './editInterviewQuestionUtils';

interface AdminEditInterviewQuestionViewProps {
  record: ResolvedInterviewQuestion | null;
}

interface UnsavedChangesModalProps {
  open: boolean;
  onContinueEditing: () => void;
  onDiscardChanges: () => void;
}

function UnsavedChangesConfirmModal({
  open,
  onContinueEditing,
  onDiscardChanges,
}: UnsavedChangesModalProps) {
  useEffect(() => {
    if (!open) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onContinueEditing();
      }
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [open, onContinueEditing]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="interview-discard-changes-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/45 p-4 backdrop-blur-xs"
      onClick={onContinueEditing}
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
              id="interview-discard-changes-title"
              className="type-h4 font-bold text-ink"
            >
              Discard Unsaved Changes?
            </h3>
            <p className="mt-1.5 type-small leading-relaxed text-ink-secondary">
              You have unsaved changes. Are you sure you want to leave this
              page?
            </p>
          </div>
        </div>

        <div className="mt-5 flex flex-col-reverse gap-2.5 border-t border-border pt-4 sm:flex-row sm:items-center sm:justify-end">
          <Button
            type="button"
            variant="secondary"
            size="md"
            onClick={onContinueEditing}
            className="w-full sm:w-auto"
          >
            Continue Editing
          </Button>
          <Button
            type="button"
            variant="primary"
            size="md"
            onClick={onDiscardChanges}
            className="w-full sm:w-auto"
          >
            Discard Changes
          </Button>
        </div>
      </div>
    </div>
  );
}

function AdminEditInterviewQuestionContent({
  record,
}: {
  record: ResolvedInterviewQuestion;
}) {
  const router = useRouter();
  const [savedRecord, setSavedRecord] =
    useState<ResolvedInterviewQuestion>(record);
  const [baselineValues, setBaselineValues] =
    useState<AddInterviewQuestionFormData>(() =>
      buildEditInterviewQuestionForm(record),
    );
  const [formData, setFormData] = useState<AddInterviewQuestionFormData>(() =>
    cloneInterviewQuestionFormData(buildEditInterviewQuestionForm(record)),
  );
  const [pendingHref, setPendingHref] = useState<string | null>(null);

  const hasUnsavedChanges = useMemo(
    () => hasInterviewQuestionFormChanged(formData, baselineValues),
    [formData, baselineValues],
  );

  // Warn on browser refresh/tab close when unsaved edits exist
  useEffect(() => {
    if (!hasUnsavedChanges) return;
    function handleBeforeUnload(event: BeforeUnloadEvent) {
      event.preventDefault();
      event.returnValue = '';
    }
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [hasUnsavedChanges]);

  const handleRequestNavigate = useCallback(
    (href: string) => {
      if (hasUnsavedChanges) {
        setPendingHref(href);
        return;
      }
      router.push(href);
    },
    [hasUnsavedChanges, router],
  );

  function handleBreadcrumbClick(event: MouseEvent<HTMLAnchorElement>) {
    if (hasUnsavedChanges) {
      event.preventDefault();
      setPendingHref('/admin/interviews');
    }
  }

  function handleValidatedUpdate(validatedData: AddInterviewQuestionFormData) {
    // Update only the local saved metadata snapshot after explicit Update validation;
    // preserves stable record ID and original createdAt timestamp, updating only updatedAt.
    setSavedRecord((prev) => ({
      ...prev,
      learningPathId: validatedData.learningPathId,
      subjectId: validatedData.subjectId,
      sectionId: validatedData.sectionId || undefined,
      topicId: validatedData.topicId || undefined,
      difficulty: validatedData.difficulty,
      status: validatedData.status,
      questionText: validatedData.questionText.trim(),
      answer: validatedData.answer,
      tags: [...validatedData.tags],
      estimatedAnswerTime: validatedData.estimatedAnswerTime,
      includeInInterviewPreparation:
        validatedData.includeInInterviewPreparation,
      isFeatured: validatedData.isFeatured,
      updatedAt: formatInterviewDemoUpdatedTimestamp(),
    }));
    setBaselineValues(cloneInterviewQuestionFormData(validatedData));
  }

  function handleConfirmDiscard() {
    const targetHref = pendingHref ?? '/admin/interviews';
    setPendingHref(null);
    router.push(targetHref);
  }

  return (
    <>
      {/* Breadcrumb & Page Header */}
      <div>
        <nav
          aria-label="Breadcrumb"
          className="mb-2 flex items-center gap-1.5 type-small"
        >
          <Link
            href="/admin/interviews"
            onClick={handleBreadcrumbClick}
            className="rounded-sm font-medium text-ink-secondary transition-colors duration-150 ease-out hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
          >
            Interview Questions
          </Link>
          <ChevronRight
            className="h-4 w-4 shrink-0 text-ink-muted"
            strokeWidth={1.75}
            aria-hidden="true"
          />
          <span className="font-semibold text-ink" aria-current="page">
            Edit Interview Question
          </span>
        </nav>

        <h2 className="type-h1 text-ink">Edit Interview Question</h2>
        <p className="mt-1 type-small text-ink-secondary">
          Update question details, answer and interview preparation settings.
        </p>
      </div>

      {/* Responsive Two-Column Layout */}
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        {/* Left Column: 4-Section Edit Form + Actions */}
        <AdminEditInterviewQuestionForm
          formData={formData}
          hasUnsavedChanges={hasUnsavedChanges}
          onFormDataChange={setFormData}
          onValidatedUpdate={handleValidatedUpdate}
          onRequestNavigate={handleRequestNavigate}
        />

        {/* Right Column: Question Information, Live Preview, Question Type Info & Quick Notes */}
        <aside
          aria-label="Question information, live preview, type info and quick notes"
          className="lg:col-span-4"
        >
          <AdminEditInterviewQuestionInfoPanels
            savedRecord={savedRecord}
            formData={formData}
          />
        </aside>
      </div>

      {/* Unsaved Changes Confirmation Dialog */}
      <UnsavedChangesConfirmModal
        open={pendingHref !== null}
        onContinueEditing={() => setPendingHref(null)}
        onDiscardChanges={handleConfirmDiscard}
      />
    </>
  );
}

export function AdminEditInterviewQuestionView({
  record,
}: AdminEditInterviewQuestionViewProps) {
  if (!record) {
    return (
      <div className="flex flex-col gap-6">
        <div>
          <nav
            aria-label="Breadcrumb"
            className="mb-2 flex items-center gap-1.5 type-small"
          >
            <Link
              href="/admin/interviews"
              className="rounded-sm font-medium text-ink-secondary transition-colors duration-150 ease-out hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
            >
              Interview Questions
            </Link>
            <ChevronRight
              className="h-4 w-4 shrink-0 text-ink-muted"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <span className="font-semibold text-ink" aria-current="page">
              Edit Interview Question
            </span>
          </nav>

          <h2 className="type-h1 text-ink">Edit Interview Question</h2>
          <p className="mt-1 type-small text-ink-secondary">
            Update question details, answer and interview preparation settings.
          </p>
        </div>

        <EmptyStateCard
          variant="card"
          icon={<FileX className="h-icon-md w-icon-md" strokeWidth={1.75} />}
          title="Interview Question Not Found"
          description="The interview question you are trying to edit could not be found."
          actionLabel="Back to Interview Questions"
          actionHref="/admin/interviews"
        />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <AdminEditInterviewQuestionContent key={record.id} record={record} />
    </div>
  );
}
