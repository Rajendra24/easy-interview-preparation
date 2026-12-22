import type {Metadata} from 'next';
import {AdminEditLearningPathView} from '@/components/admin/learning-paths/AdminEditLearningPathView';
import {
  getLearningPathMockStats,
  getResolvedLearningPathById,
} from '@/data/adminLearningPaths';

interface AdminEditLearningPathPageProps {
  params: Promise<{pathId: string}>;
}

export async function generateMetadata({
  params,
}: AdminEditLearningPathPageProps): Promise<Metadata> {
  const {pathId} = await params;
  const record = getResolvedLearningPathById(pathId);

  if (!record) {
    return {
      title:
        'Learning Path Not Found | Admin Panel — Easy Interview Preparation',
      description: 'The requested learning path could not be found.',
    };
  }

  return {
    title: `Edit ${record.name} | Admin Panel — Easy Interview Preparation`,
    description: `Update details for ${record.name} in the Easy Interview Preparation catalog.`,
  };
}

export default async function AdminEditLearningPathPage({
  params,
}: AdminEditLearningPathPageProps) {
  const {pathId} = await params;
  const record = getResolvedLearningPathById(pathId);
  const stats = record ? getLearningPathMockStats(record.id) : null;

  return <AdminEditLearningPathView record={record} stats={stats} />;
}
