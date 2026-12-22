import type {Metadata} from 'next';
import {AdminPracticeQuestionsView} from '@/components/admin/questions/AdminPracticeQuestionsView';
import {ADMIN_PRACTICE_QUESTIONS_MOCK_DATA} from '@/data/adminPracticeQuestions';

export const metadata: Metadata = {
  title: 'Practice Questions | Admin Panel — Easy Interview Preparation',
  description:
    'Manage and organize practice questions across learning paths, subjects, question types, and difficulty levels in Easy Interview Preparation.',
};

export default function AdminPracticeQuestionsPage() {
  return (
    <AdminPracticeQuestionsView
      initialQuestions={ADMIN_PRACTICE_QUESTIONS_MOCK_DATA}
    />
  );
}
