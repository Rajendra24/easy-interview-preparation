import {INTERVIEW_MOCK_DATA} from '@/data/interview';
import {resolveInterviewSessionConfig} from '@/data/interviewSetup';
import type {
  InterviewPageData,
  InterviewSessionSetupConfig,
} from '@/types/interview';

/**
 * Static repository/service contract for Interview Preparation data.
 * Replace with authenticated API / database queries during backend integration.
 */
export function getInterviewPageData(): InterviewPageData {
  return INTERVIEW_MOCK_DATA;
}

export function getInterviewSessionSetup(
  sessionId: string,
): InterviewSessionSetupConfig | null {
  return resolveInterviewSessionConfig(sessionId);
}
