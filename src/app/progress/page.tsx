import type {Metadata} from 'next';
import {ProgressView} from '@/components/progress/ProgressView';
import {IS_MOCK_DATA} from '@/config/dataSource';
import {getProgressPageData} from '@/services/progressService';

export const metadata: Metadata = {
  title: 'Progress & Performance | Easy Interview Preparation',
  description:
    'Track your JavaScript Beginner learning progress, test scores, performance trends, topic accuracy, and upcoming learning goals.',
};

export default function ProgressPage() {
  const isMockData = IS_MOCK_DATA;
  const data = getProgressPageData(isMockData);
  return <ProgressView data={data} isMockData={isMockData} />;
}
