'use client';

import Link from 'next/link';
import {useState} from 'react';
import {ChevronRight} from 'lucide-react';
import {createInitialAddPracticeQuestionForm} from '@/data/adminPracticeQuestions';
import type {AddPracticeQuestionFormData} from '@/types/adminPracticeQuestions';
import {AdminAddPracticeQuestionForm} from './AdminAddPracticeQuestionForm';
import {AdminAddPracticeQuestionReferencePanels} from './AdminAddPracticeQuestionReferencePanels';

export function AdminAddPracticeQuestionView() {
  const [formData, setFormData] = useState<AddPracticeQuestionFormData>(
    createInitialAddPracticeQuestionForm,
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
            href="/admin/questions"
            className="rounded-sm font-medium text-ink-secondary transition-colors duration-150 ease-out hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
          >
            Practice Questions
          </Link>
          <ChevronRight
            className="h-4 w-4 shrink-0 text-ink-muted"
            strokeWidth={1.75}
            aria-hidden="true"
          />
          <span className="font-semibold text-ink" aria-current="page">
            Add Practice Question
          </span>
        </nav>

        <h2 className="type-h1 text-ink">Add Practice Question</h2>
        <p className="mt-1 type-small text-ink-secondary">
          Create a new practice question with options, answer(s) and
          explanation.
        </p>
      </div>

      {/* Responsive Two-Column Layout */}
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        {/* Left Column: 4-Card Form + Actions */}
        <AdminAddPracticeQuestionForm
          formData={formData}
          onFormDataChange={setFormData}
        />

        {/* Right Column: Live Question Preview, Question Type Guide & Key Guidelines */}
        <aside
          aria-label="Live question preview, type guide and guidelines"
          className="lg:col-span-4"
        >
          <AdminAddPracticeQuestionReferencePanels formData={formData} />
        </aside>
      </div>
    </div>
  );
}
