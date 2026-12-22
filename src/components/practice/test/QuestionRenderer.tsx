'use client';

import {Check, RotateCcw} from 'lucide-react';
import {InteractiveCodeRunner} from '@/components/code/InteractiveCodeRunner';
import type {PracticeQuestion, QuestionAnswerValue} from '@/types/practice';
import {CodeSnippetBox} from './CodeSnippetBox';

interface QuestionRendererProps {
  question: PracticeQuestion;
  value: QuestionAnswerValue | undefined;
  onChange: (nextValue: QuestionAnswerValue) => void;
  onCodingVerification?: (passed: boolean) => void;
}

export function getQuestionTypeLabel(type: PracticeQuestion['type']): string {
  switch (type) {
    case 'mcq':
      return 'MCQ';
    case 'multiple-select':
      return 'Multi-Select';
    case 'true-false':
      return 'True / False';
    case 'output':
      return 'Output';
    case 'fill-blank':
      return 'Fill in the Blank';
    case 'coding':
      return 'Coding / Debug';
    case 'interview-qa':
      return 'Interview Q&A';
  }
}

export function QuestionRenderer({
  question,
  value,
  onChange,
  onCodingVerification,
}: QuestionRendererProps) {
  function handleToggleMultiSelect(optionId: string) {
    const current = Array.isArray(value) ? value : [];
    if (current.includes(optionId)) {
      onChange(current.filter((id) => id !== optionId));
    } else {
      onChange([...current, optionId]);
    }
  }

  return (
    <div className="flex flex-col gap-field-gap">
      {/* Question Prompt */}
      <div>
        <h2 className="type-h3 text-ink">{question.prompt}</h2>
        {question.type === 'multiple-select' && (
          <p className="mt-1 type-caption text-ink-secondary">
            Select all options that apply.
          </p>
        )}
      </div>

      {/* Optional Code Snippet (Output & Coding questions) */}
      {question.codeSnippet && (
        <CodeSnippetBox
          code={question.codeSnippet}
          language={question.codeLanguage}
        />
      )}

      {/* Single-choice MCQ, True/False & Output Questions */}
      {(question.type === 'mcq' ||
        question.type === 'output' ||
        question.type === 'true-false') &&
        question.options && (
          <div
            role="radiogroup"
            aria-label={`Options for Question ${question.order}`}
            className="flex flex-col gap-3"
          >
            {question.options.map((option) => {
              const isSelected = value === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => onChange(option.id)}
                  className={[
                    'flex min-h-control w-full items-center gap-3.5 rounded-card-compact border px-4 py-3 text-left transition-colors duration-200 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus',
                    isSelected
                      ? 'border-brand bg-brand-soft/70 ring-1 ring-brand/30'
                      : 'border-border bg-surface hover:border-brand/40 hover:bg-canvas/70',
                  ].join(' ')}
                >
                  {/* Radio indicator */}
                  <span
                    aria-hidden="true"
                    className={[
                      'inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-pill border transition-colors duration-200',
                      isSelected
                        ? 'border-brand bg-brand text-brand-foreground'
                        : 'border-border bg-surface',
                    ].join(' ')}
                  >
                    {isSelected && <Check className="h-3.5 w-3.5" strokeWidth={2.5} />}
                  </span>

                  {/* Option Letter Badge */}
                  <span
                    aria-hidden="true"
                    className={[
                      'inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-pill border font-mono type-caption font-bold',
                      isSelected
                        ? 'border-brand/30 bg-surface text-brand'
                        : 'border-border bg-canvas text-ink-secondary',
                    ].join(' ')}
                  >
                    {option.label}
                  </span>

                  {/* Option Text */}
                  <span
                    className={[
                      'type-body',
                      isSelected ? 'font-semibold text-ink' : 'font-medium text-ink',
                    ].join(' ')}
                  >
                    {option.text}
                  </span>
                </button>
              );
            })}
          </div>
        )}

      {/* Multiple-Select Questions */}
      {question.type === 'multiple-select' && question.options && (
        <div
          role="group"
          aria-label={`Multiple choice options for Question ${question.order}`}
          className="flex flex-col gap-3"
        >
          {question.options.map((option) => {
            const selectedList = Array.isArray(value) ? value : [];
            const isSelected = selectedList.includes(option.id);

            return (
              <button
                key={option.id}
                type="button"
                role="checkbox"
                aria-checked={isSelected}
                onClick={() => handleToggleMultiSelect(option.id)}
                className={[
                  'flex min-h-control w-full items-center gap-3.5 rounded-card-compact border px-4 py-3 text-left transition-colors duration-200 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus',
                  isSelected
                    ? 'border-brand bg-brand-soft/70 ring-1 ring-brand/30'
                    : 'border-border bg-surface hover:border-brand/40 hover:bg-canvas/70',
                ].join(' ')}
              >
                <span
                  aria-hidden="true"
                  className={[
                    'inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-sm border transition-colors duration-200',
                    isSelected
                      ? 'border-brand bg-brand text-brand-foreground'
                      : 'border-border bg-surface',
                  ].join(' ')}
                >
                  {isSelected && <Check className="h-3.5 w-3.5" strokeWidth={2.5} />}
                </span>

                <span
                  aria-hidden="true"
                  className={[
                    'inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-pill border font-mono type-caption font-bold',
                    isSelected
                      ? 'border-brand/30 bg-surface text-brand'
                      : 'border-border bg-canvas text-ink-secondary',
                  ].join(' ')}
                >
                  {option.label}
                </span>

                <span className="type-body font-medium text-ink">
                  {option.text}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* Fill-in-the-Blank Question */}
      {question.type === 'fill-blank' && (
        <div className="flex flex-col gap-2">
          <label
            htmlFor={`question-input-${question.id}`}
            className="type-small font-semibold text-ink"
          >
            Your Answer
          </label>
          <input
            id={`question-input-${question.id}`}
            type="text"
            value={typeof value === 'string' ? value : ''}
            onChange={(event) => onChange(event.target.value)}
            placeholder={question.inputPlaceholder ?? 'Type your answer here...'}
            className="min-h-cta w-full rounded-control border border-border bg-canvas px-4 font-mono type-body text-ink placeholder:text-ink-muted transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
          />
          <p className="type-caption text-ink-muted">
            Enter the exact keyword or operator without extra spaces.
          </p>
        </div>
      )}

      {/* Coding / Debugging Question */}
      {question.type === 'coding' &&
        (question.codeChallenge ? (
          <InteractiveCodeRunner
            editorId={question.id}
            label="Your Fixed Code"
            code={
              typeof value === 'string' && value.length > 0
                ? value
                : question.codeChallenge.starterCode
            }
            starterCode={question.codeChallenge.starterCode}
            placeholder={question.inputPlaceholder}
            hint={question.codeChallenge.hint}
            testCases={question.codeChallenge.testCases}
            onChange={(nextCode) => onChange(nextCode)}
            onRunComplete={(runResult) =>
              onCodingVerification?.(runResult.status === 'passed')
            }
          />
        ) : (
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor={`question-code-${question.id}`}
                className="type-small font-semibold text-ink"
              >
                Your Fixed Code
              </label>
              {question.starterCode && (
                <button
                  type="button"
                  onClick={() => onChange(question.starterCode ?? '')}
                  className="inline-flex items-center gap-1.5 rounded-control px-2.5 py-1 type-caption font-semibold text-brand hover:bg-brand-soft transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                >
                  <RotateCcw className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                  <span>Load Suggested Starter</span>
                </button>
              )}
            </div>
            <textarea
              id={`question-code-${question.id}`}
              rows={5}
              value={typeof value === 'string' ? value : ''}
              onChange={(event) => onChange(event.target.value)}
              placeholder={
                question.inputPlaceholder ?? 'Write or debug the JavaScript code...'
              }
              spellCheck={false}
              className="w-full rounded-card-compact border border-border bg-code-bg p-4 type-code text-code-ink placeholder:text-code-muted transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
            />
          </div>
        ))}

      {/* Interview Q&A Short Answer */}
      {question.type === 'interview-qa' && (
        <div className="flex flex-col gap-2">
          <label
            htmlFor={`question-qa-${question.id}`}
            className="type-small font-semibold text-ink"
          >
            Your Interview Answer
          </label>
          <textarea
            id={`question-qa-${question.id}`}
            rows={4}
            value={typeof value === 'string' ? value : ''}
            onChange={(event) => onChange(event.target.value)}
            placeholder={
              question.inputPlaceholder ??
              'Write a clear, concise answer as you would explain in an interview...'
            }
            className="w-full rounded-card-compact border border-border bg-canvas p-4 type-body text-ink placeholder:text-ink-muted transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
          />
          <p className="type-caption text-ink-muted">
            Tip: Mention key concepts clearly in 1–3 sentences.
          </p>
        </div>
      )}
    </div>
  );
}
