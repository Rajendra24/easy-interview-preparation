import type {Metadata} from 'next';
import {AdminEditInterviewQuestionView} from '@/components/admin/interviews/AdminEditInterviewQuestionView';
import {getResolvedInterviewQuestionById} from '@/data/adminInterviewQuestions';

interface AdminEditInterviewQuestionPageProps {
  params: Promise<{questionId: string}>;
}

export async function generateMetadata({
  params,
}: AdminEditInterviewQuestionPageProps): Promise<Metadata> {
  const {questionId} = await params;
  const record = getResolvedInterviewQuestionById(questionId);

  if (!record) {
    return {
      title:
        'Interview Question Not Found | Admin Panel — Easy Interview Preparation',
      description:
        'The interview question you are trying to edit could not be found.',
    };
  }

  return {
    title: `Edit Interview Question (${record.id}) | Admin Panel — Easy Interview Preparation`,
    description: `Update question details, answer and interview preparation settings for ${record.id} in Easy Interview Preparation.`,
  };
}

export default async function AdminEditInterviewQuestionPage({
  params,
}: AdminEditInterviewQuestionPageProps) {
  const {questionId} = await params;
  const record = getResolvedInterviewQuestionById(questionId);

  return <AdminEditInterviewQuestionView record={record} />;
}
