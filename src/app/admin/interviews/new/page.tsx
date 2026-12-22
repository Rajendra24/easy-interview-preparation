import type {Metadata} from 'next';
import {AdminAddInterviewQuestionView} from '@/components/admin/interviews/AdminAddInterviewQuestionView';

export const metadata: Metadata = {
  title: 'Add Interview Question — Easy Interview Preparation Admin',
  description:
    'Create a new conceptual interview question with content hierarchy, detailed answer, tags, and live preview in the Easy Interview Preparation Admin Panel.',
};

export default function AdminAddInterviewQuestionPage() {
  return <AdminAddInterviewQuestionView />;
}
