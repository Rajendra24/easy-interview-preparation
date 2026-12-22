'use client';

import Link from 'next/link';
import {ChevronRight, FolderX} from 'lucide-react';
import {EmptyStateCard} from '@/components/ui/EmptyStateCard';
import type {ResolvedSubjectDetail} from '@/types/adminSubjects';
import {AdminEditSubjectForm} from './AdminEditSubjectForm';
import {AdminEditSubjectInfoPanels} from './AdminEditSubjectInfoPanels';

interface AdminEditSubjectViewProps {
  record: ResolvedSubjectDetail | null;
}

export function AdminEditSubjectView({record}: AdminEditSubjectViewProps) {
  if (!record) {
    return (
      <div className="flex flex-col gap-6">
        <div>
          <nav
            aria-label="Breadcrumb"
            className="mb-2 flex items-center gap-1.5 type-small"
          >
            <Link
              href="/admin/subjects"
              className="rounded-sm font-medium text-ink-secondary transition-colors duration-150 ease-out hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
            >
              Subjects
            </Link>
            <ChevronRight
              className="h-4 w-4 shrink-0 text-ink-muted"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <span className="font-semibold text-ink" aria-current="page">
              Edit Subject
            </span>
          </nav>

          <h2 className="type-h1 text-ink">Edit Subject</h2>
          <p className="mt-1 type-small text-ink-secondary">
            Update subject details and manage its learning path assignments.
          </p>
        </div>

        <EmptyStateCard
          variant="card"
          icon={<FolderX className="h-icon-md w-icon-md" strokeWidth={1.75} />}
          title="Subject Not Found"
          description="The requested subject could not be found."
          actionLabel="Back to Subjects"
          actionHref="/admin/subjects"
        />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Breadcrumb & Page Header */}
      <div>
        <nav
          aria-label="Breadcrumb"
          className="mb-2 flex items-center gap-1.5 type-small"
        >
          <Link
            href="/admin/subjects"
            className="rounded-sm font-medium text-ink-secondary transition-colors duration-150 ease-out hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
          >
            Subjects
          </Link>
          <ChevronRight
            className="h-4 w-4 shrink-0 text-ink-muted"
            strokeWidth={1.75}
            aria-hidden="true"
          />
          <span className="font-semibold text-ink" aria-current="page">
            Edit Subject
          </span>
        </nav>

        <h2 className="type-h1 text-ink">Edit Subject</h2>
        <p className="mt-1 type-small text-ink-secondary">
          Update subject details and manage its learning path assignments.
        </p>
      </div>

      {/* Responsive Two-Column Layout */}
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        {/* Left Column: Edit Subject Form */}
        <AdminEditSubjectForm key={record.id} record={record} />

        {/* Right Column: Subject Information, Current Assignments & Quick Notes */}
        <aside
          aria-label="Subject information and current learning path assignments"
          className="lg:col-span-4"
        >
          <AdminEditSubjectInfoPanels record={record} />
        </aside>
      </div>
    </div>
  );
}
