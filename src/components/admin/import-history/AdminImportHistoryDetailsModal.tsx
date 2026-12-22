'use client';

import {useEffect, useState} from 'react';
import {
  AlertCircle,
  AlertTriangle,
  Calendar,
  CheckCircle2,
  FolderTree,
  Info,
  User,
  X,
} from 'lucide-react';
import {Button} from '@/components/ui/Button';
import {ButtonLink} from '@/components/ui/ButtonLink';
import {
  IMPORT_HISTORY_STATUS_FULL_LABELS,
  formatImportHistoryFileSize,
  formatImportHistoryTimestamp,
} from '@/data/adminImportHistory';
import type {ImportHistoryRecord} from '@/types/adminImportHistory';
import {
  ImportContentTypeBadge,
  ImportFileTypeIcon,
  ImportStatusBadge,
} from './AdminImportHistoryBadges';

interface AdminImportHistoryDetailsModalProps {
  record: ImportHistoryRecord | null;
  initialTab?: 'overview' | 'validation';
  onClose: () => void;
}

export function AdminImportHistoryDetailsModal({
  record,
  initialTab = 'overview',
  onClose,
}: AdminImportHistoryDetailsModalProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'validation'>(
    initialTab,
  );

  useEffect(() => {
    setActiveTab(initialTab);
  }, [record?.id, initialTab]);

  useEffect(() => {
    if (!record) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [record, onClose]);

  if (!record) return null;

  const startedFormatted = formatImportHistoryTimestamp(record.startedAt);
  const completedFormatted = record.completedAt
    ? formatImportHistoryTimestamp(record.completedAt)
    : null;
  const warningCount = record.warningCount ?? record.warnings?.length ?? 0;
  const errorMessages = record.errors ?? [];
  const warningMessages = record.warnings ?? [];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="import-history-detail-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/45 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-card border border-border bg-surface p-5 shadow-card sm:p-6"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Header Badge & Close */}
        <div className="mb-4 flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-pill border border-info/25 bg-info-bg px-3 py-1 type-caption font-semibold text-info-text">
            <Info className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
            <span>Import Record Details (Read-Only)</span>
          </span>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close import details modal"
            className="inline-flex h-8 w-8 items-center justify-center rounded-control text-ink-muted transition-colors hover:bg-subtle hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
          >
            <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </button>
        </div>

        {/* File & Status Summary Header */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex min-w-0 items-center gap-3">
            <ImportFileTypeIcon format={record.fileType} />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono type-small font-bold tabular-nums text-brand">
                  {record.id}
                </span>
                <ImportContentTypeBadge type={record.contentType} />
                <ImportStatusBadge
                  status={record.status}
                  customLabel={IMPORT_HISTORY_STATUS_FULL_LABELS[record.status]}
                />
              </div>
              <h3
                id="import-history-detail-title"
                className="mt-1 truncate type-h3 font-bold text-ink"
                title={record.fileName}
              >
                {record.fileName}
              </h3>
              <p className="mt-0.5 font-mono type-caption text-ink-secondary tabular-nums">
                {record.fileType.toUpperCase()} ·{' '}
                {formatImportHistoryFileSize(record.fileSizeBytes)}
              </p>
            </div>
          </div>
        </div>

        {/* Tabs: Overview vs Validation Summary */}
        <div
          role="tablist"
          aria-label="Import details sections"
          className="mt-5 inline-flex items-center gap-1 rounded-control border border-border bg-canvas p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'overview'}
            onClick={() => setActiveTab('overview')}
            className={[
              'rounded-control px-3 py-1.5 type-caption font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus',
              activeTab === 'overview'
                ? 'bg-surface text-brand shadow-header'
                : 'text-ink-secondary hover:text-ink',
            ].join(' ')}
          >
            Import Overview
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'validation'}
            onClick={() => setActiveTab('validation')}
            className={[
              'rounded-control px-3 py-1.5 type-caption font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus',
              activeTab === 'validation'
                ? 'bg-surface text-brand shadow-header'
                : 'text-ink-secondary hover:text-ink',
            ].join(' ')}
          >
            Validation Summary (
            {(errorMessages.length + warningMessages.length).toLocaleString(
              'en-US',
            )}
            )
          </button>
        </div>

        {/* Outcome Breakdown Grid */}
        <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-5">
          <div className="rounded-card-compact border border-border bg-canvas/70 px-3 py-2.5 text-center">
            <p className="font-mono type-h4 font-bold tabular-nums text-ink">
              {record.totalRecords.toLocaleString('en-US')}
            </p>
            <p className="type-caption text-ink-secondary">Total Records</p>
          </div>
          <div className="rounded-card-compact border border-success/25 bg-success-bg px-3 py-2.5 text-center">
            <p className="font-mono type-h4 font-bold tabular-nums text-success-text">
              {record.importedRecords.toLocaleString('en-US')}
            </p>
            <p className="type-caption text-success-text">Imported</p>
          </div>
          <div className="rounded-card-compact border border-error/25 bg-error-bg px-3 py-2.5 text-center">
            <p className="font-mono type-h4 font-bold tabular-nums text-error-text">
              {record.failedRecords.toLocaleString('en-US')}
            </p>
            <p className="type-caption text-error-text">Failed</p>
          </div>
          <div className="rounded-card-compact border border-warning/25 bg-warning-soft px-3 py-2.5 text-center">
            <p className="font-mono type-h4 font-bold tabular-nums text-warning-text">
              {record.skippedRecords.toLocaleString('en-US')}
            </p>
            <p className="type-caption text-warning-text">Skipped</p>
          </div>
          <div className="col-span-2 rounded-card-compact border border-brand/20 bg-brand-soft px-3 py-2.5 text-center sm:col-span-1">
            <p className="font-mono type-h4 font-bold tabular-nums text-brand">
              {warningCount.toLocaleString('en-US')}
            </p>
            <p className="type-caption text-ink-secondary">Warnings</p>
          </div>
        </div>

        {activeTab === 'overview' ? (
          <div className="mt-4 flex flex-col gap-3">
            {/* Metadata Details */}
            <div className="grid grid-cols-1 gap-3 rounded-card-compact border border-border bg-canvas/60 p-4 sm:grid-cols-2">
              <div className="flex items-start gap-2">
                <User
                  className="mt-0.5 h-4 w-4 shrink-0 text-ink-muted"
                  strokeWidth={1.85}
                  aria-hidden="true"
                />
                <div>
                  <p className="type-caption font-semibold text-ink-secondary">
                    Imported By
                  </p>
                  <p className="type-small font-medium text-ink">
                    {record.importedBy}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2">
                <Calendar
                  className="mt-0.5 h-4 w-4 shrink-0 text-ink-muted"
                  strokeWidth={1.85}
                  aria-hidden="true"
                />
                <div>
                  <p className="type-caption font-semibold text-ink-secondary">
                    Started At (UTC)
                  </p>
                  <p className="font-mono type-small tabular-nums text-ink">
                    {startedFormatted.full}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2">
                <Calendar
                  className="mt-0.5 h-4 w-4 shrink-0 text-ink-muted"
                  strokeWidth={1.85}
                  aria-hidden="true"
                />
                <div>
                  <p className="type-caption font-semibold text-ink-secondary">
                    Completed At (UTC)
                  </p>
                  <p className="font-mono type-small tabular-nums text-ink">
                    {completedFormatted
                      ? completedFormatted.full
                      : 'Processing in progress'}
                  </p>
                </div>
              </div>

              {record.pendingRecords > 0 && (
                <div>
                  <p className="type-caption font-semibold text-ink-secondary">
                    Pending Records
                  </p>
                  <p className="font-mono type-small font-semibold tabular-nums text-brand">
                    {record.pendingRecords.toLocaleString('en-US')} remaining
                  </p>
                </div>
              )}
            </div>

            {record.targetHierarchy && (
              <div className="rounded-card-compact border border-border bg-canvas/60 p-4">
                <p className="inline-flex items-center gap-1.5 type-caption font-semibold text-ink-secondary">
                  <FolderTree
                    className="h-3.5 w-3.5 text-brand"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                  <span>Target Content Hierarchy</span>
                </p>
                <p className="mt-1 type-small leading-relaxed text-ink">
                  {record.targetHierarchy}
                </p>
              </div>
            )}

            <p className="type-caption text-ink-muted">
              Note: Original uploaded source files are not stored on the server
              in this UI-first preview, so direct file re-download is unavailable.
            </p>
          </div>
        ) : (
          <div className="mt-4 flex flex-col gap-3">
            {errorMessages.length === 0 && warningMessages.length === 0 ? (
              <div className="flex items-start gap-2.5 rounded-control border border-success/30 bg-success-bg px-4 py-3 type-small text-success-text">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0"
                  strokeWidth={2}
                  aria-hidden="true"
                />
                <span>
                  {record.status === 'in_progress'
                    ? `No errors or warnings detected so far (${record.importedRecords} processed, ${record.pendingRecords} pending).`
                    : 'All records passed validation with zero errors and zero warnings.'}
                </span>
              </div>
            ) : (
              <>
                {errorMessages.length > 0 && (
                  <div className="rounded-card-compact border border-error/25 bg-error-bg p-4">
                    <p className="inline-flex items-center gap-1.5 type-small font-semibold text-error-text">
                      <AlertCircle
                        className="h-4 w-4 shrink-0"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                      <span>
                        Errors ({errorMessages.length.toLocaleString('en-US')})
                      </span>
                    </p>
                    <ul className="mt-2 flex list-disc flex-col gap-1.5 pl-5 type-caption text-error-text">
                      {errorMessages.map((msg) => (
                        <li key={msg}>{msg}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {warningMessages.length > 0 && (
                  <div className="rounded-card-compact border border-warning/30 bg-warning-soft p-4">
                    <p className="inline-flex items-center gap-1.5 type-small font-semibold text-warning-text">
                      <AlertTriangle
                        className="h-4 w-4 shrink-0"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                      <span>
                        Warnings &amp; Skipped Details (
                        {warningMessages.length.toLocaleString('en-US')})
                      </span>
                    </p>
                    <ul className="mt-2 flex list-disc flex-col gap-1.5 pl-5 type-caption text-warning-text">
                      {warningMessages.map((msg) => (
                        <li key={msg}>{msg}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </>
            )}
          </div>
        )}

        {/* Footer */}
        <div className="mt-5 flex flex-col-reverse gap-2.5 border-t border-border pt-4 sm:flex-row sm:items-center sm:justify-end">
          <Button
            type="button"
            variant="secondary"
            size="md"
            onClick={onClose}
            className="w-full sm:w-auto"
          >
            Close
          </Button>
          <ButtonLink
            href="/admin/import"
            variant="primary"
            size="md"
            className="w-full sm:w-auto"
          >
            Start New Import
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}
