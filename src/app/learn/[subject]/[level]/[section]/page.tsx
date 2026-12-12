import type {Metadata} from 'next';
import {notFound} from 'next/navigation';
import {LessonWorkspaceView} from '@/components/learn/lesson/LessonWorkspaceView';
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
  const {subject, level, section} = await params;
  const data = getDynamicLessonRouteData(subject, level, section);

  if (!data) {
    return {
      title: 'Lesson Not Found | Easy Interview Preparation',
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
  const {subject, level, section} = await params;
  const data = getDynamicLessonRouteData(subject, level, section);

  if (!data) {
    notFound();
  }

  return <LessonWorkspaceView key={data.sectionSlug} data={data} />;
}
