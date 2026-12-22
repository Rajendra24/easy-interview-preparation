import type {Metadata} from 'next';
import {AdminEditSubjectView} from '@/components/admin/subjects/AdminEditSubjectView';
import {getResolvedSubjectById} from '@/data/adminSubjects';

interface AdminEditSubjectPageProps {
  params: Promise<{subjectId: string}>;
}

export async function generateMetadata({
  params,
}: AdminEditSubjectPageProps): Promise<Metadata> {
  const {subjectId} = await params;
  const record = getResolvedSubjectById(subjectId);

  if (!record) {
    return {
      title: 'Subject Not Found | Admin Panel — Easy Interview Preparation',
      description: 'The requested subject could not be found.',
    };
  }

  return {
    title: `Edit ${record.name} | Admin Panel — Easy Interview Preparation`,
    description: `Update details and learning path assignments for ${record.name} in Easy Interview Preparation.`,
  };
}

export default async function AdminEditSubjectPage({
  params,
}: AdminEditSubjectPageProps) {
  const {subjectId} = await params;
  const record = getResolvedSubjectById(subjectId);

  return <AdminEditSubjectView record={record} />;
}
