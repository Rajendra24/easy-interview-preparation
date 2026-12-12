'use client';

import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Lightbulb,
  Play,
  RotateCcw,
  Target,
} from 'lucide-react';
import {Button} from '@/components/ui/Button';
import {formatSubmissionTimestamp} from '@/lib/practiceScoring';
import type {PracticeTestDefinition, TestResult} from '@/types/practice';
import {AnswerReview} from './AnswerReview';
import {ScoreSummary} from './ScoreSummary';
import {TestBreadcrumbHeader} from './TestBreadcrumbHeader';
import {TopicPerformance} from './TopicPerformance';

interface TestResultProps {
  test: PracticeTestDefinition;
  result: TestResult;
  onRetakeTest: () => void;
  onPracticeWeakAreas: () => void;
}

export function TestResult({
  test,
  result,
  onRetakeTest,
  onPracticeWeakAreas,
}: TestResultProps) {
  return (
    <div className="flex flex-col gap-field-gap">
      {/* Breadcrumb */}
      <TestBreadcrumbHeader
        subjectName={test.subjectName}
        testTitle={test.title}
      />

      {/* Result Header + Actions */}
      <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-start gap-3.5">
          <span
            aria-hidden="true"
            className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-card-compact border border-warning/30 bg-warning-soft font-mono type-h4 font-bold text-warning-text"
          >
            {test.subjectCode}
          </span>
          <div className="min-w-0">
            <h1 className="type-h1 text-ink">{test.title}</h1>
            <p className="mt-1 inline-flex flex-wrap items-center gap-1.5 type-small text-ink-secondary">
              <CheckCircle2
                className="h-4 w-4 shrink-0 text-success"
                strokeWidth={2}
                aria-hidden="true"
              />
              <span className="font-semibold text-ink">Test Completed</span>
              <span aria-hidden="true">&bull;</span>
              <span>
                Submitted on {formatSubmissionTimestamp(result.submittedAt)}
              </span>
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Button
            variant="secondary"
            size="md"
            onClick={onRetakeTest}
            leftIcon={<RotateCcw className="h-4 w-4" strokeWidth={2} aria-hidden="true" />}
          >
            Retake Test
          </Button>

          <Button
            variant="primary"
            size="md"
            onClick={onRetakeTest}
            leftIcon={<Play className="h-4 w-4" strokeWidth={2} aria-hidden="true" />}
          >
            Practice Again
          </Button>
        </div>
      </header>

      {/* Score Summary Card */}
      <ScoreSummary result={result} />

      {/* Middle Split: Topic-wise Performance + Key Insights */}
      <div className="grid grid-cols-1 items-stretch gap-field-gap lg:grid-cols-12">
        <div className="lg:col-span-7">
          <TopicPerformance topics={result.topicPerformance} />
        </div>

        <section
          aria-labelledby="key-insights-heading"
          className="flex flex-col justify-between gap-4 rounded-card border border-border bg-surface p-card-mobile shadow-card sm:p-card-tablet lg:col-span-5 lg:p-card-desktop"
        >
          <div>
            <div className="flex items-center gap-2">
              <Lightbulb
                className="h-icon-md w-icon-md shrink-0 text-warning-text"
                strokeWidth={2}
                aria-hidden="true"
              />
              <h2 id="key-insights-heading" className="type-h4 text-ink">
                Key Insights
              </h2>
            </div>

            <ul className="mt-4 flex flex-col gap-3">
              {result.insights.map((insight) => (
                <li
                  key={insight}
                  className="flex items-start gap-2.5 type-small text-ink"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-success"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                  <span>{insight}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-2">
            <Button
              variant="secondary"
              size="md"
              onClick={onPracticeWeakAreas}
              leftIcon={<Target className="h-4 w-4 text-brand" strokeWidth={2} aria-hidden="true" />}
              rightIcon={<ArrowRight className="h-4 w-4 text-brand" strokeWidth={2} aria-hidden="true" />}
              className="w-full sm:w-auto"
            >
              Practice Weak Areas
            </Button>
          </div>
        </section>
      </div>

      {/* Question Review & Explanations */}
      <AnswerReview
        questions={test.questions}
        questionResults={result.questionResults}
      />

      {/* Footer Back Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/practice"
          className="inline-flex min-h-control items-center gap-2 rounded-control border border-border bg-surface px-btn-x type-small font-semibold text-ink hover:border-brand/50 hover:bg-subtle transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
        >
          <ArrowLeft className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
          <span>Back to Practice Tests</span>
        </Link>
      </div>
    </div>
  );
}
