'use client';

import {AlertTriangle, Lightbulb, Sparkles} from 'lucide-react';
import type {RevisionKeyConcept} from '@/types/revision';

interface KeyConceptsProps {
  concepts: RevisionKeyConcept[];
}

export function KeyConcepts({concepts}: KeyConceptsProps) {
  return (
    <div className="flex flex-col gap-4">
      {concepts.map((concept, index) => (
        <article
          key={concept.id}
          className="rounded-card border border-border bg-surface p-card-mobile shadow-card sm:p-card-tablet lg:p-card-desktop"
        >
          <div className="flex items-start gap-3">
            <span
              aria-hidden="true"
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-control bg-brand-soft font-mono type-small font-bold text-brand tabular-nums"
            >
              {index + 1}
            </span>
            <div className="min-w-0 flex-1">
              <h3 className="type-h4 text-ink">{concept.title}</h3>
              <p className="mt-2 type-body text-ink-secondary">
                {concept.explanation}
              </p>

              {/* Interview-Ready Note */}
              <div className="mt-4 flex items-start gap-2.5 rounded-card-compact border border-brand/20 bg-brand-soft/50 p-3.5">
                <Lightbulb
                  className="mt-0.5 h-4 w-4 shrink-0 text-brand"
                  strokeWidth={2}
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <p className="type-caption font-semibold text-brand">
                    Interview-Ready Note
                  </p>
                  <p className="mt-0.5 type-small text-ink">
                    {concept.interviewNote}
                  </p>
                </div>
              </div>

              {/* Optional Common Mistake */}
              {concept.commonMistake && (
                <div className="mt-3 flex items-start gap-2.5 rounded-card-compact border border-warning/30 bg-warning-bg p-3.5">
                  <AlertTriangle
                    className="mt-0.5 h-4 w-4 shrink-0 text-warning-text"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <p className="type-caption font-semibold text-warning-text">
                      Watch Out
                    </p>
                    <p className="mt-0.5 type-small text-ink-secondary">
                      {concept.commonMistake}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </article>
      ))}

      {concepts.length === 0 && (
        <div className="rounded-card border border-border bg-surface p-card-desktop text-center shadow-card">
          <Sparkles className="mx-auto h-6 w-6 text-brand" aria-hidden="true" />
          <p className="mt-2 type-small text-ink-secondary">
            Key concepts for this topic are summarized in the Summary tab.
          </p>
        </div>
      )}
    </div>
  );
}
