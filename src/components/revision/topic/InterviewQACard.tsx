'use client';

import {useState} from 'react';
import {CheckCircle2, ChevronDown, ChevronUp, HelpCircle} from 'lucide-react';
import {CodeSnippetBox} from '@/components/practice/test/CodeSnippetBox';
import type {RevisionInterviewQA} from '@/types/revision';

interface InterviewQACardProps {
  questions: RevisionInterviewQA[];
  practicedIds: string[];
  onTogglePracticed: (qaId: string) => void;
}

export function InterviewQACard({
  questions,
  practicedIds,
  onTogglePracticed,
}: InterviewQACardProps) {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>(() =>
    questions[0] ? {[questions[0].id]: true} : {},
  );

  function toggleExpand(id: string) {
    setExpandedIds((prev) => ({...prev, [id]: !prev[id]}));
  }

  return (
    <div className="flex flex-col gap-3.5">
      {questions.map((item, index) => {
        const isOpen = Boolean(expandedIds[item.id]);
        const isPracticed = practicedIds.includes(item.id);

        return (
          <article
            key={item.id}
            className="overflow-hidden rounded-card border border-border bg-surface shadow-card"
          >
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => toggleExpand(item.id)}
              className="flex w-full items-start justify-between gap-3 p-card-mobile text-left hover:bg-subtle/40 transition-colors duration-200 cursor-pointer sm:p-card-tablet focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-focus"
            >
              <div className="flex min-w-0 items-start gap-3">
                <span
                  aria-hidden="true"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-control bg-brand-soft font-mono type-caption font-bold text-brand tabular-nums"
                >
                  Q{index + 1}
                </span>
                <div className="min-w-0">
                  <p className="type-h4 text-ink">{item.question}</p>
                  <div className="mt-1.5 flex flex-wrap items-center gap-2 type-caption text-ink-secondary">
                    <span>{item.difficultyLabel}</span>
                    {isPracticed && (
                      <>
                        <span aria-hidden="true">&middot;</span>
                        <span className="inline-flex items-center gap-1 font-semibold text-success-text">
                          <CheckCircle2
                            className="h-3.5 w-3.5"
                            strokeWidth={2}
                            aria-hidden="true"
                          />
                          <span>Reviewed</span>
                        </span>
                      </>
                    )}
                  </div>
                </div>
              </div>

              <span className="mt-1 shrink-0 text-ink-muted">
                {isOpen ? (
                  <ChevronUp className="h-icon-sm w-icon-sm" strokeWidth={2} aria-hidden="true" />
                ) : (
                  <ChevronDown className="h-icon-sm w-icon-sm" strokeWidth={2} aria-hidden="true" />
                )}
              </span>
            </button>

            {isOpen && (
              <div className="flex flex-col gap-4 border-t border-border p-card-mobile sm:p-card-tablet">
                <div className="flex items-start gap-2.5">
                  <HelpCircle
                    className="mt-1 h-4 w-4 shrink-0 text-brand"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                  <p className="type-body text-ink-secondary">{item.answer}</p>
                </div>

                {item.codeExample && (
                  <CodeSnippetBox
                    code={item.codeExample}
                    language="javascript"
                  />
                )}

                <div className="flex justify-end border-t border-border pt-3">
                  <button
                    type="button"
                    onClick={() => onTogglePracticed(item.id)}
                    className={[
                      'inline-flex min-h-control items-center gap-1.5 rounded-control border px-3.5 type-small font-semibold transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus',
                      isPracticed
                        ? 'border-success/30 bg-success-bg text-success-text'
                        : 'border-border bg-surface text-ink hover:border-brand/50 hover:bg-subtle',
                    ].join(' ')}
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                    <span>{isPracticed ? 'Reviewed' : 'Mark as Reviewed'}</span>
                  </button>
                </div>
              </div>
            )}
          </article>
        );
      })}
    </div>
  );
}
