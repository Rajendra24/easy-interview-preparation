'use client';

import Link from 'next/link';
import {
  ArrowLeft,
  ArrowLeftRight,
  BookOpen,
  CheckCircle2,
  Clock,
  FileText,
  Info,
  Layers,
  Play,
} from 'lucide-react';
import {AlertBanner} from '@/components/ui/AlertBanner';
import {Button} from '@/components/ui/Button';
import {getTotalMarks} from '@/lib/practiceScoring';
import type {PracticeTestDefinition} from '@/types/practice';
import {TestBreadcrumbHeader} from './TestBreadcrumbHeader';
import {TestDetails} from './TestDetails';

interface TestInstructionsProps {
  test: PracticeTestDefinition;
  isRetake: boolean;
  hasInProgressAttempt: boolean;
  noticeMessage?: string | null;
  onStartFresh: () => void;
  onContinueAttempt?: () => void;
}

const INSTRUCTION_ICONS = [BookOpen, ArrowLeftRight, CheckCircle2, Clock];

export function TestInstructions({
  test,
  isRetake,
  hasInProgressAttempt,
  noticeMessage,
  onStartFresh,
  onContinueAttempt,
}: TestInstructionsProps) {
  const totalMarks = getTotalMarks(test);

  return (
    <div className="flex flex-col gap-field-gap">
      {/* Breadcrumb */}
      <TestBreadcrumbHeader
        subjectName={test.subjectName}
        testTitle={test.title}
      />

      {/* Optional Transition / Retake Notice */}
      {noticeMessage && <AlertBanner tone="info" message={noticeMessage} />}

      {isRetake && !noticeMessage && (
        <AlertBanner
          tone="info"
          message="Retake mode ready: starting this test will begin a fresh attempt with reset answers and timer."
        />
      )}

      {/* Title Banner */}
      <header className="flex items-start gap-3.5">
        <span
          aria-hidden="true"
          className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-card-compact border border-warning/30 bg-warning-soft font-mono type-h4 font-bold text-warning-text"
        >
          {test.subjectCode}
        </span>
        <div className="min-w-0">
          <h1 className="type-h1 text-ink">{test.title}</h1>
          <p className="mt-1 type-small text-ink-secondary">{test.description}</p>
        </div>
      </header>

      {/* Main Two-Column Instructions Layout */}
      <div className="grid grid-cols-1 items-start gap-field-gap lg:grid-cols-12">
        {/* Left: Test Instructions & Important Rules */}
        <section
          aria-labelledby="test-instructions-heading"
          className="flex flex-col gap-field-gap rounded-card border border-border bg-surface p-card-mobile shadow-card sm:p-card-tablet lg:col-span-8 lg:p-card-desktop"
        >
          <div className="flex items-center gap-2.5 rounded-card-compact bg-brand-soft px-4 py-3">
            <FileText
              className="h-icon-md w-icon-md shrink-0 text-brand"
              strokeWidth={1.85}
              aria-hidden="true"
            />
            <h2 id="test-instructions-heading" className="type-h3 text-ink">
              Test Instructions
            </h2>
          </div>

          <ul className="divide-y divide-border">
            {test.instructions.map((text, index) => {
              const Icon =
                INSTRUCTION_ICONS[index % INSTRUCTION_ICONS.length] ?? BookOpen;
              return (
                <li
                  key={text}
                  className="flex items-center gap-3.5 py-3.5 first:pt-1 last:pb-1"
                >
                  <span
                    aria-hidden="true"
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-control bg-brand-soft text-brand"
                  >
                    <Icon className="h-icon-sm w-icon-sm" strokeWidth={1.85} />
                  </span>
                  <p className="type-body text-ink">{text}</p>
                </li>
              );
            })}
          </ul>

          {/* Important Rules Callout */}
          <div className="rounded-card-compact border border-warning/30 bg-warning-bg p-4 sm:p-5">
            <div className="flex items-center gap-2 text-warning-text">
              <Info className="h-icon-md w-icon-md shrink-0" strokeWidth={2} aria-hidden="true" />
              <h3 className="type-h4 text-warning-text">Important Rules</h3>
            </div>

            <ul className="mt-3 flex flex-col gap-2 pl-1">
              {test.importantRules.map((rule) => (
                <li
                  key={rule}
                  className="flex items-start gap-2.5 type-small text-ink"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-pill bg-brand-accent"
                  />
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Right: Test Details & Topics Covered */}
        <aside
          aria-label="Test overview and covered topics"
          className="flex flex-col gap-field-gap lg:col-span-4"
        >
          <TestDetails
            mode="instructions"
            totalQuestions={test.questions.length}
            totalMarks={totalMarks}
            durationMinutes={test.durationMinutes}
            questionTypesLabel={test.questionTypesLabel}
            attemptsLabel={test.attemptsLabel}
          />

          <section
            aria-labelledby="topics-covered-heading"
            className="rounded-card border border-border bg-surface p-card-mobile shadow-card sm:p-card-tablet lg:p-card-desktop"
          >
            <div className="flex items-center gap-2">
              <Layers
                className="h-icon-md w-icon-md shrink-0 text-brand"
                strokeWidth={1.85}
                aria-hidden="true"
              />
              <h2 id="topics-covered-heading" className="type-h4 text-ink">
                Topics Covered
              </h2>
            </div>

            <ul className="mt-4 flex flex-col gap-2.5">
              {test.topicsCovered.map((topic) => (
                <li
                  key={topic}
                  className="flex items-center gap-2.5 type-small text-ink"
                >
                  <CheckCircle2
                    className="h-icon-sm w-icon-sm shrink-0 text-success"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                  <span>{topic}</span>
                </li>
              ))}
            </ul>
          </section>
        </aside>
      </div>

      {/* Bottom Action Bar */}
      <footer className="flex flex-col-reverse gap-3 rounded-card border border-border bg-surface p-card-mobile shadow-card sm:flex-row sm:items-center sm:justify-between sm:p-card-tablet lg:px-card-desktop">
        <Link
          href="/practice"
          className="inline-flex min-h-control items-center justify-center gap-2 rounded-control border border-border bg-surface px-btn-x type-small font-semibold text-ink hover:border-brand/50 hover:bg-subtle transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
        >
          <ArrowLeft className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
          <span>Back to Practice Tests</span>
        </Link>

        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
          {hasInProgressAttempt && !isRetake && onContinueAttempt && (
            <Button
              variant="secondary"
              size="lg"
              onClick={onContinueAttempt}
            >
              Resume Saved Attempt
            </Button>
          )}

          <Button
            variant="primary"
            size="lg"
            onClick={onStartFresh}
            leftIcon={<Play className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />}
            className="sm:min-w-52"
          >
            Start Test
          </Button>
        </div>
      </footer>
    </div>
  );
}
