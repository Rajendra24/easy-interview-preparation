'use client';

import Link from 'next/link';
import {useState} from 'react';
import {ChevronRight} from 'lucide-react';
import {createInitialAddInterviewQuestionForm} from '@/data/adminInterviewQuestions';
import type {AddInterviewQuestionFormData} from '@/types/adminInterviewQuestions';
import {AdminAddInterviewQuestionForm} from './AdminAddInterviewQuestionForm';
import {AdminAddInterviewQuestionReferencePanels} from './AdminAddInterviewQuestionReferencePanels';

export function AdminAddInterviewQuestionView() {
  const [formData, setFormData] = useState<AddInterviewQuestionFormData>(
    createInitialAddInterviewQuestionForm,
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
            href="/admin/interviews"
            className="rounded-sm font-medium text-ink-secondary transition-colors duration-150 ease-out hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
          >
            Interview Questions
          </Link>
          <ChevronRight
            className="h-4 w-4 shrink-0 text-ink-muted"
            strokeWidth={1.75}
            aria-hidden="true"
          />
          <span className="font-semibold text-ink" aria-current="page">
            Add Interview Question
          </span>
        </nav>

        <h2 className="type-h1 text-ink">Add Interview Question</h2>
        <p className="mt-1 type-small text-ink-secondary">
          Create a new interview question with a detailed answer and
          explanation.
        </p>
      </div>

      {/* Responsive Two-Column Layout */}
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        {/* Left Column: 4-Card Form + Actions */}
        <AdminAddInterviewQuestionForm
          formData={formData}
          onFormDataChange={setFormData}
        />

        {/* Right Column: Live Preview, Question Type Info & Key Guidelines */}
        <aside
          aria-label="Live interview question preview, type info and guidelines"
          className="lg:col-span-4"
        >
          <AdminAddInterviewQuestionReferencePanels formData={formData} />
        </aside>
      </div>
    </div>
  );
}
