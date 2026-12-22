'use client';

import {useId, useState} from 'react';
import {
  AlertCircle,
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  Circle,
  Code2,
  GripVertical,
  Plus,
  Trash2,
} from 'lucide-react';
import {DashboardCard} from '@/components/ui/DashboardCard';
import {SelectDropdown} from '@/components/ui/SelectDropdown';
import {
  ADMIN_QUESTION_PROGRAMMING_LANGUAGES,
  MCQ_MAX_OPTIONS,
  MCQ_MIN_OPTIONS,
  MULTI_SELECT_MAX_OPTIONS,
  MULTI_SELECT_MIN_OPTIONS,
} from '@/data/adminPracticeQuestions';
import type {
  AddPracticeQuestionFormData,
  AddPracticeQuestionFormErrors,
  CodingTestCase,
  ProgrammingLanguageId,
  QuestionOption,
} from '@/types/adminPracticeQuestions';

interface AdminAddPracticeQuestionAnswerConfigProps {
  formData: AddPracticeQuestionFormData;
  errors: AddPracticeQuestionFormErrors;
  onUpdateForm: (
    updater: (prev: AddPracticeQuestionFormData) => AddPracticeQuestionFormData,
  ) => void;
  onClearErrorKeys: (keys: Array<keyof AddPracticeQuestionFormErrors>) => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'] as const;

let nextDynamicOptionCounter = 100;
let nextDynamicTestCaseCounter = 1;

function createUniqueOptionId(prefix: 'mcq' | 'ms'): string {
  nextDynamicOptionCounter += 1;
  return `${prefix}-opt-${nextDynamicOptionCounter}`;
}

function createUniqueTestCaseId(): string {
  const id = `tc-${nextDynamicTestCaseCounter}`;
  nextDynamicTestCaseCounter += 1;
  return id;
}

function reorderList<T>(items: T[], fromIndex: number, toIndex: number): T[] {
  if (
    fromIndex === toIndex ||
    fromIndex < 0 ||
    toIndex < 0 ||
    fromIndex >= items.length ||
    toIndex >= items.length
  ) {
    return items;
  }
  const next = [...items];
  const [moved] = next.splice(fromIndex, 1);
  next.splice(toIndex, 0, moved);
  return next;
}

export function AdminAddPracticeQuestionAnswerConfig({
  formData,
  errors,
  onUpdateForm,
  onClearErrorKeys,
}: AdminAddPracticeQuestionAnswerConfigProps) {
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);

  const codingLangId = useId();
  const starterCodeId = useId();
  const referenceSolutionId = useId();
  const outputLangId = useId();
  const codeSnippetId = useId();
  const expectedOutputId = useId();

  const isDraft = formData.status === 'draft';

  function renderSectionHeader(title: string, required = true) {
    return (
      <div className="flex items-center gap-2.5">
        <span
          aria-hidden="true"
          className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-pill border border-brand/30 bg-brand-soft font-mono type-caption font-bold text-brand"
        >
          3
        </span>
        <h3 className="inline-flex items-center gap-1 type-h4 text-ink">
          <span>{title}</span>
          {required && (
            <span className="text-error" aria-hidden="true">
              *
            </span>
          )}
        </h3>
      </div>
    );
  }

  function renderErrorMessage(message?: string) {
    if (!message) return null;
    return (
      <p
        role="alert"
        className="mt-hint-gap inline-flex items-center gap-1.5 type-caption text-error-text"
      >
        <AlertCircle
          className="h-3.5 w-3.5 shrink-0"
          strokeWidth={2}
          aria-hidden="true"
        />
        <span>{message}</span>
      </p>
    );
  }

  // ---- 1. MCQ (Single Correct) & 2. Multiple Select ----
  if (
    formData.questionType === 'mcq' ||
    formData.questionType === 'multiple_select'
  ) {
    const isMcq = formData.questionType === 'mcq';
    const options = isMcq ? formData.mcqOptions : formData.multiSelectOptions;
    const minOptions = isMcq ? MCQ_MIN_OPTIONS : MULTI_SELECT_MIN_OPTIONS;
    const maxOptions = isMcq ? MCQ_MAX_OPTIONS : MULTI_SELECT_MAX_OPTIONS;
    const optionsError = isMcq ? errors.mcqOptions : errors.multiSelectOptions;
    const correctError = isMcq ? errors.mcqCorrect : errors.multiSelectCorrect;

    function updateOptions(
      updater: (current: QuestionOption[]) => QuestionOption[],
    ) {
      onUpdateForm((prev) =>
        isMcq
          ? {...prev, mcqOptions: updater(prev.mcqOptions)}
          : {...prev, multiSelectOptions: updater(prev.multiSelectOptions)},
      );
      onClearErrorKeys(
        isMcq
          ? ['mcqOptions', 'mcqCorrect']
          : ['multiSelectOptions', 'multiSelectCorrect'],
      );
    }

    function handleToggleCorrect(optionId: string) {
      updateOptions((current) =>
        current.map((opt) => {
          if (isMcq) {
            return {...opt, isCorrect: opt.id === optionId};
          }
          return opt.id === optionId
            ? {...opt, isCorrect: !opt.isCorrect}
            : opt;
        }),
      );
    }

    function handleOptionTextChange(optionId: string, text: string) {
      updateOptions((current) =>
        current.map((opt) => (opt.id === optionId ? {...opt, text} : opt)),
      );
    }

    function handleAddOption() {
      if (options.length >= maxOptions) return;
      updateOptions((current) => [
        ...current,
        {
          id: createUniqueOptionId(isMcq ? 'mcq' : 'ms'),
          text: '',
          isCorrect: false,
        },
      ]);
    }

    function handleRemoveOption(optionId: string) {
      if (options.length <= minOptions) return;
      updateOptions((current) => current.filter((opt) => opt.id !== optionId));
    }

    function handleReorderOption(fromIndex: number, toIndex: number) {
      updateOptions((current) => reorderList(current, fromIndex, toIndex));
    }

    const selectedCorrectCount = options.filter((opt) => opt.isCorrect).length;

    return (
      <DashboardCard>
        {renderSectionHeader(
          isMcq ? 'Answer Options (MCQ)' : 'Answer Options (Multiple Select)',
          true,
        )}

        <div className="mt-4 flex flex-col gap-2.5">
          {options.map((option, index) => {
            const letter = OPTION_LETTERS[index] ?? String(index + 1);
            const canRemove = options.length > minOptions;

            return (
              <div
                key={option.id}
                draggable
                onDragStart={() => setDraggedIndex(index)}
                onDragOver={(event) => event.preventDefault()}
                onDrop={() => {
                  if (draggedIndex !== null && draggedIndex !== index) {
                    handleReorderOption(draggedIndex, index);
                  }
                  setDraggedIndex(null);
                }}
                onDragEnd={() => setDraggedIndex(null)}
                className={[
                  'flex flex-wrap items-center gap-2 rounded-control border p-2 transition-colors duration-150 ease-out sm:flex-nowrap',
                  option.isCorrect
                    ? 'border-brand/40 bg-brand-soft/35'
                    : 'border-border bg-canvas/35 dark:bg-subtle/20',
                ].join(' ')}
              >
                {/* Drag Handle + Accessible Reorder Buttons */}
                <div className="flex shrink-0 items-center gap-0.5">
                  <span
                    aria-hidden="true"
                    title="Drag to reorder option"
                    className="inline-flex h-8 w-5 cursor-grab items-center justify-center text-ink-muted hover:text-ink active:cursor-grabbing"
                  >
                    <GripVertical className="h-4 w-4" strokeWidth={1.85} />
                  </span>

                  <div className="flex flex-col">
                    <button
                      type="button"
                      disabled={index === 0}
                      onClick={() => handleReorderOption(index, index - 1)}
                      aria-label={`Move Option ${letter} up`}
                      title="Move up"
                      className="inline-flex h-4 w-5 items-center justify-center rounded-sm text-ink-muted transition-colors hover:bg-subtle hover:text-ink disabled:cursor-not-allowed disabled:opacity-35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
                    >
                      <ArrowUp className="h-3 w-3" strokeWidth={2.2} aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      disabled={index === options.length - 1}
                      onClick={() => handleReorderOption(index, index + 1)}
                      aria-label={`Move Option ${letter} down`}
                      title="Move down"
                      className="inline-flex h-4 w-5 items-center justify-center rounded-sm text-ink-muted transition-colors hover:bg-subtle hover:text-ink disabled:cursor-not-allowed disabled:opacity-35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
                    >
                      <ArrowDown className="h-3 w-3" strokeWidth={2.2} aria-hidden="true" />
                    </button>
                  </div>
                </div>

                {/* Correct Answer Radio or Checkbox */}
                <input
                  type={isMcq ? 'radio' : 'checkbox'}
                  name={isMcq ? 'mcqCorrectOption' : `msCorrect-${option.id}`}
                  checked={option.isCorrect}
                  onChange={() => handleToggleCorrect(option.id)}
                  aria-label={`Mark Option ${letter} as correct answer`}
                  className="h-4 w-4 shrink-0 accent-brand cursor-pointer"
                />

                {/* Option Label Badge */}
                <span className="inline-flex shrink-0 items-center rounded-control border border-border bg-surface px-2.5 py-1 type-caption font-semibold text-ink whitespace-nowrap">
                  Option {letter}
                </span>

                {/* Option Text Input */}
                <label htmlFor={`option-input-${option.id}`} className="sr-only">
                  Option {letter} text
                </label>
                <input
                  id={`option-input-${option.id}`}
                  type="text"
                  value={option.text}
                  aria-invalid={
                    optionsError && !option.text.trim() ? 'true' : undefined
                  }
                  onChange={(event) =>
                    handleOptionTextChange(option.id, event.target.value)
                  }
                  placeholder={`Enter Option ${letter}...`}
                  className={[
                    'min-h-control min-w-0 flex-1 rounded-control border bg-surface px-3 type-small text-ink placeholder:text-ink-muted transition-colors duration-150 ease-out focus-visible:border-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus',
                    optionsError && !option.text.trim()
                      ? 'border-error focus-visible:ring-error'
                      : 'border-border hover:border-brand/50',
                  ].join(' ')}
                />

                {/* Remove Option Button */}
                <button
                  type="button"
                  disabled={!canRemove}
                  onClick={() => handleRemoveOption(option.id)}
                  aria-label={`Remove Option ${letter}`}
                  title={
                    canRemove
                      ? `Remove Option ${letter}`
                      : `Minimum ${minOptions} options required`
                  }
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-control border border-transparent text-ink-muted transition-colors duration-150 ease-out hover:border-error/30 hover:bg-error-bg hover:text-error-text disabled:cursor-not-allowed disabled:opacity-35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
                >
                  <Trash2 className="h-4 w-4" strokeWidth={1.85} aria-hidden="true" />
                </button>
              </div>
            );
          })}
        </div>

        {/* Add Option + Mark Correct Answer Helper */}
        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="button"
            disabled={options.length >= maxOptions}
            onClick={handleAddOption}
            className="inline-flex min-h-control items-center justify-center gap-1.5 rounded-control border border-brand/35 bg-brand-soft/60 px-3.5 type-caption font-semibold text-brand transition-colors duration-150 ease-out hover:bg-brand-soft disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer sm:w-auto"
          >
            <Plus className="h-4 w-4 shrink-0" strokeWidth={2.2} aria-hidden="true" />
            <span>
              Add Option ({options.length}/{maxOptions})
            </span>
          </button>

          <div className="flex items-start gap-2">
            {selectedCorrectCount > 0 ? (
              <CheckCircle2
                className="mt-0.5 h-4 w-4 shrink-0 text-success-text"
                strokeWidth={2}
                aria-hidden="true"
              />
            ) : (
              <Circle
                className="mt-0.5 h-4 w-4 shrink-0 text-brand"
                strokeWidth={2}
                aria-hidden="true"
              />
            )}
            <div className="min-w-0">
              <p className="type-caption font-semibold text-ink">
                Mark Correct Answer{' '}
                <span className="text-error" aria-hidden="true">
                  *
                </span>
              </p>
              <p className="type-caption text-ink-secondary">
                {isMcq
                  ? 'Select the option that is the correct answer.'
                  : 'Select at least two correct answers and keep at least one option incorrect.'}
              </p>
            </div>
          </div>
        </div>

        {renderErrorMessage(optionsError)}
        {renderErrorMessage(correctError)}
      </DashboardCard>
    );
  }

  // ---- 3. True / False ----
  if (formData.questionType === 'true_false') {
    return (
      <DashboardCard>
        {renderSectionHeader('Correct Answer (True / False)', true)}
        <p className="mt-1.5 type-caption text-ink-secondary">
          Select whether the statement in Question Text is True or False.
        </p>

        <fieldset className="mt-4">
          <legend className="sr-only">Select True or False answer</legend>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {(
              [
                {value: 'true', label: 'True', helper: 'The statement is accurate.'},
                {value: 'false', label: 'False', helper: 'The statement is inaccurate.'},
              ] as const
            ).map((choice) => {
              const isSelected = formData.trueFalseAnswer === choice.value;
              return (
                <label
                  key={choice.value}
                  className={[
                    'flex cursor-pointer items-center gap-3 rounded-card-compact border p-4 transition-colors duration-150 ease-out select-none',
                    isSelected
                      ? 'border-brand bg-brand-soft/55'
                      : 'border-border bg-canvas/40 hover:border-brand/45 hover:bg-subtle/40',
                  ].join(' ')}
                >
                  <input
                    type="radio"
                    name="trueFalseAnswer"
                    value={choice.value}
                    checked={isSelected}
                    aria-invalid={errors.trueFalseAnswer ? 'true' : undefined}
                    onChange={() => {
                      onUpdateForm((prev) => ({
                        ...prev,
                        trueFalseAnswer: choice.value,
                      }));
                      onClearErrorKeys(['trueFalseAnswer']);
                    }}
                    className="h-4 w-4 shrink-0 accent-brand cursor-pointer"
                  />
                  <div className="min-w-0">
                    <p className="type-small font-semibold text-ink">
                      {choice.label}
                    </p>
                    <p className="type-caption text-ink-secondary">
                      {choice.helper}
                    </p>
                  </div>
                </label>
              );
            })}
          </div>
        </fieldset>

        {renderErrorMessage(errors.trueFalseAnswer)}
      </DashboardCard>
    );
  }

  // ---- 4. Coding Question ----
  if (formData.questionType === 'coding') {
    function handleAddTestCase() {
      onUpdateForm((prev) => ({
        ...prev,
        testCases: [
          ...prev.testCases,
          {id: createUniqueTestCaseId(), input: '', expectedOutput: ''},
        ],
      }));
      onClearErrorKeys(['testCases']);
    }

    function handleUpdateTestCase(
      id: string,
      field: keyof Omit<CodingTestCase, 'id'>,
      value: string,
    ) {
      onUpdateForm((prev) => ({
        ...prev,
        testCases: prev.testCases.map((tc) =>
          tc.id === id ? {...tc, [field]: value} : tc,
        ),
      }));
      onClearErrorKeys(['testCases']);
    }

    function handleRemoveTestCase(id: string) {
      onUpdateForm((prev) => ({
        ...prev,
        testCases: prev.testCases.filter((tc) => tc.id !== id),
      }));
      onClearErrorKeys(['testCases']);
    }

    return (
      <DashboardCard>
        {renderSectionHeader('Coding Question Configuration', false)}
        <p className="mt-1.5 type-caption text-ink-secondary">
          Configure programming language, starter template, reference solution,
          and optional sample test cases.
        </p>

        <div className="mt-5 flex flex-col gap-5">
          {/* Programming Language */}
          <div className="flex flex-col sm:max-w-xs">
            <label
              htmlFor={codingLangId}
              className="mb-label-gap inline-flex items-center gap-1 type-small font-semibold text-ink"
            >
              <span>Programming Language</span>
              <span className="text-error" aria-hidden="true">
                *
              </span>
            </label>
            <div className="relative flex items-center">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-3 z-10 inline-flex shrink-0 text-brand"
              >
                <Code2 className="h-4 w-4" strokeWidth={1.85} />
              </span>
              <SelectDropdown
                id={codingLangId}
                value={formData.codingLanguage}
                options={ADMIN_QUESTION_PROGRAMMING_LANGUAGES}
                onChange={(val) => {
                  onUpdateForm((prev) => ({
                    ...prev,
                    codingLanguage: val as ProgrammingLanguageId,
                  }));
                  onClearErrorKeys(['codingLanguage']);
                }}
                ariaLabel="Programming language"
                align="left"
                className="w-full"
                triggerClassName={[
                  'bg-surface pl-9',
                  errors.codingLanguage ? 'border-error' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
              />
            </div>
            {renderErrorMessage(errors.codingLanguage)}
          </div>

          {/* Starter Code (Optional) */}
          <div className="flex flex-col">
            <label
              htmlFor={starterCodeId}
              className="mb-label-gap inline-flex items-center gap-1.5 type-small font-semibold text-ink"
            >
              <span>Starter Code</span>
              <span className="type-caption font-normal text-ink-muted">
                (Optional)
              </span>
            </label>
            <textarea
              id={starterCodeId}
              rows={5}
              spellCheck={false}
              value={formData.starterCode}
              onChange={(event) =>
                onUpdateForm((prev) => ({
                  ...prev,
                  starterCode: event.target.value,
                }))
              }
              placeholder={
                'function sumArray(numbers) {\n  // Write your solution here\n}'
              }
              className="w-full resize-y rounded-control border border-border bg-canvas/60 px-3.5 py-3 font-mono type-caption leading-relaxed text-ink placeholder:text-ink-muted transition-colors hover:border-brand/50 focus-visible:border-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus dark:bg-subtle/30"
            />
          </div>

          {/* Reference Solution */}
          <div className="flex flex-col">
            <label
              htmlFor={referenceSolutionId}
              className="mb-label-gap inline-flex items-center gap-1.5 type-small font-semibold text-ink"
            >
              <span>Expected Solution / Reference Answer</span>
              {!isDraft ? (
                <span className="text-error" aria-hidden="true">
                  *
                </span>
              ) : (
                <span className="type-caption font-normal text-ink-muted">
                  (Required before publishing)
                </span>
              )}
            </label>
            <textarea
              id={referenceSolutionId}
              rows={6}
              spellCheck={false}
              aria-invalid={errors.referenceSolution ? 'true' : undefined}
              value={formData.referenceSolution}
              onChange={(event) => {
                onUpdateForm((prev) => ({
                  ...prev,
                  referenceSolution: event.target.value,
                }));
                onClearErrorKeys(['referenceSolution']);
              }}
              placeholder={
                'function sumArray(numbers) {\n  return numbers.reduce((acc, n) => acc + n, 0);\n}'
              }
              className={[
                'w-full resize-y rounded-control border bg-canvas/60 px-3.5 py-3 font-mono type-caption leading-relaxed text-ink placeholder:text-ink-muted transition-colors focus-visible:border-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus dark:bg-subtle/30',
                errors.referenceSolution
                  ? 'border-error focus-visible:ring-error'
                  : 'border-border hover:border-brand/50',
              ].join(' ')}
            />
            {renderErrorMessage(errors.referenceSolution)}
          </div>

          {/* Optional Test Cases */}
          <div className="flex flex-col gap-3 rounded-card-compact border border-border bg-canvas/40 p-4 dark:bg-subtle/20">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="type-small font-semibold text-ink">
                  Test Cases{' '}
                  <span className="type-caption font-normal text-ink-muted">
                    (Optional)
                  </span>
                </p>
                <p className="type-caption text-ink-secondary">
                  Add sample input and expected output pairs for reference.
                </p>
              </div>
              <button
                type="button"
                onClick={handleAddTestCase}
                className="inline-flex min-h-control items-center gap-1.5 rounded-control border border-brand/35 bg-brand-soft/60 px-3 type-caption font-semibold text-brand transition-colors hover:bg-brand-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" strokeWidth={2.2} aria-hidden="true" />
                <span>Add Test Case</span>
              </button>
            </div>

            {formData.testCases.length > 0 && (
              <div className="flex flex-col gap-2.5">
                {formData.testCases.map((tc, index) => (
                  <div
                    key={tc.id}
                    className="grid grid-cols-1 gap-2.5 rounded-control border border-border bg-surface p-3 sm:grid-cols-12 sm:items-end"
                  >
                    <div className="flex flex-col sm:col-span-5">
                      <label
                        htmlFor={`tc-input-${tc.id}`}
                        className="mb-1 type-caption font-semibold text-ink-secondary"
                      >
                        Case #{index + 1} Input
                      </label>
                      <input
                        id={`tc-input-${tc.id}`}
                        type="text"
                        value={tc.input}
                        aria-invalid={
                          errors.testCases && !tc.input.trim()
                            ? 'true'
                            : undefined
                        }
                        onChange={(event) =>
                          handleUpdateTestCase(tc.id, 'input', event.target.value)
                        }
                        placeholder="e.g. [1, 2, 3, 4]"
                        className="min-h-control rounded-control border border-border bg-surface px-3 font-mono type-caption text-ink placeholder:text-ink-muted focus-visible:border-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                      />
                    </div>

                    <div className="flex flex-col sm:col-span-6">
                      <label
                        htmlFor={`tc-output-${tc.id}`}
                        className="mb-1 type-caption font-semibold text-ink-secondary"
                      >
                        Expected Output
                      </label>
                      <input
                        id={`tc-output-${tc.id}`}
                        type="text"
                        value={tc.expectedOutput}
                        aria-invalid={
                          errors.testCases && !tc.expectedOutput.trim()
                            ? 'true'
                            : undefined
                        }
                        onChange={(event) =>
                          handleUpdateTestCase(
                            tc.id,
                            'expectedOutput',
                            event.target.value,
                          )
                        }
                        placeholder="e.g. 10"
                        className="min-h-control rounded-control border border-border bg-surface px-3 font-mono type-caption text-ink placeholder:text-ink-muted focus-visible:border-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                      />
                    </div>

                    <div className="flex justify-end sm:col-span-1">
                      <button
                        type="button"
                        onClick={() => handleRemoveTestCase(tc.id)}
                        aria-label={`Remove test case ${index + 1}`}
                        title="Remove test case"
                        className="inline-flex h-10 w-10 items-center justify-center rounded-control border border-transparent text-ink-muted transition-colors hover:border-error/30 hover:bg-error-bg hover:text-error-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
                      >
                        <Trash2
                          className="h-4 w-4"
                          strokeWidth={1.85}
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {renderErrorMessage(errors.testCases)}
          </div>
        </div>
      </DashboardCard>
    );
  }

  // ---- 5. Output Based Question ----
  return (
    <DashboardCard>
      {renderSectionHeader('Output Based Configuration', false)}
      <p className="mt-1.5 type-caption text-ink-secondary">
        Provide the code snippet learners will trace and the exact expected
        output.
      </p>

      <div className="mt-5 flex flex-col gap-5">
        {/* Programming Language */}
        <div className="flex flex-col sm:max-w-xs">
          <label
            htmlFor={outputLangId}
            className="mb-label-gap inline-flex items-center gap-1 type-small font-semibold text-ink"
          >
            <span>Programming Language</span>
            <span className="text-error" aria-hidden="true">
              *
            </span>
          </label>
          <div className="relative flex items-center">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-3 z-10 inline-flex shrink-0 text-brand"
            >
              <Code2 className="h-4 w-4" strokeWidth={1.85} />
            </span>
            <SelectDropdown
              id={outputLangId}
              value={formData.outputLanguage}
              options={ADMIN_QUESTION_PROGRAMMING_LANGUAGES}
              onChange={(val) => {
                onUpdateForm((prev) => ({
                  ...prev,
                  outputLanguage: val as ProgrammingLanguageId,
                }));
                onClearErrorKeys(['outputLanguage']);
              }}
              ariaLabel="Programming language"
              align="left"
              className="w-full"
              triggerClassName={[
                'bg-surface pl-9',
                errors.outputLanguage ? 'border-error' : '',
              ]
                .filter(Boolean)
                .join(' ')}
            />
          </div>
          {renderErrorMessage(errors.outputLanguage)}
        </div>

        {/* Code Snippet */}
        <div className="flex flex-col">
          <label
            htmlFor={codeSnippetId}
            className="mb-label-gap inline-flex items-center gap-1 type-small font-semibold text-ink"
          >
            <span>Code Snippet</span>
            <span className="text-error" aria-hidden="true">
              *
            </span>
          </label>
          <textarea
            id={codeSnippetId}
            rows={5}
            spellCheck={false}
            aria-invalid={errors.codeSnippet ? 'true' : undefined}
            value={formData.codeSnippet}
            onChange={(event) => {
              onUpdateForm((prev) => ({
                ...prev,
                codeSnippet: event.target.value,
              }));
              onClearErrorKeys(['codeSnippet']);
            }}
            placeholder={'console.log(typeof null);'}
            className={[
              'w-full resize-y rounded-control border bg-canvas/60 px-3.5 py-3 font-mono type-caption leading-relaxed text-ink placeholder:text-ink-muted transition-colors focus-visible:border-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus dark:bg-subtle/30',
              errors.codeSnippet
                ? 'border-error focus-visible:ring-error'
                : 'border-border hover:border-brand/50',
            ].join(' ')}
          />
          {renderErrorMessage(errors.codeSnippet)}
        </div>

        {/* Expected Output */}
        <div className="flex flex-col">
          <label
            htmlFor={expectedOutputId}
            className="mb-label-gap inline-flex items-center gap-1.5 type-small font-semibold text-ink"
          >
            <span>Expected Output</span>
            {!isDraft ? (
              <span className="text-error" aria-hidden="true">
                *
              </span>
            ) : (
              <span className="type-caption font-normal text-ink-muted">
                (Required before publishing)
              </span>
            )}
          </label>
          <textarea
            id={expectedOutputId}
            rows={3}
            spellCheck={false}
            aria-invalid={errors.expectedOutput ? 'true' : undefined}
            value={formData.expectedOutput}
            onChange={(event) => {
              onUpdateForm((prev) => ({
                ...prev,
                expectedOutput: event.target.value,
              }));
              onClearErrorKeys(['expectedOutput']);
            }}
            placeholder={'object'}
            className={[
              'w-full resize-y rounded-control border bg-canvas/60 px-3.5 py-3 font-mono type-caption leading-relaxed text-ink placeholder:text-ink-muted transition-colors focus-visible:border-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus dark:bg-subtle/30',
              errors.expectedOutput
                ? 'border-error focus-visible:ring-error'
                : 'border-border hover:border-brand/50',
            ].join(' ')}
          />
          {renderErrorMessage(errors.expectedOutput)}
        </div>
      </div>
    </DashboardCard>
  );
}
