'use client';

import {useCallback, useEffect, useState} from 'react';
import {useRouter, useSearchParams} from 'next/navigation';
import {
  getStoredTestRecord,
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
  test: PracticeTestDefinition;
}

function parseViewParam(rawView: string | null): PracticeTestView | null {
  if (rawView === 'instructions' || rawView === 'attempt' || rawView === 'result') {
    return rawView;
  }
  return null;
}

export function PracticeTestWorkspace({test}: PracticeTestWorkspaceProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const rawView = searchParams.get('view');
  const parsedView = parseViewParam(rawView);
  const isRetake = searchParams.get('retake') === '1';

  const [record, setRecord] = useState<StoredTestRecord | null>(null);
  const [transitionNotice, setTransitionNotice] = useState<string | null>(null);

  // Hydrate persisted mock attempt & result state from localStorage
  useEffect(() => {
    setRecord(getStoredTestRecord(test.id));
  }, [test.id]);

  // Keep URL query parameter synchronized and block invalid view transitions
  useEffect(() => {
    if (!record) return;

    if (!parsedView) {
      router.replace(`/practice/${test.id}?view=instructions`);
      return;
    }

    if (parsedView === 'result' && !record.latestResult) {
      setTransitionNotice(
        'Results are available after you complete and submit this practice test.',
      );
      router.replace(`/practice/${test.id}?view=instructions`);
      return;
    }

    if (parsedView === 'attempt' && !record.activeAttempt) {
      setTransitionNotice(
        'Review the test instructions and click Start Test to begin a timed attempt.',
      );
      router.replace(`/practice/${test.id}?view=instructions`);
    }
  }, [parsedView, record, router, test.id]);

  const handleStartFresh = useCallback(() => {
    setTransitionNotice(null);
    const updated = startFreshTestAttempt(test.id);
    setRecord(updated);
    router.push(`/practice/${test.id}?view=attempt`);
  }, [router, test.id]);

  const handleContinueAttempt = useCallback(() => {
    setTransitionNotice(null);
    router.push(`/practice/${test.id}?view=attempt`);
  }, [router, test.id]);

  const handleSaveAttempt = useCallback((attempt: TestAttemptState) => {
    const updated = saveActiveTestAttempt(attempt);
    setRecord(updated);
  }, []);

  const handleSubmitAttempt = useCallback(
    (attempt: TestAttemptState) => {
      setTransitionNotice(null);
      const {record: updated} = submitActiveTestAttempt(attempt);
      setRecord(updated);
      router.replace(`/practice/${test.id}?view=result`);
    },
    [router, test.id],
  );

  const handleRetakeTest = useCallback(() => {
    setTransitionNotice(null);
    router.push(`/practice/${test.id}?view=instructions&retake=1`);
  }, [router, test.id]);

  const handlePracticeWeakAreas = useCallback(() => {
    const targetTestId = test.weakAreaTargetTestId ?? test.id;
    router.push(`/practice/${targetTestId}?view=instructions`);
  }, [router, test.id, test.weakAreaTargetTestId]);

  // Initial client hydration skeleton matching card surface tokens
  if (!record) {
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
        key={`${test.id}-attempt-${record.activeAttempt.attemptNumber}`}
        test={test}
        initialAttempt={record.activeAttempt}
        onSaveAttempt={handleSaveAttempt}
        onSubmitAttempt={handleSubmitAttempt}
      />
    );
  }

  if (effectiveView === 'result' && record.latestResult) {
    return (
      <TestResult
        test={test}
        result={record.latestResult}
        onRetakeTest={handleRetakeTest}
        onPracticeWeakAreas={handlePracticeWeakAreas}
      />
    );
  }

  return (
    <TestInstructions
      test={test}
      isRetake={isRetake}
      hasInProgressAttempt={Boolean(record.activeAttempt)}
      noticeMessage={transitionNotice}
      onStartFresh={handleStartFresh}
      onContinueAttempt={handleContinueAttempt}
    />
  );
}
