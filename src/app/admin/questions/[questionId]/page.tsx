import type {Metadata} from 'next';
import {AdminEditPracticeQuestionView} from '@/components/admin/questions/AdminEditPracticeQuestionView';
import {getResolvedPracticeQuestionById} from '@/data/adminPracticeQuestions';

interface AdminEditPracticeQuestionPageProps {
  params: Promise<{questionId: string}>;
}

export async function generateMetadata({
  params,
}: AdminEditPracticeQuestionPageProps): Promise<Metadata> {
  const {questionId} = await params;
  const record = getResolvedPracticeQuestionById(questionId);

  if (!record) {
    return {
      title: 'Question Not Found | Admin Panel — Easy Interview Preparation',
      description: 'The requested practice question could not be found.',
    };
  }

  return {
    title: `Edit Practice Question (${record.id}) | Admin Panel — Easy Interview Preparation`,
    description: `Update question details, answers, hierarchy and explanation for ${record.id} in Easy Interview Preparation.`,
  };
}

export default async function AdminEditPracticeQuestionPage({
  params,
}: AdminEditPracticeQuestionPageProps) {
  const {questionId} = await params;
  const record = getResolvedPracticeQuestionById(questionId);

  return <AdminEditPracticeQuestionView record={record} />;
}
