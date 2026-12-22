import type {Metadata} from 'next';
import {AdminAddPracticeQuestionView} from '@/components/admin/questions/AdminAddPracticeQuestionView';

export const metadata: Metadata = {
  title: 'Add Practice Question | Admin Panel — Easy Interview Preparation',
  description:
    'Create a new practice question with hierarchy context, answer configuration, live preview, and explanation in Easy Interview Preparation.',
};

export default function AdminAddPracticeQuestionPage() {
  return <AdminAddPracticeQuestionView />;
}
