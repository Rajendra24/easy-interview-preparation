import type {Metadata} from 'next';
import {AdminLearningPathsView} from '@/components/admin/learning-paths/AdminLearningPathsView';
import {ADMIN_LEARNING_PATHS_MOCK_DATA} from '@/data/adminLearningPaths';

export const metadata: Metadata = {
  title: 'Learning Paths | Admin Panel — Easy Interview Preparation',
  description:
    'Manage learning paths across categories and subcategories in the Easy Interview Preparation catalog.',
};

export default function AdminLearningPathsPage() {
  return (
    <AdminLearningPathsView
      initialLearningPaths={ADMIN_LEARNING_PATHS_MOCK_DATA}
    />
  );
}
