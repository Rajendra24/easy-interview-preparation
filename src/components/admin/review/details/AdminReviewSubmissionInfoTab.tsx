import {
  FileText,
  FolderTree,
  ShieldCheck,
} from 'lucide-react';
import {
  ReviewContentTypeBadge,
  ReviewPriorityBadge,
  ReviewStatusBadge,
  SubmitterAvatar,
} from '@/components/admin/review/AdminReviewBadges';
import {formatReviewTimestamp} from '@/data/adminReview';
import {parseHierarchyLevels} from '@/data/adminReviewDetails';
import type {ContentStatus} from '@/types/adminCategoryForm';
import type {ReviewQueueRecord} from '@/types/adminReview';

interface AdminReviewSubmissionInfoTabProps {
  record: ReviewQueueRecord;
}

const PUBLICATION_STATUS_META: Record<
  ContentStatus,
  {label: string; badgeClass: string}
> = {
  draft: {
    label: 'Draft',
    badgeClass: 'border-border bg-subtle text-ink-secondary',
  },
  in_review: {
    label: 'In Review',
    badgeClass: 'border-warning/30 bg-warning-soft text-warning-text',
  },
  published: {
    label: 'Published',
    badgeClass: 'border-success/25 bg-success-bg text-success-text',
  },
  archived: {
    label: 'Archived',
    badgeClass: 'border-border bg-canvas text-ink-muted',
  },
};

export function AdminReviewSubmissionInfoTab({
  record,
}: AdminReviewSubmissionInfoTabProps) {
  const submittedFormatted = formatReviewTimestamp(record.submittedAt);
  const lastUpdatedFormatted = formatReviewTimestamp(
    record.reviewedAt ?? record.submittedAt,
  );
  const pubMeta = PUBLICATION_STATUS_META[record.publicationStatus];
  const hierarchy = parseHierarchyLevels(record.targetHierarchy);

  const hierarchyLevels = [
    {label: 'Category', value: hierarchy.categoryName},
    {label: 'Subcategory', value: hierarchy.subcategoryName},
    {label: 'Learning Path', value: hierarchy.learningPathName},
    {label: 'Subject', value: hierarchy.subjectName},
    {label: 'Section', value: hierarchy.sectionName},
    {label: 'Topic', value: hierarchy.topicName},
  ];

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center justify-between gap-2 border-b border-border pb-3">
        <div className="flex items-center gap-2">
          <FileText className="h-4 w-4 shrink-0 text-brand" strokeWidth={2} aria-hidden="true" />
          <h4 className="type-small font-bold text-ink">
            Submission Metadata (Read-Only)
          </h4>
        </div>
      </div>

      <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="rounded-control border border-border bg-canvas/55 p-3.5">
          <dt className="type-caption font-semibold text-ink-muted">
            Content ID
          </dt>
          <dd className="mt-1 font-mono type-small font-bold tabular-nums text-ink">
            {record.contentId}
          </dd>
        </div>

        <div className="rounded-control border border-border bg-canvas/55 p-3.5">
          <dt className="type-caption font-semibold text-ink-muted">
            Review Record ID
          </dt>
          <dd className="mt-1 font-mono type-small font-semibold tabular-nums text-ink">
            {record.id}
          </dd>
        </div>

        <div className="rounded-control border border-border bg-canvas/55 p-3.5 sm:col-span-2">
          <dt className="type-caption font-semibold text-ink-muted">
            Content Title
          </dt>
          <dd className="mt-1 type-small font-semibold text-ink">
            {record.contentTitle}
          </dd>
        </div>

        <div className="rounded-control border border-border bg-canvas/55 p-3.5">
          <dt className="type-caption font-semibold text-ink-muted">
            Content Type
          </dt>
          <dd className="mt-1.5">
            <ReviewContentTypeBadge type={record.contentType} />
          </dd>
        </div>

        <div className="rounded-control border border-border bg-canvas/55 p-3.5">
          <dt className="type-caption font-semibold text-ink-muted">
            Priority
          </dt>
          <dd className="mt-1.5">
            <ReviewPriorityBadge priority={record.priority} />
          </dd>
        </div>

        <div className="rounded-control border border-border bg-canvas/55 p-3.5">
          <dt className="type-caption font-semibold text-ink-muted">
            Review Status
          </dt>
          <dd className="mt-1.5">
            <ReviewStatusBadge status={record.reviewStatus} />
          </dd>
        </div>

        <div className="rounded-control border border-border bg-canvas/55 p-3.5">
          <dt className="type-caption font-semibold text-ink-muted">
            Publication Status (Separate from Review)
          </dt>
          <dd className="mt-1.5">
            <span
              className={`inline-flex items-center gap-1 rounded-pill border px-2.5 py-1 type-caption font-semibold ${pubMeta.badgeClass}`}
            >
              <ShieldCheck className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
              <span>{pubMeta.label}</span>
            </span>
          </dd>
        </div>

        <div className="rounded-control border border-border bg-canvas/55 p-3.5">
          <dt className="type-caption font-semibold text-ink-muted">
            Submitted By
          </dt>
          <dd className="mt-1.5 flex items-center gap-2">
            <SubmitterAvatar name={record.submittedByName} />
            <span className="type-small font-medium text-ink">
              {record.submittedByName}
            </span>
          </dd>
        </div>

        <div className="rounded-control border border-border bg-canvas/55 p-3.5">
          <dt className="type-caption font-semibold text-ink-muted">
            Submitted On
          </dt>
          <dd className="mt-1 font-mono type-small tabular-nums text-ink">
            {submittedFormatted.full}
          </dd>
        </div>

        <div className="rounded-control border border-border bg-canvas/55 p-3.5">
          <dt className="type-caption font-semibold text-ink-muted">
            Submission Source
          </dt>
          <dd className="mt-1 type-small font-medium text-ink">
            {record.source === 'bulk_import' ? 'Bulk Import' : 'Manual Entry'}
          </dd>
        </div>

        <div className="rounded-control border border-border bg-canvas/55 p-3.5">
          <dt className="type-caption font-semibold text-ink-muted">
            Assigned Reviewer
          </dt>
          <dd className="mt-1 type-small font-medium text-ink">
            {record.reviewerName ?? (
              <span className="text-ink-muted">Not Assigned</span>
            )}
          </dd>
        </div>

        <div className="rounded-control border border-border bg-canvas/55 p-3.5 sm:col-span-2">
          <dt className="type-caption font-semibold text-ink-muted">
            Last Updated
          </dt>
          <dd className="mt-1 font-mono type-small tabular-nums text-ink">
            {lastUpdatedFormatted.full}
          </dd>
        </div>
      </dl>

      <div className="rounded-card-compact border border-border bg-canvas/55 p-4">
        <div className="flex items-center gap-2 text-ink">
          <FolderTree className="h-4 w-4 shrink-0 text-brand" strokeWidth={2} aria-hidden="true" />
          <h5 className="type-small font-semibold">Learning Hierarchy</h5>
        </div>
        <dl className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {hierarchyLevels.map((level) => (
            <div
              key={level.label}
              className="rounded-control border border-border/80 bg-surface px-3 py-2"
            >
              <dt className="type-caption font-medium text-ink-muted">
                {level.label}
              </dt>
              <dd className="mt-0.5 truncate type-small font-semibold text-ink">
                {level.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
