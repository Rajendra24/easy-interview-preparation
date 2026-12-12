import type {Metadata} from 'next';
import {PracticeView} from '@/components/practice/PracticeView';
import {getPracticePageData} from '@/services/practiceService';

export const metadata: Metadata = {
  title: 'Practice Tests | Easy Interview Preparation',
  description:
    'Test your JavaScript Beginner knowledge with topic-wise, full-length, and interview practice tests, scores, and progress tracking.',
};

export default function PracticePage() {
  const data = getPracticePageData();
  return <PracticeView data={data} />;
}
