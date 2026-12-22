'use client';

import Link from 'next/link';
import {useMemo, useState} from 'react';
import {ChevronRight} from 'lucide-react';
import {resolveLessonHierarchyPreview} from '@/data/adminLessons';
import type {AddLessonFormData} from '@/types/adminLessons';
import {AdminAddLessonForm} from './AdminAddLessonForm';
import {AdminAddLessonReferencePanels} from './AdminAddLessonReferencePanels';

const INITIAL_ADD_LESSON_FORM: AddLessonFormData = {
  categoryId: '',
  subcategoryId: '',
  learningPathId: '',
  subjectId: '',
  sectionId: '',
  topicId: '',
  title: '',
  slug: '',
  description: '',
  durationMinutes: '',
  contentType: 'video',
  videoUrl: '',
  articleContent: '',
  pdfUrl: '',
  externalUrl: '',
  notes: '',
  status: 'draft',
};

export function AdminAddLessonView() {
  const [formData, setFormData] = useState<AddLessonFormData>(
    INITIAL_ADD_LESSON_FORM,
  );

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
            Add Lesson
          </span>
        </nav>

        <h2 className="type-h1 text-ink">Add Lesson</h2>
        <p className="mt-1 type-small text-ink-secondary">
          Create a new lesson and associate it with the appropriate hierarchy.
        </p>
      </div>

      {/* Responsive Two-Column Layout */}
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        {/* Left Column: 4-Section Add Lesson Form */}
        <AdminAddLessonForm
          formData={formData}
          onFormDataChange={setFormData}
        />

        {/* Right Column: Live Hierarchy Diagram & Reference Cards */}
        <aside
          aria-label="Live lesson hierarchy preview and guidelines"
          className="lg:col-span-4"
        >
          <AdminAddLessonReferencePanels hierarchyPreview={hierarchyPreview} />
        </aside>
      </div>
    </div>
  );
}
