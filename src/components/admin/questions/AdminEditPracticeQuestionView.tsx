'use client';

import Link from 'next/link';
import {useState} from 'react';
import {ChevronRight, FileX} from 'lucide-react';
import {EmptyStateCard} from '@/components/ui/EmptyStateCard';
import {buildEditPracticeQuestionForm} from '@/data/adminPracticeQuestions';
import type {
  EditPracticeQuestionFormData,
  ResolvedPracticeQuestion,
} from '@/types/adminPracticeQuestions';
import {AdminEditPracticeQuestionForm} from './AdminEditPracticeQuestionForm';
import {AdminEditPracticeQuestionInfoPanels} from './AdminEditPracticeQuestionInfoPanels';
import {
  clonePracticeQuestionFormData,
  formatDemoUpdatedTimestamp,
} from './editPracticeQuestionUtils';

interface AdminEditPracticeQuestionViewProps {
  record: ResolvedPracticeQuestion | null;
}

function AdminEditPracticeQuestionContent({
  record,
}: {
  record: ResolvedPracticeQuestion;
}) {
  const [savedRecord, setSavedRecord] =
    useState<ResolvedPracticeQuestion>(record);
  const [baselineValues, setBaselineValues] =
    useState<EditPracticeQuestionFormData>(() =>
      buildEditPracticeQuestionForm(record),
    );
  const [formData, setFormData] = useState<EditPracticeQuestionFormData>(() =>
    clonePracticeQuestionFormData(buildEditPracticeQuestionForm(record)),
  );

  function handleValidatedUpdate(validatedData: EditPracticeQuestionFormData) {
    // Refresh only local saved metadata snapshot after explicit Update confirmation;
    // preserves stable record ID and original createdAt timestamp.
    setSavedRecord((prev) => ({
      ...prev,
      learningPathId: validatedData.learningPathId,
      subjectId: validatedData.subjectId,
      sectionId: validatedData.sectionId || undefined,
      topicId: validatedData.topicId || undefined,
      questionType: validatedData.questionType,
      difficulty: validatedData.difficulty,
      status: validatedData.status,
      questionText: validatedData.questionText.trim(),
      explanation: validatedData.explanation.trim() || undefined,
      updatedAt: formatDemoUpdatedTimestamp(),
    }));
    setBaselineValues(clonePracticeQuestionFormData(validatedData));
  }

  return (
    <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
      {/* Left Column: 4-Section Edit Form + Actions */}
      <AdminEditPracticeQuestionForm
        formData={formData}
        baselineValues={baselineValues}
        onFormDataChange={setFormData}
        onValidatedUpdate={handleValidatedUpdate}
      />

      {/* Right Column: Question Information, Live Question Preview, Question Type Guide & Quick Notes */}
      <aside
        aria-label="Question information, live question preview, type guide and quick notes"
        className="lg:col-span-4"
      >
        <AdminEditPracticeQuestionInfoPanels
          savedRecord={savedRecord}
          formData={formData}
        />
      </aside>
    </div>
  );
}

export function AdminEditPracticeQuestionView({
  record,
}: AdminEditPracticeQuestionViewProps) {
  return (
    <div className="flex flex-col gap-6">
      {/* Breadcrumb & Page Header */}
      <div>
        <nav
          aria-label="Breadcrumb"
          className="mb-2 flex items-center gap-1.5 type-small"
        >
          <Link
            href="/admin/questions"
            className="rounded-sm font-medium text-ink-secondary transition-colors duration-150 ease-out hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
          >
            Practice Questions
          </Link>
          <ChevronRight
            className="h-4 w-4 shrink-0 text-ink-muted"
            strokeWidth={1.75}
            aria-hidden="true"
          />
          <span className="font-semibold text-ink" aria-current="page">
            Edit Practice Question
          </span>
        </nav>

        <h2 className="type-h1 text-ink">Edit Practice Question</h2>
        <p className="mt-1 type-small text-ink-secondary">
          Update question details, answers and explanation.
        </p>
      </div>

      {!record ? (
        <EmptyStateCard
          variant="card"
          icon={<FileX className="h-icon-md w-icon-md" strokeWidth={1.75} />}
          title="Question Not Found"
          description="The requested practice question could not be found."
          actionLabel="Back to Questions"
          actionHref="/admin/questions"
        />
      ) : (
        <AdminEditPracticeQuestionContent key={record.id} record={record} />
      )}
    </div>
  );
}
