'use client';

import {useCallback, useEffect, useState} from 'react';
import {useRouter, useSearchParams} from 'next/navigation';
import {calculateInterviewSessionMetrics} from '@/data/interviewSetup';
import {
  completeInterviewSession,
  createInterviewSessionFromSetup,
  getStoredInterviewSession,
  saveInterviewSession,
} from '@/lib/interviewSessionStorage';
import type {
  InterviewSession,
  InterviewSessionSetupConfig,
  InterviewSessionView,
  SessionConfiguration,
} from '@/types/interview';
import {InterviewResultWorkspace} from './result/InterviewResultWorkspace';
import {InterviewPracticeSession} from './session/InterviewPracticeSession';
import {InterviewSetupWorkspace} from './setup/InterviewSetupWorkspace';

interface InterviewSessionRouterProps {
  config: InterviewSessionSetupConfig;
}

function parseInterviewView(rawView: string | null): InterviewSessionView | null {
  if (rawView === 'setup' || rawView === 'session' || rawView === 'result') {
    return rawView;
  }
  return null;
}

export function InterviewSessionRouter({
  config,
}: InterviewSessionRouterProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const parsedView = parseInterviewView(searchParams.get('view'));

  const [hydrated, setHydrated] = useState(false);
  const [storedSession, setStoredSession] = useState<InterviewSession | null>(
    null,
  );
  const [guardNotice, setGuardNotice] = useState<string | null>(null);

  useEffect(() => {
    setStoredSession(getStoredInterviewSession(config.sessionId));
    setHydrated(true);
  }, [config.sessionId]);

  // Synchronize ?view query parameter and guard incomplete navigation states
  useEffect(() => {
    if (!hydrated) return;

    if (!parsedView) {
      const nextParams = new URLSearchParams(searchParams.toString());
      nextParams.set('view', 'setup');
      router.replace(`/interview/${config.sessionId}?${nextParams.toString()}`);
      return;
    }

    if (parsedView === 'session' && !storedSession) {
      setGuardNotice(
        'Please select your difficulty level and topics on Interview Setup before starting a session.',
      );
      router.replace(`/interview/${config.sessionId}?view=setup`);
      return;
    }

    if (
      parsedView === 'result' &&
      (!storedSession || storedSession.status !== 'completed')
    ) {
      if (storedSession && storedSession.status === 'in-progress') {
        setGuardNotice(
          'Finish your active interview preparation session to view your Interview Result.',
        );
        router.replace(`/interview/${config.sessionId}?view=session`);
      } else {
        setGuardNotice(
          'Complete an interview preparation session first to view your Interview Review & Result.',
        );
        router.replace(`/interview/${config.sessionId}?view=setup`);
      }
    }
  }, [config.sessionId, hydrated, parsedView, router, searchParams, storedSession]);

  const handleStartSession = useCallback(
    (sessionConfig: SessionConfiguration) => {
      setGuardNotice(null);
      const created = createInterviewSessionFromSetup(sessionConfig);
      setStoredSession(created);
      router.push(`/interview/${config.sessionId}?view=session`);
    },
    [config.sessionId, router],
  );

  const handleResumeSession = useCallback(() => {
    setGuardNotice(null);
    router.push(`/interview/${config.sessionId}?view=session`);
  }, [config.sessionId, router]);

  const handleViewResult = useCallback(() => {
    setGuardNotice(null);
    router.push(`/interview/${config.sessionId}?view=result`);
  }, [config.sessionId, router]);

  const handleSaveSession = useCallback((nextSession: InterviewSession) => {
    const saved = saveInterviewSession(nextSession);
    setStoredSession(saved);
  }, []);

  const handleCompleteSession = useCallback(
    (nextSession: InterviewSession) => {
      const completed = completeInterviewSession(nextSession);
      setStoredSession(completed);
      setGuardNotice(null);
      router.push(`/interview/${config.sessionId}?view=result`);
      return completed;
    },
    [config.sessionId, router],
  );

  const handleReconfigureSetup = useCallback(() => {
    setGuardNotice(null);
    router.push(`/interview/${config.sessionId}?view=setup`);
  }, [config.sessionId, router]);

  const handlePracticeWeakTopics = useCallback(
    (weakTopicIds: string[]) => {
      const baseConfig = storedSession?.config;
      const validIds =
        weakTopicIds.length > 0
          ? weakTopicIds
          : config.defaultSelectedTopicIds;
      const difficulty = baseConfig?.difficulty ?? config.defaultDifficulty;
      const difficultyLabel = baseConfig?.difficultyLabel ?? 'Intermediate';

      const selectedTopics = config.availableTopics.filter((topic) =>
        validIds.includes(topic.id),
      );
      const effectiveTopicIds =
        selectedTopics.length > 0
          ? selectedTopics.map((topic) => topic.id)
          : config.defaultSelectedTopicIds;
      const effectiveTopicLabels =
        selectedTopics.length > 0
          ? selectedTopics.map((topic) => topic.label)
          : config.availableTopics
              .filter((topic) => config.defaultSelectedTopicIds.includes(topic.id))
              .map((topic) => topic.label);

      const metrics = calculateInterviewSessionMetrics({
        availableTopics: config.availableTopics,
        selectedTopicIds: effectiveTopicIds,
        difficulty,
        maxAvailableQuestions: config.availableQuestionCount,
      });

      const nextConfig: SessionConfiguration = {
        sessionId: config.sessionId,
        learningPathId: baseConfig?.learningPathId ?? config.learningPathId,
        learningPathName:
          baseConfig?.learningPathName ?? config.learningPathName,
        adminSubjectId: baseConfig?.adminSubjectId ?? config.adminSubjectId,
        subjectId: config.subjectId,
        subjectName: config.subjectName,
        subjectCode: config.subjectCode,
        areaId: config.areaId,
        preparationType: config.preparationType,
        difficulty,
        difficultyLabel,
        selectedTopicIds: effectiveTopicIds,
        selectedTopicLabels: effectiveTopicLabels,
        totalQuestions: metrics.totalQuestions,
        estimatedMinutes: metrics.estimatedMinutes,
        formatLabel: config.formatLabel,
        preparedAt: new Date().toISOString(),
      };

      const created = createInterviewSessionFromSetup(nextConfig);
      setStoredSession(created);
      setGuardNotice(null);
      router.push(`/interview/${config.sessionId}?view=session`);
    },
    [config, router, storedSession],
  );

  if (!hydrated) {
    return (
      <div
        aria-busy="true"
        aria-label="Loading interview workspace"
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

  if (parsedView === 'result' && storedSession && storedSession.status === 'completed') {
    return (
      <InterviewResultWorkspace
        session={storedSession}
        onPracticeWeakTopics={handlePracticeWeakTopics}
        onStartNewSession={handleReconfigureSetup}
      />
    );
  }

  if (parsedView === 'session' && storedSession) {
    return (
      <InterviewPracticeSession
        key={`${storedSession.sessionId}-${storedSession.startedAt}`}
        initialSession={storedSession}
        onSaveSession={handleSaveSession}
        onCompleteSession={handleCompleteSession}
        onReconfigureSetup={handleReconfigureSetup}
        onViewResult={handleViewResult}
      />
    );
  }

  return (
    <InterviewSetupWorkspace
      config={config}
      hasActiveSession={Boolean(
        storedSession && storedSession.status === 'in-progress',
      )}
      hasCompletedSession={Boolean(
        storedSession && storedSession.status === 'completed',
      )}
      noticeMessage={guardNotice}
      onStartSession={handleStartSession}
      onResumeSession={handleResumeSession}
      onViewResult={handleViewResult}
    />
  );
}
