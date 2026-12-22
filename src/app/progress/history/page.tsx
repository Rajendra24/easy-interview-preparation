import type {Metadata} from 'next';
import {ProgressHistoryWorkspace} from '@/components/progress/history/ProgressHistoryWorkspace';
import {IS_MOCK_DATA} from '@/config/dataSource';
import {getTestHistoryRecords} from '@/services/progressService';

export const metadata: Metadata = {
  title: 'Test History & Performance | Progress | Easy Interview Preparation',
  description:
    'Track your test attempts, scores, topic-wise performance, and score improvement trends over time.',
};

export default function ProgressHistoryPage() {
  const isMockData = IS_MOCK_DATA;
  const records = getTestHistoryRecords(isMockData);
  return <ProgressHistoryWorkspace records={records} />;
}
