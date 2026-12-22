import type {Metadata} from 'next';
import {AdminLessonsView} from '@/components/admin/lessons/AdminLessonsView';
import {ADMIN_LESSONS_MOCK_DATA} from '@/data/adminLessons';

export const metadata: Metadata = {
  title: 'Lessons | Admin Panel — Easy Interview Preparation',
  description:
    'Manage lessons across categories, learning paths, subjects, sections, and topics in Easy Interview Preparation.',
};

export default function AdminLessonsPage() {
  return <AdminLessonsView initialLessons={ADMIN_LESSONS_MOCK_DATA} />;
}
