import type {Metadata} from 'next';
import Link from 'next/link';
import {Suspense} from 'react';
import {AlertCircle, ArrowLeft} from 'lucide-react';
import {PracticeTestWorkspace} from '@/components/practice/test/PracticeTestWorkspace';
import {IS_MOCK_DATA} from '@/config/dataSource';
import {getPracticeTestById} from '@/services/practiceService';

interface PracticeTestPageProps {
  params: Promise<{testId: string}>;
}

export async function generateMetadata({
  params,
}: PracticeTestPageProps): Promise<Metadata> {
  const isMockData = IS_MOCK_DATA;
  const {testId} = await params;
  const test = getPracticeTestById(testId, isMockData);

  if (!test) {
    if (isMockData && testId.toLowerCase().startsWith('custom-')) {
      return {
        title: 'Custom Practice Test | Easy Interview Preparation',
        description: 'Personalized custom practice test built from published subject questions.',
      };
    }

    return {
      title: 'Practice Test Not Found | Easy Interview Preparation',
      description: 'The requested practice test could not be found.',
    };
  }

  return {
    title: `${test.title} | Easy Interview Preparation`,
    description: test.description,
  };
}

export default async function PracticeTestPage({
  params,
}: PracticeTestPageProps) {
  const isMockData = IS_MOCK_DATA;
  const {testId} = await params;
  const test = getPracticeTestById(testId, isMockData);
  const isClientCustomTest =
    !test && isMockData && testId.toLowerCase().startsWith('custom-');

  if (!test && !isClientCustomTest) {
    return (
      <section
        aria-labelledby="test-not-found-heading"
        className="mx-auto flex max-w-xl flex-col items-center gap-4 rounded-card border border-border bg-surface p-card-mobile text-center shadow-card sm:p-card-desktop"
      >
        <span
          aria-hidden="true"
          className="inline-flex h-12 w-12 items-center justify-center rounded-card-compact bg-error-bg text-error-text"
        >
          <AlertCircle className="h-6 w-6" strokeWidth={2} />
        </span>

        <div>
          <h1 id="test-not-found-heading" className="type-h2 text-ink">
            Practice Test Not Found
          </h1>
          <p className="mt-2 type-small text-ink-secondary">
            We couldn&apos;t find a practice test matching &ldquo;{testId}&rdquo;.
            Please choose an available test from the Practice Tests directory.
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

  return (
    <Suspense
      fallback={
        <div
          aria-busy="true"
          className="flex flex-col gap-field-gap"
        >
          <div className="h-6 w-64 animate-pulse rounded-control bg-border/60" />
          <div className="h-24 w-full animate-pulse rounded-card border border-border bg-surface" />
        </div>
      }
    >
      <PracticeTestWorkspace test={test} testId={testId} />
    </Suspense>
  );
}
