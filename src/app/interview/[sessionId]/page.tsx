import type {Metadata} from 'next';
import Link from 'next/link';
import {Suspense} from 'react';
import {AlertCircle, ArrowLeft} from 'lucide-react';
import {InterviewSessionRouter} from '@/components/interview/InterviewSessionRouter';
import {IS_MOCK_DATA} from '@/config/dataSource';
import {getInterviewSessionSetup} from '@/services/interviewService';

import type {InterviewDifficultyId} from '@/types/interview';

interface InterviewSessionSearchParams {
  path?: string;
  subject?: string;
  topic?: string;
  difficulty?: string;
}

interface InterviewSessionPageProps {
  params: Promise<{sessionId: string}>;
  searchParams: Promise<InterviewSessionSearchParams>;
}

function parseDifficultyParam(
  raw?: string,
): InterviewDifficultyId | undefined {
  if (raw === 'beginner' || raw === 'intermediate' || raw === 'advanced') {
    return raw;
  }
  return undefined;
}

export async function generateMetadata({
  params,
  searchParams,
}: InterviewSessionPageProps): Promise<Metadata> {
  const isMockData = IS_MOCK_DATA;
  const {sessionId} = await params;
  const sp = await searchParams;
  const config = getInterviewSessionSetup(sessionId, isMockData, {
    learningPathId: sp.path,
    adminSubjectId: sp.subject,
    topicId: sp.topic,
    difficulty: parseDifficultyParam(sp.difficulty),
  });

  if (!config) {
    return {
      title: 'Interview Session Not Found | Easy Interview Preparation',
      description: 'The requested interview preparation session could not be found.',
    };
  }

  return {
    title: `${config.subjectName} — ${config.preparationType} | Easy Interview Preparation`,
    description: config.preparationDescription,
  };
}

export default async function InterviewSessionPage({
  params,
  searchParams,
}: InterviewSessionPageProps) {
  const isMockData = IS_MOCK_DATA;
  const {sessionId} = await params;
  const sp = await searchParams;
  const config = getInterviewSessionSetup(sessionId, isMockData, {
    learningPathId: sp.path,
    adminSubjectId: sp.subject,
    topicId: sp.topic,
    difficulty: parseDifficultyParam(sp.difficulty),
  });

  if (!config) {
    return (
      <section
        aria-labelledby="session-not-found-heading"
        className="mx-auto flex max-w-xl flex-col items-center gap-4 rounded-card border border-border bg-surface p-card-mobile text-center shadow-card sm:p-card-desktop"
      >
        <span
          aria-hidden="true"
          className="inline-flex h-12 w-12 items-center justify-center rounded-card-compact bg-error-bg text-error-text"
        >
          <AlertCircle className="h-6 w-6" strokeWidth={2} />
        </span>

        <div>
          <h1 id="session-not-found-heading" className="type-h2 text-ink">
            Interview Session Not Found
          </h1>
          <p className="mt-2 type-small text-ink-secondary">
            We couldn&apos;t find an interview setup matching &ldquo;{sessionId}&rdquo;.
            Please select a preparation area on the Interview Preparation page.
          </p>
        </div>

        <Link
          href="/interview"
          className="mt-2 inline-flex min-h-control items-center gap-2 rounded-control bg-brand px-btn-x type-small font-semibold text-brand-foreground shadow-header hover:bg-brand-hover transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
        >
          <ArrowLeft className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
          <span>Back to Interview Prep</span>
        </Link>
      </section>
    );
  }

  return (
    <Suspense
      fallback={
        <div aria-busy="true" className="flex flex-col gap-field-gap">
          <div className="h-6 w-64 animate-pulse rounded-control bg-border/60" />
          <div className="h-96 w-full animate-pulse rounded-card border border-border bg-surface" />
        </div>
      }
    >
      <InterviewSessionRouter config={config} />
    </Suspense>
  );
}
