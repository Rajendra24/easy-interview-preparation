import type {Metadata} from 'next';
import {ProgressHistoryWorkspace} from '@/components/progress/history/ProgressHistoryWorkspace';

export const metadata: Metadata = {
  title: 'Test History & Performance | Progress | Easy Interview Preparation',
  description:
    'Track your test attempts, scores, topic-wise performance, and score improvement trends over time.',
};

export default function ProgressHistoryPage() {
  return <ProgressHistoryWorkspace />;
}
