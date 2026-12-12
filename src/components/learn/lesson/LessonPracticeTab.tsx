'use client';

import {useState} from 'react';
import {CheckCircle2, RotateCcw, XCircle} from 'lucide-react';
import {Button} from '@/components/ui/Button';
import type {LessonPracticeQuestion} from '@/types/lesson';

interface LessonPracticeTabProps {
  sectionTitle: string;
  questions: LessonPracticeQuestion[];
}

export function LessonPracticeTab({
  sectionTitle,
  questions,
}: LessonPracticeTabProps) {
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const answeredCount = Object.keys(answers).length;
  const correctCount = questions.filter(
    (q) => answers[q.id] === q.correctIndex,
  ).length;

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="type-h3 text-ink">{sectionTitle} — Quick Practice</h2>
          <p className="mt-0.5 type-small text-ink-secondary">
            Check your understanding with focused concept questions for this section.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="rounded-control border border-border bg-brand-soft px-3 py-1 font-mono type-caption font-semibold tabular-nums text-brand">
            Score: {correctCount}/{questions.length}
          </span>
          {answeredCount > 0 && (
            <Button
              type="button"
              variant="secondary"
              onClick={() => setAnswers({})}
              leftIcon={
                <RotateCcw className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
              }
            >
              Retry
            </Button>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-4">
        {questions.map((item, qIndex) => {
          const selected = answers[item.id];
          const isAnswered = selected !== undefined;

          return (
            <div
              key={item.id}
              className="rounded-card-compact border border-border bg-canvas/50 p-4"
            >
              <p className="type-small font-semibold text-ink">
                {qIndex + 1}. {item.question}
              </p>

              <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {item.options.map((option, optIndex) => {
                  const isChosen = selected === optIndex;
                  const isCorrect = optIndex === item.correctIndex;

                  let optionStyle =
                    'border-border bg-surface text-ink hover:border-brand/50 hover:bg-subtle/60';
                  if (isAnswered) {
                    if (isCorrect) {
                      optionStyle =
                        'border-success bg-success-bg text-success-text font-semibold';
                    } else if (isChosen) {
                      optionStyle =
                        'border-error bg-error-bg text-error-text font-semibold';
                    } else {
                      optionStyle = 'border-border/60 bg-surface/60 text-ink-muted';
                    }
                  }

                  return (
                    <button
                      key={option}
                      type="button"
                      disabled={isAnswered}
                      onClick={() =>
                        setAnswers((prev) => ({...prev, [item.id]: optIndex}))
                      }
                      className={[
                        'flex min-h-control items-center justify-between gap-2 rounded-control border px-3.5 py-2 text-left type-small transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus',
                        isAnswered ? 'cursor-default' : 'cursor-pointer',
                        optionStyle,
                      ].join(' ')}
                    >
                      <span>{option}</span>
                      {isAnswered && isCorrect && (
                        <CheckCircle2
                          className="h-4 w-4 shrink-0 text-success"
                          strokeWidth={2}
                          aria-hidden="true"
                        />
                      )}
                      {isAnswered && isChosen && !isCorrect && (
                        <XCircle
                          className="h-4 w-4 shrink-0 text-error"
                          strokeWidth={2}
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              {isAnswered && (
                <p className="mt-3 rounded-control border border-border bg-surface px-3 py-2 type-caption text-ink-secondary">
                  <span className="font-semibold text-ink">Explanation: </span>
                  {item.explanation}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
