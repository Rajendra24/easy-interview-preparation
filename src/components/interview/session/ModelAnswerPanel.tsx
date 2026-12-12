'use client';

import {BookOpen, CheckCircle2, Code2, Lightbulb} from 'lucide-react';
import {CodeSnippetBox} from '@/components/practice/test/CodeSnippetBox';
import type {InterviewModelAnswer} from '@/types/interview';

interface ModelAnswerPanelProps {
  modelAnswer: InterviewModelAnswer;
}

export function ModelAnswerPanel({modelAnswer}: ModelAnswerPanelProps) {
  return (
    <section
      aria-label="Model interview answer"
      className="flex flex-col gap-4 rounded-card-compact border border-brand/25 bg-brand-soft/40 p-4 sm:p-5"
    >
      {/* Interview-ready Simple Answer */}
      <div>
        <div className="flex items-center gap-2 text-brand">
          <BookOpen className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
          <h3 className="type-small font-bold text-ink">
            Interview-Ready Answer
          </h3>
        </div>
        <p className="mt-2 type-body text-ink">{modelAnswer.simpleAnswer}</p>
      </div>

      {/* Detailed Explanation */}
      <div className="border-t border-border pt-3.5">
        <div className="flex items-center gap-2 text-brand">
          <Lightbulb
            className="h-4 w-4 shrink-0 text-warning-text"
            strokeWidth={2}
            aria-hidden="true"
          />
          <h4 className="type-small font-bold text-ink">
            Detailed Explanation
          </h4>
        </div>
        <p className="mt-1.5 type-small text-ink-secondary">
          {modelAnswer.detailedExplanation}
        </p>
      </div>

      {/* Optional Code Example reusing existing CodeSnippetBox */}
      {modelAnswer.codeExample && (
        <div className="flex flex-col gap-2 border-t border-border pt-3.5">
          <div className="flex items-center gap-2 text-brand">
            <Code2 className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
            <h4 className="type-small font-bold text-ink">Code Example</h4>
          </div>
          <CodeSnippetBox
            code={modelAnswer.codeExample}
            language={modelAnswer.codeLanguage ?? 'javascript'}
          />
        </div>
      )}

      {/* Key Points to Remember */}
      <div className="border-t border-border pt-3.5">
        <h4 className="type-small font-bold text-ink">
          Key Points to Remember
        </h4>
        <ul className="mt-2.5 flex flex-col gap-2">
          {modelAnswer.keyPoints.map((point) => (
            <li
              key={point}
              className="flex items-start gap-2 type-small text-ink-secondary"
            >
              <CheckCircle2
                className="mt-0.5 h-4 w-4 shrink-0 text-success"
                strokeWidth={2}
                aria-hidden="true"
              />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
