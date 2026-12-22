import type {Metadata} from 'next';
import {AdminSubjectsView} from '@/components/admin/subjects/AdminSubjectsView';
import {
  ADMIN_LEARNING_PATH_SUBJECTS_MOCK_DATA,
  ADMIN_SUBJECTS_MOCK_DATA,
} from '@/data/adminSubjects';

export const metadata: Metadata = {
  title: 'Subjects | Admin Panel — Easy Interview Preparation',
  description:
    'Manage reusable subjects and their many-to-many learning path mappings in the Easy Interview Preparation catalog.',
};

export default function AdminSubjectsPage() {
  return (
    <AdminSubjectsView
      initialSubjects={ADMIN_SUBJECTS_MOCK_DATA}
      mappings={ADMIN_LEARNING_PATH_SUBJECTS_MOCK_DATA}
    />
  );
}
