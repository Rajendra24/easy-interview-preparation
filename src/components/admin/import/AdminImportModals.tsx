'use client';

import {useEffect} from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  FolderTree,
  Loader2,
  Upload,
  X,
} from 'lucide-react';
import {Button} from '@/components/ui/Button';
import {IMPORT_CONTENT_TYPE_LABELS} from '@/data/adminImport';
import type {ImportContentType} from '@/types/adminImport';

interface AdminImportConfirmModalProps {
  open: boolean;
  contentType: ImportContentType;
  fileName: string;
  hierarchyBreadcrumb: string;
  importableCount: number;
  validCount: number;
  warningCount: number;
  phase: 'confirm' | 'importing' | 'completed';
  onCancel: () => void;
  onConfirm: () => void;
}

export function AdminImportConfirmModal({
  open,
  contentType,
  fileName,
  hierarchyBreadcrumb,
  importableCount,
  validCount,
  warningCount,
  phase,
  onCancel,
  onConfirm,
}: AdminImportConfirmModalProps) {
  useEffect(() => {
    if (!open || phase === 'importing') return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onCancel();
      }
    }
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open, phase, onCancel]);

  if (!open) return null;

  const contentTypeLabel = IMPORT_CONTENT_TYPE_LABELS[contentType];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-import-confirm-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/45 p-4 backdrop-blur-xs"
    >
      <div className="w-full max-w-lg rounded-card border border-border bg-surface p-6 shadow-card">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <span
              aria-hidden="true"
              className={[
                'inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-control border',
                phase === 'completed'
                  ? 'border-success/30 bg-success-bg text-success-text'
                  : 'border-brand/25 bg-brand-soft text-brand',
              ].join(' ')}
            >
              {phase === 'completed' ? (
                <CheckCircle2 className="h-5 w-5" strokeWidth={2} />
              ) : phase === 'importing' ? (
                <Loader2 className="h-5 w-5 animate-spin" strokeWidth={2} />
              ) : (
                <Upload className="h-5 w-5" strokeWidth={2} />
              )}
            </span>

            <div>
              <h3 id="admin-import-confirm-title" className="type-h3 text-ink">
                {phase === 'completed'
                  ? 'Import Simulation Completed'
                  : phase === 'importing'
                    ? 'Simulating Content Import...'
                    : 'Confirm Bulk Import'}
              </h3>
              <p className="mt-1 type-small text-ink-secondary">
                {phase === 'completed'
                  ? 'UI preview workflow finished with no database writes.'
                  : phase === 'importing'
                    ? 'Running client-side import simulation for validated rows.'
                    : 'Review your import destination and row count before starting.'}
              </p>
            </div>
          </div>

          {phase !== 'importing' && (
            <button
              type="button"
              aria-label="Close modal"
              onClick={onCancel}
              className="rounded-control p-1 text-ink-muted transition-colors hover:bg-subtle hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
            >
              <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="mt-5 flex flex-col gap-3 rounded-card-compact border border-border bg-canvas/75 p-4">
          <div className="flex items-center justify-between gap-3">
            <span className="type-caption font-semibold text-ink-secondary">
              Content Type
            </span>
            <span className="type-small font-semibold text-ink">
              {contentTypeLabel}
            </span>
          </div>

          <div className="flex items-center justify-between gap-3">
            <span className="type-caption font-semibold text-ink-secondary">
              Source File
            </span>
            <span className="max-w-xs truncate font-mono type-caption text-ink">
              {fileName}
            </span>
          </div>

          <div className="flex items-center justify-between gap-3">
            <span className="type-caption font-semibold text-ink-secondary">
              Importable Rows
            </span>
            <span className="font-mono type-small font-bold tabular-nums text-brand">
              {importableCount.toLocaleString('en-US')} (
              {validCount.toLocaleString('en-US')} valid
              {warningCount > 0
                ? `, ${warningCount.toLocaleString('en-US')} warnings`
                : ''}
              )
            </span>
          </div>

          <div className="border-t border-border pt-2.5">
            <div className="flex items-center gap-1.5 type-caption font-semibold text-ink-secondary">
              <FolderTree className="h-3.5 w-3.5 text-brand" strokeWidth={2} aria-hidden="true" />
              <span>Destination Hierarchy</span>
            </div>
            <p className="mt-1 type-small font-medium text-ink">
              {hierarchyBreadcrumb}
            </p>
          </div>
        </div>

        {warningCount > 0 && phase === 'confirm' && (
          <div
            role="note"
            className="mt-4 flex items-start gap-2.5 rounded-control border border-warning/35 bg-warning-soft px-3.5 py-2.5 type-caption text-warning-text"
          >
            <AlertTriangle
              className="mt-0.5 h-4 w-4 shrink-0"
              strokeWidth={2}
              aria-hidden="true"
            />
            <span>
              <strong>
                {warningCount} {warningCount === 1 ? 'row has' : 'rows have'}{' '}
                nonblocking warnings.
              </strong>{' '}
              Those rows can still be imported, or you may cancel and update the
              source file first.
            </span>
          </div>
        )}

        {phase === 'completed' && (
          <div
            role="status"
            className="mt-4 flex items-start gap-2.5 rounded-control border border-success/30 bg-success-bg px-3.5 py-3 type-small text-success-text"
          >
            <CheckCircle2
              className="mt-0.5 h-4 w-4 shrink-0"
              strokeWidth={2}
              aria-hidden="true"
            />
            <span>
              Import simulation completed successfully for{' '}
              <strong>
                {importableCount.toLocaleString('en-US')} {contentTypeLabel}
              </strong>
              . No records were written to the database (UI-first preview mode).
            </span>
          </div>
        )}

        <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
          {phase === 'confirm' && (
            <>
              <Button type="button" variant="secondary" size="md" onClick={onCancel}>
                Cancel
              </Button>
              <Button
                type="button"
                variant="primary"
                size="md"
                onClick={onConfirm}
                leftIcon={
                  <Upload
                    className="h-icon-sm w-icon-sm"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                }
              >
                Confirm &amp; Start Import
              </Button>
            </>
          )}

          {phase === 'importing' && (
            <Button type="button" variant="primary" size="md" isLoading>
              Importing...
            </Button>
          )}

          {phase === 'completed' && (
            <Button type="button" variant="primary" size="md" onClick={onCancel}>
              Done
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

interface AdminImportUnsavedChangesModalProps {
  open: boolean;
  onContinueEditing: () => void;
  onDiscard: () => void;
}

export function AdminImportUnsavedChangesModal({
  open,
  onContinueEditing,
  onDiscard,
}: AdminImportUnsavedChangesModalProps) {
  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onContinueEditing();
      }
    }
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open, onContinueEditing]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-import-unsaved-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/45 p-4 backdrop-blur-xs"
    >
      <div className="w-full max-w-md rounded-card border border-border bg-surface p-6 shadow-card">
        <div className="flex items-start gap-3">
          <span
            aria-hidden="true"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-control border border-warning/30 bg-warning-soft text-warning-text"
          >
            <AlertTriangle className="h-5 w-5" strokeWidth={2} />
          </span>
          <div>
            <h3 id="admin-import-unsaved-title" className="type-h3 text-ink">
              Discard Unsaved Changes?
            </h3>
            <p className="mt-1 type-small text-ink-secondary">
              You have an active file selection, hierarchy mapping, or
              validation state. Leaving or resetting will clear these unsaved
              import changes.
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
          <Button
            type="button"
            variant="secondary"
            size="md"
            onClick={onContinueEditing}
          >
            Continue Editing
          </Button>
          <Button type="button" variant="primary" size="md" onClick={onDiscard}>
            Discard Changes
          </Button>
        </div>
      </div>
    </div>
  );
}
