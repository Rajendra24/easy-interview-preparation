import {
  BookOpen,
  CheckCircle2,
  CircleDot,
  Clock,
  FolderTree,
  Lightbulb,
  MessageSquareText,
  Star,
  Tag,
} from 'lucide-react';
import {
  ESTIMATED_ANSWER_TIME_LABELS,
} from '@/data/adminReviewDetails';
import {
  PRACTICE_QUESTION_DIFFICULTY_LABELS,
  PRACTICE_QUESTION_TYPE_LABELS,
} from '@/data/adminPracticeQuestions';
import type {ContentStatus} from '@/types/adminCategoryForm';
import type {
  ResolvedHierarchyInfo,
  ReviewContentPreviewData,
  ReviewInterviewQuestionPreview,
  ReviewLessonPreview,
  ReviewPracticeQuestionPreview,
} from '@/types/adminReview';
import {AdminReviewCodeBlock} from './AdminReviewCodeBlock';

interface AdminReviewContentPreviewProps {
  preview: ReviewContentPreviewData;
}

const CONTENT_STATUS_LABELS: Record<ContentStatus, string> = {
  published: 'Published',
  draft: 'Draft',
  in_review: 'In Review',
  archived: 'Archived',
};

const DIFFICULTY_BADGE_CLASSES = {
  beginner: 'border-success/25 bg-success-bg text-success-text',
  intermediate: 'border-warning/30 bg-warning-soft text-warning-text',
  advanced: 'border-error/25 bg-error-bg text-error-text',
} as const;

function HierarchyPreviewBox({hierarchy}: {hierarchy: ResolvedHierarchyInfo}) {
  const levels = [
    {label: 'Category', value: hierarchy.categoryName},
    {label: 'Subcategory', value: hierarchy.subcategoryName},
    {label: 'Learning Path', value: hierarchy.learningPathName},
    {label: 'Subject', value: hierarchy.subjectName},
    {label: 'Section', value: hierarchy.sectionName},
    {label: 'Topic', value: hierarchy.topicName},
  ];

  return (
    <div className="rounded-card-compact border border-border bg-canvas/55 p-4">
      <div className="flex items-center gap-2 text-ink">
        <FolderTree className="h-4 w-4 shrink-0 text-brand" strokeWidth={2} aria-hidden="true" />
        <h5 className="type-small font-semibold">Learning Hierarchy</h5>
      </div>
      <dl className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
        {levels.map((level) => (
          <div
            key={level.label}
            className="rounded-control border border-border/80 bg-surface px-3 py-2"
          >
            <dt className="type-caption font-medium text-ink-muted">
              {level.label}
            </dt>
            <dd className="mt-0.5 truncate type-small font-semibold text-ink">
              {level.value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function LessonPreviewBody({preview}: {preview: ReviewLessonPreview}) {
  return (
    <div className="flex flex-col gap-5">
      {/* Sub-header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
        <div className="flex items-center gap-2">
          <BookOpen
            className="h-4 w-4 shrink-0 text-purple-700 dark:text-purple-300"
            strokeWidth={2}
            aria-hidden="true"
          />
          <h4 className="type-small font-bold text-ink">Lesson Content</h4>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded-pill border border-border bg-canvas px-2.5 py-0.5 font-mono type-caption font-medium text-ink-secondary">
            <Clock className="h-3 w-3 shrink-0" strokeWidth={2} aria-hidden="true" />
            <span>{preview.durationMinutes} min read</span>
          </span>
        </div>
      </div>

      {/* Main Title & Intro */}
      <div>
        <h3 className="type-h2 font-bold text-ink">{preview.title}</h3>
        <p className="mt-2 whitespace-pre-line type-body leading-relaxed text-ink-secondary">
          {preview.description}
        </p>
      </div>

      {/* Lesson Sections */}
      <div className="flex flex-col gap-5">
        {preview.sections.map((section) => (
          <section key={section.id} className="flex flex-col gap-3">
            <div className="rounded-control bg-subtle/80 px-3.5 py-2 dark:bg-subtle/60">
              <h5 className="type-h4 font-bold text-ink">{section.heading}</h5>
            </div>

            <p className="whitespace-pre-line type-small leading-relaxed text-ink">
              {section.explanation}
            </p>

            {section.codeExample && (
              <AdminReviewCodeBlock
                title={section.codeExample.title}
                language={section.codeExample.language}
                code={section.codeExample.code}
                expectedOutput={section.codeExample.expectedOutput}
              />
            )}
          </section>
        ))}
      </div>

      {/* Supporting Notes */}
      {preview.supportingNotes && (
        <div className="rounded-card-compact border border-warning/25 bg-warning-soft p-3.5">
          <div className="flex items-center gap-2 text-warning-text">
            <Lightbulb className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
            <span className="type-small font-semibold text-ink">
              Author Notes
            </span>
          </div>
          <p className="mt-1 whitespace-pre-line type-small text-ink-secondary">
            {preview.supportingNotes}
          </p>
        </div>
      )}

      <HierarchyPreviewBox hierarchy={preview.hierarchy} />
    </div>
  );
}

function PracticeQuestionPreviewBody({
  preview,
}: {
  preview: ReviewPracticeQuestionPreview;
}) {
  const letters = ['A', 'B', 'C', 'D', 'E', 'F'];

  return (
    <div className="flex flex-col gap-5">
      {/* Sub-header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
        <div className="flex items-center gap-2">
          <CircleDot
            className="h-4 w-4 shrink-0 text-brand"
            strokeWidth={2}
            aria-hidden="true"
          />
          <h4 className="type-small font-bold text-ink">
            Practice Question Content
          </h4>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-pill border border-brand/25 bg-brand-soft px-2.5 py-0.5 type-caption font-semibold text-brand">
            {PRACTICE_QUESTION_TYPE_LABELS[preview.questionType]}
          </span>
          <span
            className={`rounded-pill border px-2.5 py-0.5 type-caption font-semibold ${DIFFICULTY_BADGE_CLASSES[preview.difficulty]}`}
          >
            {PRACTICE_QUESTION_DIFFICULTY_LABELS[preview.difficulty]}
          </span>
          <span className="rounded-pill border border-border bg-canvas px-2.5 py-0.5 type-caption font-medium text-ink-secondary">
            Source Status: {CONTENT_STATUS_LABELS[preview.originalStatus]}
          </span>
        </div>
      </div>

      {/* Question Prompt / Statement */}
      <div className="rounded-card-compact border border-border bg-canvas/55 p-4">
        <p className="type-caption font-semibold uppercase tracking-wide text-ink-muted">
          {preview.questionType === 'true_false'
            ? 'Statement'
            : preview.questionType === 'coding'
              ? 'Coding Prompt'
              : 'Question Prompt'}
        </p>
        <p className="mt-1.5 whitespace-pre-line type-body font-medium leading-relaxed text-ink">
          {preview.questionText}
        </p>
      </div>

      {/* MCQ & Multiple Select Options */}
      {(preview.questionType === 'mcq' ||
        preview.questionType === 'multiple_select') &&
        preview.optionItems && (
          <div className="flex flex-col gap-2.5">
            <h5 className="type-small font-semibold text-ink">
              Answer Options &amp; Correct Key
            </h5>
            <ul className="flex flex-col gap-2">
              {preview.optionItems.map((option, idx) => (
                <li
                  key={option.id}
                  className={[
                    'flex items-start justify-between gap-3 rounded-control border px-3.5 py-2.5',
                    option.isCorrect
                      ? 'border-success/35 bg-success-bg'
                      : 'border-border bg-surface',
                  ].join(' ')}
                >
                  <div className="flex min-w-0 items-start gap-2.5">
                    <span
                      className={[
                        'inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-pill border font-mono type-caption font-bold',
                        option.isCorrect
                          ? 'border-success/40 bg-surface text-success-text'
                          : 'border-border bg-canvas text-ink-secondary',
                      ].join(' ')}
                    >
                      {letters[idx] ?? idx + 1}
                    </span>
                    <span className="pt-0.5 type-small text-ink">
                      {option.text}
                    </span>
                  </div>

                  {option.isCorrect && (
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-pill border border-success/30 bg-surface px-2.5 py-0.5 type-caption font-semibold text-success-text">
                      <CheckCircle2
                        className="h-3.5 w-3.5"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                      <span>Correct</span>
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}

      {/* True / False Answer */}
      {preview.questionType === 'true_false' && preview.trueFalseAnswer && (
        <div className="flex flex-col gap-2">
          <h5 className="type-small font-semibold text-ink">
            Correct Boolean Answer
          </h5>
          <div className="grid grid-cols-2 gap-3 sm:max-w-xs">
            {(['true', 'false'] as const).map((val) => {
              const isSelected = preview.trueFalseAnswer === val;
              return (
                <div
                  key={val}
                  className={[
                    'flex items-center justify-between rounded-control border px-3.5 py-2.5 type-small font-semibold',
                    isSelected
                      ? 'border-success/35 bg-success-bg text-success-text'
                      : 'border-border bg-surface text-ink-muted',
                  ].join(' ')}
                >
                  <span className="capitalize">{val}</span>
                  {isSelected && (
                    <CheckCircle2
                      className="h-4 w-4 shrink-0"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Coding Type */}
      {preview.questionType === 'coding' && (
        <div className="flex flex-col gap-4">
          {preview.starterCode && (
            <div>
              <h5 className="mb-2 type-small font-semibold text-ink">
                Starter Code Template
              </h5>
              <AdminReviewCodeBlock
                language={preview.programmingLanguage ?? 'typescript'}
                code={preview.starterCode}
              />
            </div>
          )}

          {preview.referenceSolution && (
            <div>
              <h5 className="mb-2 type-small font-semibold text-ink">
                Reference Solution
              </h5>
              <AdminReviewCodeBlock
                language={preview.programmingLanguage ?? 'typescript'}
                code={preview.referenceSolution}
              />
            </div>
          )}

          {preview.testCases && preview.testCases.length > 0 && (
            <div>
              <h5 className="mb-2 type-small font-semibold text-ink">
                Evaluation Test Cases
              </h5>
              <div className="overflow-x-auto rounded-control border border-border">
                <table className="w-full border-collapse text-left">
                  <thead>
                    <tr className="border-b border-border bg-canvas/75">
                      <th className="px-3 py-2 type-caption font-semibold text-ink">
                        Case
                      </th>
                      <th className="px-3 py-2 type-caption font-semibold text-ink">
                        Input
                      </th>
                      <th className="px-3 py-2 type-caption font-semibold text-ink">
                        Expected Output
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border font-mono type-caption">
                    {preview.testCases.map((tc, idx) => (
                      <tr key={tc.id} className="bg-surface">
                        <td className="px-3 py-2 text-ink-muted">#{idx + 1}</td>
                        <td className="px-3 py-2 text-ink">{tc.input}</td>
                        <td className="px-3 py-2 font-semibold text-success-text">
                          {tc.expectedOutput}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Output Based Type */}
      {preview.questionType === 'output_based' && preview.codeSnippet && (
        <AdminReviewCodeBlock
          title="Question Code Snippet"
          language={preview.programmingLanguage ?? 'sql'}
          code={preview.codeSnippet}
          expectedOutput={preview.expectedOutput}
        />
      )}

      {/* Explanation */}
      <div className="rounded-card-compact border border-info/25 bg-info-bg p-4">
        <div className="flex items-center gap-2 text-info-text">
          <Lightbulb className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
          <h5 className="type-small font-semibold">Reviewer Explanation Key</h5>
        </div>
        <p className="mt-1.5 whitespace-pre-line type-small leading-relaxed text-ink">
          {preview.explanation}
        </p>
      </div>

      <HierarchyPreviewBox hierarchy={preview.hierarchy} />
    </div>
  );
}

function InterviewQuestionPreviewBody({
  preview,
}: {
  preview: ReviewInterviewQuestionPreview;
}) {
  return (
    <div className="flex flex-col gap-5">
      {/* Sub-header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
        <div className="flex items-center gap-2">
          <MessageSquareText
            className="h-4 w-4 shrink-0 text-indigo-700 dark:text-indigo-300"
            strokeWidth={2}
            aria-hidden="true"
          />
          <h4 className="type-small font-bold text-ink">
            Interview Question Content
          </h4>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`rounded-pill border px-2.5 py-0.5 type-caption font-semibold ${DIFFICULTY_BADGE_CLASSES[preview.difficulty]}`}
          >
            {PRACTICE_QUESTION_DIFFICULTY_LABELS[preview.difficulty]}
          </span>
          <span className="inline-flex items-center gap-1 rounded-pill border border-border bg-canvas px-2.5 py-0.5 type-caption font-medium text-ink-secondary">
            <Clock className="h-3 w-3 shrink-0" strokeWidth={2} aria-hidden="true" />
            <span>
              Est. {ESTIMATED_ANSWER_TIME_LABELS[preview.estimatedAnswerTime]}
            </span>
          </span>
          {preview.isFeatured && (
            <span className="inline-flex items-center gap-1 rounded-pill border border-warning/30 bg-warning-soft px-2.5 py-0.5 type-caption font-semibold text-warning-text">
              <Star className="h-3 w-3 shrink-0" strokeWidth={2} aria-hidden="true" />
              <span>Featured</span>
            </span>
          )}
        </div>
      </div>

      {/* Question Text */}
      <div className="rounded-card-compact border border-border bg-canvas/55 p-4">
        <p className="type-caption font-semibold uppercase tracking-wide text-ink-muted">
          Interview Question
        </p>
        <h3 className="mt-1.5 type-h3 font-bold text-ink">
          {preview.questionText}
        </h3>
      </div>

      {/* Detailed Model Answer */}
      <div className="flex flex-col gap-3">
        <div className="rounded-control bg-subtle/80 px-3.5 py-2 dark:bg-subtle/60">
          <h5 className="type-small font-bold text-ink">
            Detailed Model Answer
          </h5>
        </div>
        <p className="whitespace-pre-line type-small leading-relaxed text-ink">
          {preview.detailedAnswer}
        </p>
      </div>

      {/* Supporting Code Illustration */}
      {preview.codeExample && (
        <AdminReviewCodeBlock
          title={preview.codeExample.title}
          language={preview.codeExample.language}
          code={preview.codeExample.code}
        />
      )}

      {/* Tags & Preparation Visibility Metadata */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="rounded-control border border-border bg-canvas/55 p-3.5">
          <p className="flex items-center gap-1.5 type-caption font-semibold text-ink-muted">
            <Tag className="h-3.5 w-3.5 shrink-0" strokeWidth={1.85} aria-hidden="true" />
            <span>Topic Tags</span>
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {preview.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-pill border border-border bg-surface px-2.5 py-0.5 type-caption font-medium text-ink"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="rounded-control border border-border bg-canvas/55 p-3.5">
          <p className="type-caption font-semibold text-ink-muted">
            Preparation Flags
          </p>
          <dl className="mt-2 flex flex-col gap-1.5 type-small">
            <div className="flex items-center justify-between gap-2">
              <dt className="text-ink-secondary">
                Include in Interview Preparation
              </dt>
              <dd className="font-semibold text-ink">
                {preview.includeInInterviewPreparation ? 'Yes' : 'No'}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-2">
              <dt className="text-ink-secondary">Source Status</dt>
              <dd className="font-semibold text-ink">
                {CONTENT_STATUS_LABELS[preview.originalStatus]}
              </dd>
            </div>
          </dl>
        </div>
      </div>

      <HierarchyPreviewBox hierarchy={preview.hierarchy} />
    </div>
  );
}

export function AdminReviewContentPreview({
  preview,
}: AdminReviewContentPreviewProps) {
  switch (preview.kind) {
    case 'lesson':
      return <LessonPreviewBody preview={preview} />;
    case 'practice_question':
      return <PracticeQuestionPreviewBody preview={preview} />;
    case 'interview_question':
      return <InterviewQuestionPreviewBody preview={preview} />;
  }
}
