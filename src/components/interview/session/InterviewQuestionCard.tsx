'use client';

import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Eye,
  EyeOff,
  UserCheck,
} from 'lucide-react';
import {InteractiveCodeRunner} from '@/components/code/InteractiveCodeRunner';
import {Button} from '@/components/ui/Button';
import type {
  ConfidenceLevel,
  InterviewQuestion,
  SelfAssessment,
} from '@/types/interview';
import {AnswerEditor} from './AnswerEditor';
import {ConfidenceSelector} from './ConfidenceSelector';
import {ModelAnswerPanel} from './ModelAnswerPanel';

interface InterviewQuestionCardProps {
  question: InterviewQuestion;
  questionNumber: number;
  totalQuestions: number;
  answerText: string;
  assessment: SelfAssessment;
  showModelAnswer: boolean;
  isFirst: boolean;
  isLast: boolean;
  isCompleted: boolean;
  onAnswerChange: (nextText: string) => void;
  onToggleModelAnswer: () => void;
  onToggleRevisionFlag: () => void;
  onSelectConfidence: (level: ConfidenceLevel) => void;
  onPrevious: () => void;
  onNext: () => void;
}

export function InterviewQuestionCard({
  question,
  questionNumber,
  totalQuestions,
  answerText,
  assessment,
  showModelAnswer,
  isFirst,
  isLast,
  isCompleted,
  onAnswerChange,
  onToggleModelAnswer,
  onToggleRevisionFlag,
  onSelectConfidence,
  onPrevious,
  onNext,
}: InterviewQuestionCardProps) {
  return (
    <section
      aria-label={`Question ${questionNumber} of ${totalQuestions}`}
      className="flex min-w-0 flex-1 flex-col gap-5 rounded-card border border-border bg-surface p-card-mobile shadow-card sm:p-card-tablet lg:p-card-desktop"
    >
      {/* Question Number & Type Meta Row */}
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center rounded-control bg-brand-soft px-3 py-1 type-small font-semibold text-brand tabular-nums whitespace-nowrap">
            Question {questionNumber} of {totalQuestions}
          </span>
          <span className="type-caption text-ink-muted">
            &bull; {question.topicLabel}
          </span>
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-control bg-brand-soft/65 px-3 py-1 type-caption font-semibold text-ink-secondary whitespace-nowrap">
          <UserCheck className="h-3.5 w-3.5 text-brand" strokeWidth={2} aria-hidden="true" />
          <span>{question.typeLabel}</span>
        </span>
      </div>

      {/* Interview Question Text */}
      <h2 className="type-h2 text-ink">{question.question}</h2>

      {/* Interactive Code Runner for Coding Practice, or Answer Textarea for Q&A */}
      {question.codeChallenge ? (
        <InteractiveCodeRunner
          editorId={question.id}
          label="Your Code Solution"
          code={answerText.length > 0 ? answerText : question.codeChallenge.starterCode}
          starterCode={question.codeChallenge.starterCode}
          hint={question.codeChallenge.hint}
          testCases={question.codeChallenge.testCases}
          disabled={isCompleted}
          onChange={onAnswerChange}
        />
      ) : (
        <AnswerEditor
          questionId={question.id}
          value={answerText}
          onChange={onAnswerChange}
          disabled={isCompleted}
        />
      )}

      {/* Action Controls: Show Model Answer + Independent Mark for Revision Toggle */}
      <div className="flex flex-wrap items-center gap-3">
        <Button
          variant="primary"
          size="md"
          onClick={onToggleModelAnswer}
          aria-expanded={showModelAnswer}
          leftIcon={
            showModelAnswer ? (
              <EyeOff className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
            ) : (
              <Eye className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
            )
          }
        >
          {showModelAnswer ? 'Hide Model Answer' : 'Show Model Answer'}
        </Button>

        <button
          type="button"
          onClick={onToggleRevisionFlag}
          aria-pressed={assessment.markedForRevision}
          disabled={isCompleted}
          className={[
            'inline-flex min-h-control items-center gap-2 rounded-control border px-btn-x type-small font-semibold whitespace-nowrap transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus disabled:opacity-60 disabled:cursor-not-allowed',
            assessment.markedForRevision
              ? 'border-warning/50 bg-warning-bg text-warning-text'
              : 'border-border bg-surface text-ink hover:border-brand/50 hover:bg-subtle',
          ].join(' ')}
        >
          <Bookmark
            className={[
              'h-4 w-4 shrink-0',
              assessment.markedForRevision ? 'fill-current text-warning-text' : 'text-brand',
            ].join(' ')}
            strokeWidth={2}
            aria-hidden="true"
          />
          <span>
            {assessment.markedForRevision
              ? 'Marked for Revision'
              : 'Mark for Revision'}
          </span>
        </button>
      </div>

      {/* Expandable Model Answer Panel */}
      {showModelAnswer && (
        <ModelAnswerPanel modelAnswer={question.modelAnswer} />
      )}

      {/* Self-Assessment Confidence Row */}
      <ConfidenceSelector
        value={assessment.confidence}
        onChange={onSelectConfidence}
        disabled={isCompleted}
      />

      {/* Footer Previous / Next Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
        <Button
          variant="secondary"
          size="md"
          disabled={isFirst}
          onClick={onPrevious}
          leftIcon={
            <ArrowLeft className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
          }
        >
          Previous
        </Button>

        <Button
          variant="primary"
          size="md"
          disabled={isLast}
          onClick={onNext}
          rightIcon={
            <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
          }
        >
          Next Question
        </Button>
      </div>
    </section>
  );
}
