import type {Metadata} from 'next';
import {AdminAddLearningPathView} from '@/components/admin/learning-paths/AdminAddLearningPathView';

export const metadata: Metadata = {
  title: 'Add Learning Path | Admin Panel — Easy Interview Preparation',
  description:
    'Create a new learning path under a specific category and subcategory in the Easy Interview Preparation catalog.',
};

export default function AdminAddLearningPathPage() {
  return <AdminAddLearningPathView />;
}
