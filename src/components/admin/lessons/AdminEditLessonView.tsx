'use client';

import Link from 'next/link';
import {useMemo, useState} from 'react';
import {ChevronRight, FileX} from 'lucide-react';
import {EmptyStateCard} from '@/components/ui/EmptyStateCard';
import {resolveLessonHierarchyPreview} from '@/data/adminLessons';
import type {
  EditLessonFormData,
  LessonMockStats,
  ResolvedLessonDetail,
} from '@/types/adminLessons';
import {AdminEditLessonForm} from './AdminEditLessonForm';
import {AdminEditLessonInfoPanels} from './AdminEditLessonInfoPanels';

interface AdminEditLessonViewProps {
  record: ResolvedLessonDetail | null;
  stats: LessonMockStats | null;
}

function buildInitialEditLessonForm(
  record: ResolvedLessonDetail,
): EditLessonFormData {
  return {
    categoryId: record.categoryId,
    subcategoryId: record.subcategoryId,
    learningPathId: record.learningPathId,
    subjectId: record.subjectId,
    sectionId: record.sectionId,
    topicId: record.topicId,
    title: record.title,
    slug: record.slug,
    description: record.description ?? '',
    durationMinutes: String(record.durationMinutes),
    contentType: record.contentType,
    videoUrl: record.videoUrl,
    articleContent: record.articleContent,
    pdfUrl: record.pdfUrl,
    externalUrl: record.externalUrl,
    notes: record.notes,
    status: record.status,
  };
}

function AdminEditLessonContent({
  record,
  stats,
}: {
  record: ResolvedLessonDetail;
  stats: LessonMockStats;
}) {
  const initialValues = useMemo(
    () => buildInitialEditLessonForm(record),
    [record],
  );
  const [formData, setFormData] = useState<EditLessonFormData>(initialValues);

  const hierarchyPreview = useMemo(
    () =>
      resolveLessonHierarchyPreview({
        categoryId: formData.categoryId,
        subcategoryId: formData.subcategoryId,
        learningPathId: formData.learningPathId,
        subjectId: formData.subjectId,
        sectionId: formData.sectionId,
        topicId: formData.topicId,
        title: formData.title,
      }),
    [
      formData.categoryId,
      formData.subcategoryId,
      formData.learningPathId,
      formData.subjectId,
      formData.sectionId,
      formData.topicId,
      formData.title,
    ],
  );

  return (
    <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
      {/* Left Column: 4-Section Edit Lesson Form */}
      <AdminEditLessonForm
        record={record}
        formData={formData}
        initialValues={initialValues}
        onFormDataChange={setFormData}
      />

      {/* Right Column: Saved Lesson Info, Live Hierarchy Preview, Mock Stats & Quick Notes */}
      <aside
        aria-label="Lesson information, live hierarchy preview, mock stats and quick notes"
        className="lg:col-span-4"
      >
        <AdminEditLessonInfoPanels
          record={record}
          stats={stats}
          hierarchyPreview={hierarchyPreview}
        />
      </aside>
    </div>
  );
}

export function AdminEditLessonView({
  record,
  stats,
}: AdminEditLessonViewProps) {
  return (
    <div className="flex flex-col gap-6">
      {/* Breadcrumb & Page Header */}
      <div>
        <nav
          aria-label="Breadcrumb"
          className="mb-2 flex items-center gap-1.5 type-small"
        >
          <Link
            href="/admin/lessons"
            className="rounded-sm font-medium text-ink-secondary transition-colors duration-150 ease-out hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
          >
            Lessons
          </Link>
          <ChevronRight
            className="h-4 w-4 shrink-0 text-ink-muted"
            strokeWidth={1.75}
            aria-hidden="true"
          />
          <span className="font-semibold text-ink" aria-current="page">
            Edit Lesson
          </span>
        </nav>

        <h2 className="type-h1 text-ink">Edit Lesson</h2>
        <p className="mt-1 type-small text-ink-secondary">
          Update lesson details, content and its hierarchy.
        </p>
      </div>

      {!record ? (
        <EmptyStateCard
          variant="card"
          icon={<FileX className="h-icon-md w-icon-md" strokeWidth={1.75} />}
          title="Lesson Not Found"
          description="The requested lesson could not be found."
          actionLabel="Back to Lessons"
          actionHref="/admin/lessons"
        />
      ) : (
        <AdminEditLessonContent
          key={record.id}
          record={record}
          stats={stats ?? {lessonId: record.id}}
        />
      )}
    </div>
  );
}
