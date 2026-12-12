import type {Metadata} from 'next';
import {InterviewView} from '@/components/interview/InterviewView';
import {getInterviewPageData} from '@/services/interviewService';

export const metadata: Metadata = {
  title: 'Interview Preparation | Easy Interview Preparation',
  description:
    'Get interview-ready with JavaScript Beginner interview questions, coding practice, preparation progress, and quick revision resources.',
};

export default function InterviewPage() {
  const data = getInterviewPageData();
  return <InterviewView data={data} />;
}
