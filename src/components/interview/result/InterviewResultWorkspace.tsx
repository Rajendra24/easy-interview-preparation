'use client';

import Link from 'next/link';
import {useMemo} from 'react';
import {ArrowLeft} from 'lucide-react';
import {buildInterviewResultAnalytics} from '@/lib/interviewResultAnalytics';
import type {InterviewSession} from '@/types/interview';
import {InterviewResultHeader} from './InterviewResultHeader';
import {InterviewResultSummary} from './InterviewResultSummary';
import {InterviewReviewTabs} from './InterviewReviewTabs';
import {ResultNextSteps} from './ResultNextSteps';
import {ResultSessionDetails} from './ResultSessionDetails';
import {ResultTopicPerformance} from './ResultTopicPerformance';
import {ResultTopicsToRevise} from './ResultTopicsToRevise';

interface InterviewResultWorkspaceProps {
  session: InterviewSession;
  onPracticeWeakTopics: (weakTopicIds: string[]) => void;
  onStartNewSession: () => void;
}

export function InterviewResultWorkspace({
  session,
  onPracticeWeakTopics,
  onStartNewSession,
}: InterviewResultWorkspaceProps) {
  const analytics = useMemo(
    () => buildInterviewResultAnalytics(session),
    [session],
  );

  function handlePracticeWeak() {
    const weakIds =
      analytics.topicsToRevise.length > 0
        ? analytics.topicsToRevise.map((topic) => topic.topicId)
        : session.config.selectedTopicIds;
    onPracticeWeakTopics(weakIds);
  }

  return (
    <div className="flex flex-col gap-field-gap">
      {/* Header: Breadcrumb + Title + Subtitle */}
      <InterviewResultHeader config={session.config} />

      {/* Main Two-Column Responsive Layout */}
      <div className="flex flex-col gap-field-gap lg:flex-row lg:items-start">
        {/* Left Primary Column */}
        <div className="flex min-w-0 flex-1 flex-col gap-field-gap">
          <InterviewResultSummary analytics={analytics} />

          <InterviewReviewTabs items={analytics.questionItems} />

          <div>
            <Link
              href="/interview"
              className="inline-flex min-h-control items-center gap-2 rounded-control border border-border bg-surface px-btn-x type-small font-semibold text-ink hover:border-brand/50 hover:bg-subtle transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
            >
              <ArrowLeft
                className="h-4 w-4 shrink-0"
                strokeWidth={2}
                aria-hidden="true"
              />
              <span>Back to Interview Prep</span>
            </Link>
          </div>
        </div>

        {/* Right Sidebar Column */}
        <aside
          aria-label="Session details, topic performance, and next steps"
          className="flex w-full flex-col gap-field-gap lg:w-80 lg:shrink-0"
        >
          <ResultSessionDetails
            config={session.config}
            analytics={analytics}
          />

          <ResultTopicPerformance topics={analytics.topicPerformance} />

          <ResultTopicsToRevise topics={analytics.topicsToRevise} />

          <ResultNextSteps
            hasWeakTopics={analytics.topicsToRevise.length > 0}
            onPracticeWeakTopics={handlePracticeWeak}
            onStartNewSession={onStartNewSession}
          />
        </aside>
      </div>
    </div>
  );
}
