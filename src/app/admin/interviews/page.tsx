import type {Metadata} from 'next';
import {AdminInterviewQuestionsView} from '@/components/admin/interviews/AdminInterviewQuestionsView';
import {ADMIN_INTERVIEW_QUESTIONS_MOCK_DATA} from '@/data/adminInterviewQuestions';

export const metadata: Metadata = {
  title: 'Interview Questions — Easy Interview Preparation Admin',
  description:
    'Manage and organize interview questions for different roles and technologies in the Easy Interview Preparation Admin Panel.',
};

export default function AdminInterviewQuestionsPage() {
  return (
    <AdminInterviewQuestionsView
      initialQuestions={ADMIN_INTERVIEW_QUESTIONS_MOCK_DATA}
    />
  );
}
