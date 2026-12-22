import type {Metadata} from 'next';
import {notFound} from 'next/navigation';
import {BookOpen} from 'lucide-react';
import {LessonWorkspaceView} from '@/components/learn/lesson/LessonWorkspaceView';
import {EmptyStateCard} from '@/components/ui/EmptyStateCard';
import {IS_MOCK_DATA} from '@/config/dataSource';
import {
  getAvailableLessonParams,
  getDynamicLessonRouteData,
} from '@/services/lessonService';

interface DynamicLessonPageProps {
  params: Promise<{
    subject: string;
    level: string;
    section: string;
  }>;
}

export function generateStaticParams() {
  return getAvailableLessonParams();
}

export async function generateMetadata({
  params,
}: DynamicLessonPageProps): Promise<Metadata> {
  const isMockData = IS_MOCK_DATA;
  const {subject, level, section} = await params;
  const data = getDynamicLessonRouteData(subject, level, section, isMockData);

  if (!data) {
    return {
      title: 'Lesson Unavailable | Easy Interview Preparation',
    };
  }

  return {
    title: `${data.currentSection.title} · ${data.subjectName} ${data.levelLabel} | Easy Interview Preparation`,
    description: data.currentSection.description,
  };
}

export default async function DynamicLessonPage({
  params,
}: DynamicLessonPageProps) {
  const isMockData = IS_MOCK_DATA;
  const {subject, level, section} = await params;
  const data = getDynamicLessonRouteData(subject, level, section, isMockData);

  if (!data) {
    if (!isMockData) {
      return (
        <div className="mx-auto max-w-xl py-6">
          <EmptyStateCard
            variant="card"
            icon={<BookOpen className="h-icon-md w-icon-md" strokeWidth={1.75} />}
            title="Lesson content not available yet"
            description="No lesson data is loaded for this section right now. Connect your database or enable mock data to preview curriculum lessons."
            actionLabel="Back to Learn"
            actionHref="/learn"
          />
        </div>
      );
    }
    notFound();
  }

  return <LessonWorkspaceView key={data.sectionSlug} data={data} />;
}
