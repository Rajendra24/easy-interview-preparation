'use client';

import {useEffect, useMemo, useState} from 'react';
import {
  AlertCircle,
  Check,
  Clock,
  Play,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import {Button} from '@/components/ui/Button';
import {SelectDropdown, type SelectDropdownOption} from '@/components/ui/SelectDropdown';
import {
  createCustomPracticeTestDefinition,
  filterMatchingCustomTestQuestions,
  getPublishedQuestionPoolForSubject,
  getSubjectSectionTopicGroups,
} from '@/lib/practiceQuestionBank';
import type {LearnSubjectOption} from '@/types/learn';
import type {
  CustomTestQuestionTypeId,
  PracticeDifficulty,
  PracticeTestDefinition,
} from '@/types/practice';

interface CustomTestModalProps {
  isOpen: boolean;
  onClose: () => void;
  mappedSubjects: LearnSubjectOption[];
  initialSubjectAdminId: string;
  allTestDefinitions: PracticeTestDefinition[];
  onStartCustomTest: (definition: PracticeTestDefinition) => void;
}

const DIFFICULTY_OPTIONS: Array<{
  id: PracticeDifficulty | 'all';
  label: string;
}> = [
  {id: 'all', label: 'All Levels'},
  {id: 'beginner', label: 'Beginner'},
  {id: 'intermediate', label: 'Intermediate'},
  {id: 'advanced', label: 'Advanced'},
];

const QUESTION_TYPE_OPTIONS: Array<{
  id: CustomTestQuestionTypeId;
  label: string;
}> = [
  {id: 'mcq', label: 'MCQ'},
  {id: 'multiple-select', label: 'Multiple Select'},
  {id: 'true-false', label: 'True / False'},
  {id: 'coding', label: 'Coding'},
  {id: 'output', label: 'Output Based'},
];

const QUESTION_COUNT_OPTIONS = [5, 10, 20, 30, 50] as const;

const TIME_LIMIT_OPTIONS: SelectDropdownOption<string>[] = [
  {value: '15', label: '15 minutes'},
  {value: '30', label: '30 minutes'},
  {value: '45', label: '45 minutes'},
  {value: '60', label: '60 minutes'},
];

export function CustomTestModal({
  isOpen,
  onClose,
  mappedSubjects,
  initialSubjectAdminId,
  allTestDefinitions,
  onStartCustomTest,
}: CustomTestModalProps) {
  const defaultSubjectId =
    initialSubjectAdminId ||
    mappedSubjects[0]?.adminSubjectId ||
    mappedSubjects[0]?.id ||
    '';

  const [subjectId, setSubjectId] = useState<string>(defaultSubjectId);
  const [selectedTopics, setSelectedTopics] = useState<string[]>([]);
  const [difficulty, setDifficulty] = useState<PracticeDifficulty | 'all'>('all');
  const [questionTypes, setQuestionTypes] = useState<CustomTestQuestionTypeId[]>([
    'mcq',
    'multiple-select',
    'true-false',
    'coding',
    'output',
  ]);
  const [questionCount, setQuestionCount] = useState<number>(10);
  const [timeLimitMinutes, setTimeLimitMinutes] = useState<number>(30);
  const [validationError, setValidationError] = useState<string | null>(null);

  const subjectOptions: SelectDropdownOption<string>[] = useMemo(
    () =>
      mappedSubjects.map((s) => ({
        value: s.adminSubjectId ?? s.id,
        label: s.name,
      })),
    [mappedSubjects],
  );

  const subjectTests = useMemo(
    () =>
      allTestDefinitions.filter(
        (t) => !t.isCustom && (t.adminSubjectId ?? 'subject-002') === subjectId,
      ),
    [allTestDefinitions, subjectId],
  );

  const sectionGroups = useMemo(
    () => (subjectId ? getSubjectSectionTopicGroups(subjectId, subjectTests) : []),
    [subjectId, subjectTests],
  );

  const allSubjectTopics = useMemo(
    () => sectionGroups.flatMap((g) => g.topics),
    [sectionGroups],
  );

  const questionPool = useMemo(
    () =>
      subjectId
        ? getPublishedQuestionPoolForSubject(subjectId, subjectTests)
        : [],
    [subjectId, subjectTests],
  );

  // Sync subject and default topics whenever modal opens or parent subject changes
  useEffect(() => {
    if (!isOpen) return;
    const targetSubject =
      initialSubjectAdminId ||
      mappedSubjects[0]?.adminSubjectId ||
      mappedSubjects[0]?.id ||
      '';
    setSubjectId(targetSubject);
    setDifficulty('all');
    setQuestionTypes(['mcq', 'multiple-select', 'true-false', 'coding', 'output']);
    setQuestionCount(10);
    setTimeLimitMinutes(30);
    setValidationError(null);
  }, [isOpen, initialSubjectAdminId, mappedSubjects]);

  // Select all available topics for the active subject when subject changes
  useEffect(() => {
    if (!isOpen) return;
    setSelectedTopics(allSubjectTopics);
    setValidationError(null);
  }, [isOpen, subjectId, allSubjectTopics]);

  useEffect(() => {
    if (!isOpen) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose();
      }
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const matchingQuestions = useMemo(
    () =>
      filterMatchingCustomTestQuestions({
        questionPool,
        selectedTopics,
        difficulty,
        questionTypes,
      }),
    [questionPool, selectedTopics, difficulty, questionTypes],
  );

  if (!isOpen) return null;

  const activeSubject = mappedSubjects.find(
    (s) => (s.adminSubjectId ?? s.id) === subjectId,
  );

  function toggleTopic(topic: string) {
    setValidationError(null);
    setSelectedTopics((prev) =>
      prev.includes(topic) ? prev.filter((t) => t !== topic) : [...prev, topic],
    );
  }

  function toggleQuestionType(typeId: CustomTestQuestionTypeId) {
    setValidationError(null);
    setQuestionTypes((prev) =>
      prev.includes(typeId)
        ? prev.filter((t) => t !== typeId)
        : [...prev, typeId],
    );
  }

  function handleStart() {
    if (!subjectId || !activeSubject) {
      setValidationError('Please select a valid subject from your Learning Path.');
      return;
    }

    if (selectedTopics.length === 0) {
      setValidationError('Please select at least one topic.');
      return;
    }

    if (questionTypes.length === 0) {
      setValidationError('Please select at least one question type.');
      return;
    }

    if (matchingQuestions.length === 0) {
      setValidationError(
        'Not enough questions are available for this configuration. Please adjust your topics, difficulty, or question types.',
      );
      return;
    }

    if (matchingQuestions.length < questionCount) {
      setValidationError(
        `Only ${matchingQuestions.length} matching question${matchingQuestions.length === 1 ? ' is' : 's are'} available. Please reduce the question count or adjust your filters.`,
      );
      return;
    }

    const definition = createCustomPracticeTestDefinition({
      config: {
        adminSubjectId: subjectId,
        subjectName: activeSubject.name,
        topics: selectedTopics,
        difficulty,
        questionTypes,
        questionCount,
        timeLimitMinutes,
      },
      matchingQuestions,
    });

    onStartCustomTest(definition);
  }

  const hasEnoughQuestions = matchingQuestions.length >= questionCount;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="custom-test-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/45 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-card border border-border bg-surface shadow-card"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 border-b border-border p-5 sm:p-6">
          <div className="min-w-0">
            <span className="inline-flex items-center gap-1.5 rounded-control bg-brand-soft px-2.5 py-1 type-caption font-semibold text-brand">
              <SlidersHorizontal className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
              <span>Custom Test Builder</span>
            </span>
            <h2
              id="custom-test-modal-title"
              className="mt-2 type-h3 font-bold text-ink"
            >
              Create Custom Practice Test
            </h2>
            <p className="mt-1 type-small text-ink-secondary">
              Combine published questions across topics, difficulty levels, and formats with your preferred time limit.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close custom test modal"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-control text-ink-muted transition-colors hover:bg-subtle hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
          >
            <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex flex-1 flex-col gap-5 overflow-y-auto p-5 sm:p-6">
          {/* 1. Subject (scoped to active Learning Path) */}
          <div className="flex flex-col gap-2">
            <label
              id="custom-test-subject-label"
              className="type-small font-semibold text-ink"
            >
              Subject
            </label>
            <SelectDropdown
              id="custom-test-subject-select"
              ariaLabelledBy="custom-test-subject-label"
              value={subjectId}
              options={subjectOptions}
              disabled={subjectOptions.length === 0}
              placeholder="No subjects mapped"
              align="left"
              className="w-full"
              onChange={(val) => {
                setSubjectId(val);
                setValidationError(null);
              }}
            />
          </div>

          {/* 2. Select Topics (grouped by Section) */}
          <div className="flex flex-col gap-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="type-small font-semibold text-ink">
                Select Topics ({selectedTopics.length}/{allSubjectTopics.length})
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedTopics(allSubjectTopics);
                    setValidationError(null);
                  }}
                  className="type-caption font-semibold text-brand hover:underline cursor-pointer"
                >
                  Select All
                </button>
                <span aria-hidden="true" className="text-border">|</span>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedTopics([]);
                    setValidationError(null);
                  }}
                  className="type-caption font-medium text-ink-secondary hover:text-ink hover:underline cursor-pointer"
                >
                  Clear
                </button>
              </div>
            </div>

            {sectionGroups.length === 0 ? (
              <div className="rounded-card-compact border border-border bg-canvas/50 p-4 type-caption text-ink-secondary">
                No topics available for this subject yet.
              </div>
            ) : (
              <div className="flex max-h-48 flex-col gap-3 overflow-y-auto rounded-card-compact border border-border bg-canvas/40 p-3.5">
                {sectionGroups.map((group) => (
                  <div key={group.sectionName} className="flex flex-col gap-2">
                    <p className="type-caption font-semibold text-brand">
                      {group.sectionName}
                    </p>
                    <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                      {group.topics.map((topic) => {
                        const checked = selectedTopics.includes(topic);
                        return (
                          <button
                            key={`${group.sectionName}-${topic}`}
                            type="button"
                            role="checkbox"
                            aria-checked={checked}
                            onClick={() => toggleTopic(topic)}
                            className={[
                              'flex items-center gap-2 rounded-control border px-2.5 py-1.5 text-left type-caption transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus',
                              checked
                                ? 'border-brand/40 bg-brand-soft/60 font-semibold text-ink'
                                : 'border-border bg-surface text-ink-secondary hover:border-brand/30 hover:text-ink',
                            ].join(' ')}
                          >
                            <span
                              aria-hidden="true"
                              className={[
                                'inline-flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors',
                                checked
                                  ? 'border-brand bg-brand text-brand-foreground'
                                  : 'border-border bg-canvas',
                              ].join(' ')}
                            >
                              {checked && <Check className="h-3 w-3" strokeWidth={2.5} />}
                            </span>
                            <span className="truncate">{topic}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* 3. Difficulty */}
          <div className="flex flex-col gap-2">
            <span className="type-small font-semibold text-ink">Difficulty</span>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {DIFFICULTY_OPTIONS.map((opt) => {
                const selected = difficulty === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => {
                      setDifficulty(opt.id);
                      setValidationError(null);
                    }}
                    className={[
                      'min-h-control rounded-control border px-3 py-2 type-caption font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus',
                      selected
                        ? 'border-brand bg-brand text-brand-foreground'
                        : 'border-border bg-canvas text-ink-secondary hover:border-brand/40 hover:text-ink',
                    ].join(' ')}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 4. Question Types */}
          <div className="flex flex-col gap-2">
            <span className="type-small font-semibold text-ink">
              Question Type
            </span>
            <div className="flex flex-wrap gap-2">
              {QUESTION_TYPE_OPTIONS.map((opt) => {
                const checked = questionTypes.includes(opt.id);
                return (
                  <button
                    key={opt.id}
                    type="button"
                    role="checkbox"
                    aria-checked={checked}
                    onClick={() => toggleQuestionType(opt.id)}
                    className={[
                      'inline-flex min-h-control items-center gap-2 rounded-control border px-3 py-1.5 type-caption font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus',
                      checked
                        ? 'border-brand bg-brand-soft text-brand'
                        : 'border-border bg-canvas text-ink-secondary hover:border-brand/40 hover:text-ink',
                    ].join(' ')}
                  >
                    <span
                      aria-hidden="true"
                      className={[
                        'inline-flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors',
                        checked
                          ? 'border-brand bg-brand text-brand-foreground'
                          : 'border-border bg-surface',
                      ].join(' ')}
                    >
                      {checked && <Check className="h-3 w-3" strokeWidth={2.5} />}
                    </span>
                    <span>{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 5 & 6. Number of Questions + Time Limit */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-2">
              <span className="type-small font-semibold text-ink">
                Number of Questions
              </span>
              <div className="grid grid-cols-5 gap-1.5">
                {QUESTION_COUNT_OPTIONS.map((countOption) => {
                  const selected = questionCount === countOption;
                  return (
                    <button
                      key={countOption}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => {
                        setQuestionCount(countOption);
                        setValidationError(null);
                      }}
                      className={[
                        'min-h-control rounded-control border font-mono type-small font-semibold tabular-nums transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus',
                        selected
                          ? 'border-brand bg-brand text-brand-foreground'
                          : 'border-border bg-canvas text-ink-secondary hover:border-brand/40 hover:text-ink',
                      ].join(' ')}
                    >
                      {countOption}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label
                id="custom-test-time-limit-label"
                className="flex items-center gap-1.5 type-small font-semibold text-ink"
              >
                <Clock className="h-4 w-4 text-brand" strokeWidth={1.85} aria-hidden="true" />
                <span>Time Limit</span>
              </label>
              <SelectDropdown
                id="custom-test-time-limit-select"
                ariaLabelledBy="custom-test-time-limit-label"
                value={String(timeLimitMinutes)}
                options={TIME_LIMIT_OPTIONS}
                align="left"
                className="w-full"
                onChange={(val) => setTimeLimitMinutes(Number(val))}
              />
            </div>
          </div>

          {/* Real-time Pool Availability & Inline Validation */}
          <div
            className={[
              'flex items-start justify-between gap-3 rounded-card-compact border px-3.5 py-2.5',
              hasEnoughQuestions
                ? 'border-success/30 bg-success-bg text-success-text'
                : 'border-warning/35 bg-warning-soft text-warning-text',
            ].join(' ')}
          >
            <p className="type-caption font-semibold">
              {matchingQuestions.length > 0
                ? `${matchingQuestions.length} matching published question${matchingQuestions.length === 1 ? '' : 's'} available for your selection.`
                : '0 matching published questions for the current filter combination.'}
            </p>
          </div>

          {validationError && (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-card-compact border border-error/30 bg-error-bg px-3.5 py-2.5 text-error-text"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
              <p className="type-caption font-medium">{validationError}</p>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="flex flex-wrap items-center justify-end gap-2.5 border-t border-border bg-canvas/50 px-5 py-3.5 sm:px-6">
          <Button type="button" variant="secondary" size="md" onClick={onClose}>
            Cancel
          </Button>
          <Button
            type="button"
            variant="primary"
            size="md"
            leftIcon={<Play className="h-4 w-4" strokeWidth={2} aria-hidden="true" />}
            onClick={handleStart}
          >
            Start Custom Test
          </Button>
        </div>
      </div>
    </div>
  );
}
