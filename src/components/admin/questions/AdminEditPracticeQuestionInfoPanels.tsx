'use client';

import {useState} from 'react';
import {
  BarChart3,
  Calendar,
  Check,
  CheckCircle2,
  CheckSquare,
  Circle,
  CircleDot,
  Code2,
  Eye,
  EyeOff,
  HelpCircle,
  Info,
  Lightbulb,
  Monitor,
  RefreshCw,
  SlidersHorizontal,
  Square,
  ToggleLeft,
} from 'lucide-react';
import {AdminLearningPathStatusBadge} from '@/components/admin/learning-paths/AdminLearningPathBadges';
import {DashboardCard} from '@/components/ui/DashboardCard';
import {
  ADMIN_QUESTION_EDIT_QUICK_NOTES,
  ADMIN_QUESTION_PROGRAMMING_LANGUAGES,
  ADMIN_QUESTION_TYPE_GUIDE_ITEMS,
  PRACTICE_QUESTION_FORM_TYPE_LABELS,
} from '@/data/adminPracticeQuestions';
import type {
  EditPracticeQuestionFormData,
  PracticeQuestionType,
  ResolvedPracticeQuestion,
} from '@/types/adminPracticeQuestions';
import {
  PracticeQuestionDifficultyBadge,
  PracticeQuestionTypeBadge,
} from './AdminPracticeQuestionBadges';

interface AdminEditPracticeQuestionInfoPanelsProps {
  savedRecord: ResolvedPracticeQuestion;
  formData: EditPracticeQuestionFormData;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'] as const;

const TYPE_GUIDE_ICONS: Record<
  PracticeQuestionType,
  {Icon: typeof CircleDot; badgeClass: string}
> = {
  mcq: {
    Icon: CircleDot,
    badgeClass: 'bg-brand-soft text-brand',
  },
  multiple_select: {
    Icon: CheckSquare,
    badgeClass: 'bg-secondary-soft text-brand-secondary-text',
  },
  true_false: {
    Icon: ToggleLeft,
    badgeClass: 'bg-info-bg text-info-text',
  },
  coding: {
    Icon: Code2,
    badgeClass: 'bg-secondary-soft text-brand-secondary-text',
  },
  output_based: {
    Icon: Monitor,
    badgeClass: 'bg-brand-soft text-brand',
  },
};

function resolveLanguageLabel(langId: string): string {
  return (
    ADMIN_QUESTION_PROGRAMMING_LANGUAGES.find((item) => item.value === langId)
      ?.label ?? langId
  );
}

export function AdminEditPracticeQuestionInfoPanels({
  savedRecord,
  formData,
}: AdminEditPracticeQuestionInfoPanelsProps) {
  // Admin-only answer key toggle: OFF by default so learner preview never leaks answers unintentionally
  const [showAnswerKey, setShowAnswerKey] = useState(false);

  const displayQuestionText =
    formData.questionText.trim() || 'Your question will appear here...';
  const isPlaceholderQuestion = formData.questionText.trim().length === 0;

  return (
    <div className="flex flex-col gap-5">
      {/* 1. Question Information (Saved Record Metadata — never mutates on unsaved form edits) */}
      <DashboardCard>
        <div className="flex items-center gap-2.5">
          <span aria-hidden="true" className="inline-flex shrink-0 text-brand">
            <Info className="h-icon-md w-icon-md" strokeWidth={1.85} />
          </span>
          <h2 className="type-h4 text-ink">Question Information</h2>
        </div>

        <dl className="mt-4 flex flex-col gap-3 border-t border-border pt-4">
          <div className="flex items-center justify-between gap-3">
            <dt className="inline-flex items-center gap-2 type-caption font-medium text-ink-secondary">
              <SlidersHorizontal
                className="h-4 w-4 shrink-0 text-ink-muted"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span>Current Status</span>
            </dt>
            <dd className="shrink-0">
              <AdminLearningPathStatusBadge status={savedRecord.status} />
            </dd>
          </div>

          <div className="flex items-center justify-between gap-3">
            <dt className="inline-flex items-center gap-2 type-caption font-medium text-ink-secondary">
              <Code2
                className="h-4 w-4 shrink-0 text-ink-muted"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span>Question Type</span>
            </dt>
            <dd className="min-w-0">
              <span className="inline-flex items-center gap-1.5 rounded-pill border border-brand/25 bg-brand-soft px-2.5 py-0.5 type-caption font-semibold text-brand whitespace-nowrap">
                <HelpCircle
                  className="h-3.5 w-3.5 shrink-0"
                  strokeWidth={2}
                  aria-hidden="true"
                />
                <span>
                  {PRACTICE_QUESTION_FORM_TYPE_LABELS[savedRecord.questionType]}
                </span>
              </span>
            </dd>
          </div>

          <div className="flex items-center justify-between gap-3">
            <dt className="inline-flex items-center gap-2 type-caption font-medium text-ink-secondary">
              <BarChart3
                className="h-4 w-4 shrink-0 text-ink-muted"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span>Difficulty Level</span>
            </dt>
            <dd className="shrink-0">
              <PracticeQuestionDifficultyBadge
                difficulty={savedRecord.difficulty}
              />
            </dd>
          </div>

          <div className="flex items-center justify-between gap-3">
            <dt className="inline-flex items-center gap-2 type-caption font-medium text-ink-secondary">
              <Calendar
                className="h-4 w-4 shrink-0 text-ink-muted"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span>Created At</span>
            </dt>
            <dd className="text-right font-mono type-caption font-semibold tabular-nums text-ink">
              {savedRecord.createdAt ?? '—'}
            </dd>
          </div>

          <div className="flex items-center justify-between gap-3">
            <dt className="inline-flex items-center gap-2 type-caption font-medium text-ink-secondary">
              <RefreshCw
                className="h-4 w-4 shrink-0 text-ink-muted"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span>Last Updated</span>
            </dt>
            <dd className="text-right font-mono type-caption font-semibold tabular-nums text-ink">
              {savedRecord.updatedAt ?? '—'}
            </dd>
          </div>
        </dl>
      </DashboardCard>

      {/* 2. Live Question Preview */}
      <DashboardCard>
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span aria-hidden="true" className="inline-flex shrink-0 text-brand">
              <Eye className="h-icon-md w-icon-md" strokeWidth={1.85} />
            </span>
            <h2 className="type-h4 text-ink">Live Question Preview</h2>
          </div>

          <button
            type="button"
            onClick={() => setShowAnswerKey((prev) => !prev)}
            aria-pressed={showAnswerKey}
            className="inline-flex items-center gap-1.5 rounded-control border border-border bg-canvas/70 px-2.5 py-1 type-caption font-semibold text-ink-secondary transition-colors hover:border-brand/40 hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
          >
            {showAnswerKey ? (
              <EyeOff className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
            ) : (
              <Eye className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
            )}
            <span>{showAnswerKey ? 'Hide Key' : 'Answer Key'}</span>
          </button>
        </div>

        {/* Preview Container */}
        <div className="mt-4 rounded-card-compact border border-brand/15 bg-brand-soft/35 p-4 dark:bg-subtle/30">
          {/* Live Dynamic Badges */}
          <div className="flex flex-wrap items-center gap-2">
            <PracticeQuestionTypeBadge type={formData.questionType} />
            <PracticeQuestionDifficultyBadge difficulty={formData.difficulty} />
            <AdminLearningPathStatusBadge status={formData.status} />
          </div>

          {/* Question Statement */}
          <p
            className={[
              'mt-3.5 whitespace-pre-wrap type-small leading-relaxed',
              isPlaceholderQuestion
                ? 'font-semibold text-ink-secondary'
                : 'font-semibold text-ink',
            ].join(' ')}
          >
            Q. {displayQuestionText}
          </p>

          {/* MCQ Preview */}
          {formData.questionType === 'mcq' && (
            <ul className="mt-3.5 flex flex-col gap-2">
              {formData.mcqOptions.map((option, index) => {
                const letter = OPTION_LETTERS[index] ?? String(index + 1);
                const text = option.text.trim() || `Option ${letter}`;
                const revealCorrect = showAnswerKey && option.isCorrect;

                return (
                  <li
                    key={option.id}
                    className={[
                      'flex items-start gap-2.5 rounded-control border px-3 py-2 type-small transition-colors',
                      revealCorrect
                        ? 'border-success/40 bg-success-bg/80 text-ink'
                        : 'border-transparent bg-surface/65 text-ink-secondary dark:bg-surface/40',
                    ].join(' ')}
                  >
                    {revealCorrect ? (
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-success-text"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                    ) : (
                      <Circle
                        className="mt-0.5 h-4 w-4 shrink-0 text-ink-muted"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    )}
                    <span className="min-w-0 flex-1 break-words">
                      <span className="font-semibold text-ink">{letter}.</span>{' '}
                      <span className={option.text.trim() ? 'text-ink' : ''}>
                        {text}
                      </span>
                    </span>
                  </li>
                );
              })}
            </ul>
          )}

          {/* Multiple Select Preview */}
          {formData.questionType === 'multiple_select' && (
            <ul className="mt-3.5 flex flex-col gap-2">
              {formData.multiSelectOptions.map((option, index) => {
                const letter = OPTION_LETTERS[index] ?? String(index + 1);
                const text = option.text.trim() || `Option ${letter}`;
                const revealCorrect = showAnswerKey && option.isCorrect;

                return (
                  <li
                    key={option.id}
                    className={[
                      'flex items-start gap-2.5 rounded-control border px-3 py-2 type-small transition-colors',
                      revealCorrect
                        ? 'border-success/40 bg-success-bg/80 text-ink'
                        : 'border-transparent bg-surface/65 text-ink-secondary dark:bg-surface/40',
                    ].join(' ')}
                  >
                    {revealCorrect ? (
                      <CheckSquare
                        className="mt-0.5 h-4 w-4 shrink-0 text-success-text"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                    ) : (
                      <Square
                        className="mt-0.5 h-4 w-4 shrink-0 text-ink-muted"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    )}
                    <span className="min-w-0 flex-1 break-words">
                      <span className="font-semibold text-ink">{letter}.</span>{' '}
                      <span className={option.text.trim() ? 'text-ink' : ''}>
                        {text}
                      </span>
                    </span>
                  </li>
                );
              })}
            </ul>
          )}

          {/* True / False Preview */}
          {formData.questionType === 'true_false' && (
            <ul className="mt-3.5 flex flex-col gap-2">
              {(['true', 'false'] as const).map((choice) => {
                const label = choice === 'true' ? 'True' : 'False';
                const revealCorrect =
                  showAnswerKey && formData.trueFalseAnswer === choice;

                return (
                  <li
                    key={choice}
                    className={[
                      'flex items-center gap-2.5 rounded-control border px-3 py-2 type-small transition-colors',
                      revealCorrect
                        ? 'border-success/40 bg-success-bg/80 font-semibold text-ink'
                        : 'border-transparent bg-surface/65 text-ink dark:bg-surface/40',
                    ].join(' ')}
                  >
                    {revealCorrect ? (
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-success-text"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                    ) : (
                      <Circle
                        className="h-4 w-4 shrink-0 text-ink-muted"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    )}
                    <span>{label}</span>
                  </li>
                );
              })}
            </ul>
          )}

          {/* Coding Preview */}
          {formData.questionType === 'coding' && (
            <div className="mt-3.5 flex flex-col gap-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-pill border border-border bg-surface px-2.5 py-0.5 font-mono type-caption font-semibold text-ink">
                  <Code2
                    className="h-3.5 w-3.5 text-brand"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                  <span>{resolveLanguageLabel(formData.codingLanguage)}</span>
                </span>
                {formData.testCases.length > 0 && (
                  <span className="type-caption text-ink-muted">
                    {formData.testCases.length}{' '}
                    {formData.testCases.length === 1
                      ? 'test case'
                      : 'test cases'}
                  </span>
                )}
              </div>

              <pre className="max-h-44 overflow-x-auto rounded-control border border-border bg-surface p-3 font-mono type-caption leading-relaxed text-ink">
                {formData.starterCode.trim()
                  ? formData.starterCode
                  : '// Starter code editor preview'}
              </pre>

              {showAnswerKey && (
                <div className="rounded-control border border-success/35 bg-success-bg/70 p-3">
                  <p className="type-caption font-semibold text-success-text">
                    Reference Solution
                  </p>
                  <pre className="mt-1 max-h-40 overflow-x-auto font-mono type-caption leading-relaxed text-ink">
                    {formData.referenceSolution.trim()
                      ? formData.referenceSolution
                      : 'Not entered yet.'}
                  </pre>
                </div>
              )}
            </div>
          )}

          {/* Output Based Preview */}
          {formData.questionType === 'output_based' && (
            <div className="mt-3.5 flex flex-col gap-2.5">
              <span className="inline-flex w-fit items-center gap-1.5 rounded-pill border border-border bg-surface px-2.5 py-0.5 font-mono type-caption font-semibold text-ink">
                <Code2
                  className="h-3.5 w-3.5 text-brand"
                  strokeWidth={2}
                  aria-hidden="true"
                />
                <span>{resolveLanguageLabel(formData.outputLanguage)}</span>
              </span>

              <pre className="max-h-44 overflow-x-auto rounded-control border border-border bg-surface p-3 font-mono type-caption leading-relaxed text-ink">
                {formData.codeSnippet.trim()
                  ? formData.codeSnippet
                  : '// Code snippet will appear here...'}
              </pre>

              {showAnswerKey && (
                <div className="rounded-control border border-success/35 bg-success-bg/70 p-3">
                  <p className="type-caption font-semibold text-success-text">
                    Expected Output
                  </p>
                  <pre className="mt-1 overflow-x-auto font-mono type-caption text-ink">
                    {formData.expectedOutput.trim()
                      ? formData.expectedOutput
                      : 'Not entered yet.'}
                  </pre>
                </div>
              )}
            </div>
          )}

          {/* Optional Explanation preview when Admin Answer Key is revealed */}
          {showAnswerKey && formData.explanation.trim().length > 0 && (
            <div className="mt-3 rounded-control border border-border bg-surface/80 p-3">
              <p className="type-caption font-semibold text-ink-secondary">
                Explanation
              </p>
              <p className="mt-1 whitespace-pre-wrap type-caption leading-relaxed text-ink">
                {formData.explanation.trim()}
              </p>
            </div>
          )}
        </div>

        <p className="mt-2.5 type-caption text-ink-muted">
          Learner-style preview only — no grading or code execution.
        </p>
      </DashboardCard>

      {/* 3. Question Type Guide */}
      <DashboardCard>
        <div className="flex items-center gap-2.5">
          <span aria-hidden="true" className="inline-flex shrink-0 text-brand">
            <Info className="h-icon-md w-icon-md" strokeWidth={1.85} />
          </span>
          <h2 className="type-h4 text-ink">Question Type Guide</h2>
        </div>

        <ul className="mt-3.5 flex flex-col gap-2">
          {ADMIN_QUESTION_TYPE_GUIDE_ITEMS.map((item) => {
            const {Icon, badgeClass} = TYPE_GUIDE_ICONS[item.type];
            const isActive = formData.questionType === item.type;

            return (
              <li
                key={item.type}
                className={[
                  'flex items-start gap-2.5 rounded-control border px-2.5 py-2 transition-colors duration-150',
                  isActive
                    ? 'border-brand/35 bg-brand-soft/55'
                    : 'border-transparent bg-canvas/35 dark:bg-subtle/20',
                ].join(' ')}
              >
                <span
                  aria-hidden="true"
                  className={`mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-control ${badgeClass}`}
                >
                  <Icon className="h-4 w-4" strokeWidth={2} />
                </span>
                <div className="min-w-0">
                  <p className="type-caption font-bold text-ink">{item.title}</p>
                  <p className="type-caption leading-snug text-ink-secondary">
                    {item.description}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </DashboardCard>

      {/* 4. Quick Notes */}
      <DashboardCard>
        <div className="flex items-center gap-2.5">
          <span aria-hidden="true" className="inline-flex shrink-0 text-brand">
            <Lightbulb className="h-icon-md w-icon-md" strokeWidth={1.85} />
          </span>
          <h2 className="type-h4 text-ink">Quick Notes</h2>
        </div>

        <ul className="mt-3.5 flex flex-col gap-2.5">
          {ADMIN_QUESTION_EDIT_QUICK_NOTES.map((note) => (
            <li
              key={note}
              className="flex items-start gap-2 type-caption leading-relaxed text-ink-secondary"
            >
              <Check
                className="mt-0.5 h-4 w-4 shrink-0 text-success-text"
                strokeWidth={2.25}
                aria-hidden="true"
              />
              <span>{note}</span>
            </li>
          ))}
        </ul>
      </DashboardCard>
    </div>
  );
}
