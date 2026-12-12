import type {Metadata} from 'next';
import {ProgressView} from '@/components/progress/ProgressView';
import {getProgressPageData} from '@/services/progressService';

export const metadata: Metadata = {
  title: 'Progress & Performance | Easy Interview Preparation',
  description:
    'Track your JavaScript Beginner learning progress, test scores, performance trends, topic accuracy, and upcoming learning goals.',
};

export default function ProgressPage() {
  const data = getProgressPageData();
  return <ProgressView data={data} />;
}
