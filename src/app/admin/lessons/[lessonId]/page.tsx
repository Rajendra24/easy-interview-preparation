import type {Metadata} from 'next';
import {AdminEditLessonView} from '@/components/admin/lessons/AdminEditLessonView';
import {getLessonMockStats, getResolvedLessonById} from '@/data/adminLessons';

interface AdminEditLessonPageProps {
  params: Promise<{lessonId: string}>;
}

export async function generateMetadata({
  params,
}: AdminEditLessonPageProps): Promise<Metadata> {
  const {lessonId} = await params;
  const record = getResolvedLessonById(lessonId);

  if (!record) {
    return {
      title: 'Lesson Not Found | Admin Panel — Easy Interview Preparation',
      description: 'The requested lesson could not be found.',
    };
  }

  return {
    title: `Edit ${record.title} | Admin Panel — Easy Interview Preparation`,
    description: `Update lesson details, content, and hierarchy for ${record.title} in Easy Interview Preparation.`,
  };
}

export default async function AdminEditLessonPage({
  params,
}: AdminEditLessonPageProps) {
  const {lessonId} = await params;
  const record = getResolvedLessonById(lessonId);
  const stats = record ? getLessonMockStats(record.id) : null;

  return <AdminEditLessonView record={record} stats={stats} />;
}
