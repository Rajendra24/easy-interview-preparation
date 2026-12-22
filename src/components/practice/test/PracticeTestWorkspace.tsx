'use client';

import Link from 'next/link';
import {useCallback, useEffect, useState} from 'react';
import {useRouter, useSearchParams} from 'next/navigation';
import {AlertCircle, ArrowLeft} from 'lucide-react';
import {
  getStoredTestRecord,
  resolveAnyPracticeTestById,
  saveActiveTestAttempt,
  startFreshTestAttempt,
  submitActiveTestAttempt,
} from '@/lib/practiceStorage';
import type {
  PracticeTestDefinition,
  PracticeTestView,
  StoredTestRecord,
  TestAttempt as TestAttemptState,
} from '@/types/practice';
import {TestAttempt} from './TestAttempt';
import {TestInstructions} from './TestInstructions';
import {TestResult} from './TestResult';

interface PracticeTestWorkspaceProps {
  test?: PracticeTestDefinition | null;
  testId?: string;
}

function parseViewParam(rawView: string | null): PracticeTestView | null {
  if (rawView === 'instructions' || rawView === 'attempt' || rawView === 'result') {
    return rawView;
  }
  return null;
}

export function PracticeTestWorkspace({
  test: initialTest = null,
  testId,
}: PracticeTestWorkspaceProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const targetId = initialTest?.id ?? testId ?? '';
  const rawView = searchParams.get('view');
  const parsedView = parseViewParam(rawView);
  const isRetake = searchParams.get('retake') === '1';

  const [resolvedTest, setResolvedTest] =
    useState<PracticeTestDefinition | null>(initialTest);
  const [notFound, setNotFound] = useState(false);
  const [record, setRecord] = useState<StoredTestRecord | null>(null);
  const [transitionNotice, setTransitionNotice] = useState<string | null>(null);

  // Hydrate static or localStorage Custom Test definition + persisted attempt/result state
  useEffect(() => {
    const matched = initialTest ?? resolveAnyPracticeTestById(targetId);
    if (!matched) {
      setResolvedTest(null);
      setNotFound(true);
      return;
    }
    setNotFound(false);
    setResolvedTest(matched);
    setRecord(getStoredTestRecord(matched.id));
  }, [initialTest, targetId]);

  // Keep URL query parameter synchronized and block invalid view transitions
  useEffect(() => {
    if (!resolvedTest || !record) return;

    if (!parsedView) {
      router.replace(`/practice/${resolvedTest.id}?view=instructions`);
      return;
    }

    if (parsedView === 'result' && !record.latestResult) {
      setTransitionNotice(
        'Results are available after you complete and submit this practice test.',
      );
      router.replace(`/practice/${resolvedTest.id}?view=instructions`);
      return;
    }

    if (parsedView === 'attempt' && !record.activeAttempt) {
      setTransitionNotice(
        'Review the test instructions and click Start Test to begin a timed attempt.',
      );
      router.replace(`/practice/${resolvedTest.id}?view=instructions`);
    }
  }, [parsedView, record, resolvedTest, router]);

  const handleStartFresh = useCallback(() => {
    if (!resolvedTest) return;
    setTransitionNotice(null);
    const updated = startFreshTestAttempt(resolvedTest.id);
    setRecord(updated);
    router.push(`/practice/${resolvedTest.id}?view=attempt`);
  }, [resolvedTest, router]);

  const handleContinueAttempt = useCallback(() => {
    if (!resolvedTest) return;
    setTransitionNotice(null);
    router.push(`/practice/${resolvedTest.id}?view=attempt`);
  }, [resolvedTest, router]);

  const handleSaveAttempt = useCallback((attempt: TestAttemptState) => {
    const updated = saveActiveTestAttempt(attempt);
    setRecord(updated);
  }, []);

  const handleSubmitAttempt = useCallback(
    (attempt: TestAttemptState) => {
      if (!resolvedTest) return;
      setTransitionNotice(null);
      const {record: updated} = submitActiveTestAttempt(attempt);
      setRecord(updated);
      router.replace(`/practice/${resolvedTest.id}?view=result`);
    },
    [resolvedTest, router],
  );

  const handleRetakeTest = useCallback(() => {
    if (!resolvedTest) return;
    setTransitionNotice(null);
    router.push(`/practice/${resolvedTest.id}?view=instructions&retake=1`);
  }, [resolvedTest, router]);

  const handlePracticeWeakAreas = useCallback(() => {
    if (!resolvedTest) return;
    const targetTestId = resolvedTest.weakAreaTargetTestId ?? resolvedTest.id;
    router.push(`/practice/${targetTestId}?view=instructions`);
  }, [resolvedTest, router]);

  if (notFound) {
    return (
      <section
        aria-labelledby="custom-test-not-found-heading"
        className="mx-auto flex max-w-xl flex-col items-center gap-4 rounded-card border border-border bg-surface p-card-mobile text-center shadow-card sm:p-card-desktop"
      >
        <span
          aria-hidden="true"
          className="inline-flex h-12 w-12 items-center justify-center rounded-card-compact bg-error-bg text-error-text"
        >
          <AlertCircle className="h-6 w-6" strokeWidth={2} />
        </span>

        <div>
          <h1 id="custom-test-not-found-heading" className="type-h2 text-ink">
            Practice Test Not Found
          </h1>
          <p className="mt-2 type-small text-ink-secondary">
            We couldn&apos;t find a practice test matching &ldquo;{targetId}&rdquo;.
            Please choose an available test or create a new Custom Test from Practice Tests.
          </p>
        </div>

        <Link
          href="/practice"
          className="mt-2 inline-flex min-h-control items-center gap-2 rounded-control bg-brand px-btn-x type-small font-semibold text-brand-foreground shadow-header hover:bg-brand-hover transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
        >
          <ArrowLeft className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
          <span>Back to Practice Tests</span>
        </Link>
      </section>
    );
  }

  // Initial client hydration skeleton matching card surface tokens
  if (!resolvedTest || !record) {
    return (
      <div
        aria-busy="true"
        aria-label="Loading practice test"
        className="flex flex-col gap-field-gap"
      >
        <div className="h-6 w-64 animate-pulse rounded-control bg-border/60" />
        <div className="h-24 w-full animate-pulse rounded-card border border-border bg-surface" />
        <div className="grid grid-cols-1 gap-field-gap lg:grid-cols-12">
          <div className="h-96 animate-pulse rounded-card border border-border bg-surface lg:col-span-8" />
          <div className="h-96 animate-pulse rounded-card border border-border bg-surface lg:col-span-4" />
        </div>
      </div>
    );
  }

  const effectiveView: PracticeTestView = parsedView ?? 'instructions';

  if (effectiveView === 'attempt' && record.activeAttempt) {
    return (
      <TestAttempt
        key={`${resolvedTest.id}-attempt-${record.activeAttempt.attemptNumber}`}
        test={resolvedTest}
        initialAttempt={record.activeAttempt}
        onSaveAttempt={handleSaveAttempt}
        onSubmitAttempt={handleSubmitAttempt}
      />
    );
  }

  if (effectiveView === 'result' && record.latestResult) {
    return (
      <TestResult
        test={resolvedTest}
        result={record.latestResult}
        onRetakeTest={handleRetakeTest}
        onPracticeWeakAreas={handlePracticeWeakAreas}
      />
    );
  }

  return (
    <TestInstructions
      test={resolvedTest}
      isRetake={isRetake}
      hasInProgressAttempt={Boolean(record.activeAttempt)}
      noticeMessage={transitionNotice}
      onStartFresh={handleStartFresh}
      onContinueAttempt={handleContinueAttempt}
    />
  );
}
