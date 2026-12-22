import type {Metadata} from 'next';
import {AdminAddLessonView} from '@/components/admin/lessons/AdminAddLessonView';

export const metadata: Metadata = {
  title: 'Add Lesson | Admin Panel — Easy Interview Preparation',
  description:
    'Create a new lesson and associate it with the appropriate content hierarchy in Easy Interview Preparation.',
};

export default function AdminAddLessonPage() {
  return <AdminAddLessonView />;
}
