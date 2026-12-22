import type {Metadata} from 'next';
import {InterviewView} from '@/components/interview/InterviewView';
import {IS_MOCK_DATA} from '@/config/dataSource';
import {getInterviewPageData} from '@/services/interviewService';

export const metadata: Metadata = {
  title: 'Interview Preparation | Easy Interview Preparation',
  description:
    'Get interview-ready with JavaScript Beginner interview questions, coding practice, preparation progress, and quick revision resources.',
};

export default function InterviewPage() {
  const isMockData = IS_MOCK_DATA;
  const data = getInterviewPageData(isMockData);
  return <InterviewView data={data} isMockData={isMockData} />;
}
