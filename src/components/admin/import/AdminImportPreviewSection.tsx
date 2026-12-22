'use client';

import {Fragment, useState} from 'react';
import {
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Info,
  ShieldCheck,
} from 'lucide-react';
import {AdminLearningPathStatusBadge} from '@/components/admin/learning-paths/AdminLearningPathBadges';
import {
  PracticeQuestionDifficultyBadge,
  PracticeQuestionTypeBadge,
} from '@/components/admin/questions/AdminPracticeQuestionBadges';
import {Button} from '@/components/ui/Button';
import {DashboardCard} from '@/components/ui/DashboardCard';
import type {ContentStatus} from '@/types/adminCategoryForm';
import type {
  ImportContentType,
  ImportPreviewRow,
  ImportValidationLifecycle,
  ImportValidationResult,
  ImportValidationStatus,
} from '@/types/adminImport';
import type {
  PracticeQuestionDifficulty,
  PracticeQuestionType,
} from '@/types/adminPracticeQuestions';

const PREVIEW_PAGE_SIZE = 25;

interface AdminImportPreviewSectionProps {
  contentType: ImportContentType;
  selectedFile: File | null;
  hierarchyComplete: boolean;
  validationState: ImportValidationLifecycle;
  validationResult: ImportValidationResult | null;
  fileReadError: string | null;
  onValidateFile: () => void;
}

const VALID_STATUSES = new Set<string>([
  'published',
  'draft',
  'in_review',
  'archived',
]);
const VALID_TYPES = new Set<string>([
  'mcq',
  'multiple_select',
  'true_false',
  'coding',
  'output_based',
]);
const VALID_DIFFICULTIES = new Set<string>([
  'beginner',
  'intermediate',
  'advanced',
]);

function ValidationStatusCell({
  status,
  hasDetails,
  expanded,
  onToggle,
}: {
  status: ImportValidationStatus;
  hasDetails: boolean;
  expanded: boolean;
  onToggle: () => void;
}) {
  const icon =
    status === 'valid' ? (
      <CheckCircle2
        className="h-4 w-4 shrink-0 text-success-text"
        strokeWidth={2.2}
        aria-hidden="true"
      />
    ) : status === 'warning' ? (
      <AlertTriangle
        className="h-4 w-4 shrink-0 text-warning-text"
        strokeWidth={2.2}
        aria-hidden="true"
      />
    ) : (
      <AlertCircle
        className="h-4 w-4 shrink-0 text-error-text"
        strokeWidth={2.2}
        aria-hidden="true"
      />
    );

  const label =
    status === 'valid' ? 'Valid' : status === 'warning' ? 'Warning' : 'Error';

  const textClass =
    status === 'valid'
      ? 'text-success-text'
      : status === 'warning'
        ? 'text-warning-text'
        : 'text-error-text';

  if (!hasDetails) {
    return (
      <span
        className={`inline-flex items-center gap-1.5 type-caption font-semibold ${textClass}`}
      >
        {icon}
        <span>{label}</span>
      </span>
    );
  }

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={expanded}
      className={`inline-flex items-center gap-1.5 rounded-control px-1.5 py-0.5 type-caption font-semibold transition-colors hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer ${textClass}`}
    >
      {icon}
      <span>{label}</span>
      {expanded ? (
        <ChevronUp className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
      ) : (
        <ChevronDown className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
      )}
    </button>
  );
}

export function AdminImportPreviewSection({
  contentType,
  selectedFile,
  hierarchyComplete,
  validationState,
  validationResult,
  fileReadError,
  onValidateFile,
}: AdminImportPreviewSectionProps) {
  const [expandedRowNumbers, setExpandedRowNumbers] = useState<Set<number>>(
    () => new Set(),
  );
  const [previewPage, setPreviewPage] = useState(1);

  const rows = validationResult?.rows ?? [];
  const totalPreviewPages = Math.max(
    1,
    Math.ceil(rows.length / PREVIEW_PAGE_SIZE),
  );
  const safePage = Math.min(previewPage, totalPreviewPages);
  const pageStart = (safePage - 1) * PREVIEW_PAGE_SIZE;
  const visibleRows = rows.slice(pageStart, pageStart + PREVIEW_PAGE_SIZE);

  function toggleRowExpansion(rowNumber: number) {
    setExpandedRowNumbers((prev) => {
      const next = new Set(prev);
      if (next.has(rowNumber)) {
        next.delete(rowNumber);
      } else {
        next.add(rowNumber);
      }
      return next;
    });
  }

  function renderBanner() {
    if (fileReadError) {
      return (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-control border border-error/30 bg-error-bg px-3.5 py-2.5 type-small text-error-text"
        >
          <AlertCircle
            className="mt-0.5 h-4 w-4 shrink-0"
            strokeWidth={2}
            aria-hidden="true"
          />
          <span>{fileReadError}</span>
        </div>
      );
    }

    if (validationState === 'failed' && validationResult?.globalError) {
      return (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-control border border-error/30 bg-error-bg px-3.5 py-2.5 type-small text-error-text"
        >
          <AlertCircle
            className="mt-0.5 h-4 w-4 shrink-0"
            strokeWidth={2}
            aria-hidden="true"
          />
          <span>{validationResult.globalError}</span>
        </div>
      );
    }

    if (validationState === 'completed' && validationResult) {
      if (validationResult.errorRows > 0) {
        return (
          <div
            role="status"
            className="flex items-start gap-2.5 rounded-control border border-error/30 bg-error-bg px-3.5 py-2.5 type-small text-error-text"
          >
            <AlertCircle
              className="mt-0.5 h-4 w-4 shrink-0"
              strokeWidth={2}
              aria-hidden="true"
            />
            <span>
              Validation found{' '}
              <strong>
                {validationResult.errorRows}{' '}
                {validationResult.errorRows === 1 ? 'error' : 'errors'}
              </strong>
              {validationResult.warningRows > 0
                ? ` and ${validationResult.warningRows} ${validationResult.warningRows === 1 ? 'warning' : 'warnings'}`
                : ''}{' '}
              across {validationResult.totalRows} rows. Fix errors and
              revalidate before importing.
            </span>
          </div>
        );
      }

      if (validationResult.warningRows > 0) {
        return (
          <div
            role="status"
            className="flex items-start gap-2.5 rounded-control border border-warning/35 bg-warning-soft px-3.5 py-2.5 type-small text-warning-text"
          >
            <AlertTriangle
              className="mt-0.5 h-4 w-4 shrink-0"
              strokeWidth={2}
              aria-hidden="true"
            />
            <span>
              Validation completed with{' '}
              <strong>
                {validationResult.warningRows}{' '}
                {validationResult.warningRows === 1 ? 'warning' : 'warnings'}
              </strong>{' '}
              (nonblocking) and {validationResult.validRows} valid rows. Click
              any Warning row to inspect details.
            </span>
          </div>
        );
      }

      return (
        <div
          role="status"
          className="flex items-start gap-2.5 rounded-control border border-success/30 bg-success-bg px-3.5 py-2.5 type-small text-success-text"
        >
          <CheckCircle2
            className="mt-0.5 h-4 w-4 shrink-0"
            strokeWidth={2}
            aria-hidden="true"
          />
          <span>
            All {validationResult.totalRows}{' '}
            {validationResult.totalRows === 1 ? 'row passed' : 'rows passed'}{' '}
            validation with zero errors. Ready to start import simulation.
          </span>
        </div>
      );
    }

    if (selectedFile && hierarchyComplete) {
      return (
        <div
          role="status"
          className="flex items-start gap-2.5 rounded-control border border-success/30 bg-success-bg px-3.5 py-2.5 type-small text-success-text"
        >
          <CheckCircle2
            className="mt-0.5 h-4 w-4 shrink-0"
            strokeWidth={2}
            aria-hidden="true"
          />
          <span>
            <strong className="font-semibold">File ready for validation.</strong>{' '}
            Click &ldquo;Validate File&rdquo; to check content, format and
            required fields.
          </span>
        </div>
      );
    }

    return (
      <div
        role="status"
        className="flex items-start gap-2.5 rounded-control border border-info/30 bg-info-bg px-3.5 py-2.5 type-small text-info-text"
      >
        <Info
          className="mt-0.5 h-4 w-4 shrink-0"
          strokeWidth={2}
          aria-hidden="true"
        />
        <span>
          Upload a file and select the content hierarchy to begin validation.
        </span>
      </div>
    );
  }

  function renderTableHeader() {
    if (contentType === 'lessons') {
      return (
        <tr className="border-b border-border bg-canvas/75 dark:bg-subtle/35">
          <th scope="col" className="w-16 px-3.5 py-3 type-small font-semibold text-ink">
            Row
          </th>
          <th scope="col" className="px-3.5 py-3 type-small font-semibold text-ink">
            Title
          </th>
          <th scope="col" className="w-36 px-3.5 py-3 type-small font-semibold text-ink">
            Status
          </th>
          <th scope="col" className="w-36 px-3.5 py-3 type-small font-semibold text-ink">
            Validation
          </th>
        </tr>
      );
    }

    if (contentType === 'practice_questions') {
      return (
        <tr className="border-b border-border bg-canvas/75 dark:bg-subtle/35">
          <th scope="col" className="w-16 px-3.5 py-3 type-small font-semibold text-ink">
            Row
          </th>
          <th scope="col" className="px-3.5 py-3 type-small font-semibold text-ink">
            Question
          </th>
          <th scope="col" className="w-36 px-3.5 py-3 type-small font-semibold text-ink">
            Type
          </th>
          <th scope="col" className="w-36 px-3.5 py-3 type-small font-semibold text-ink">
            Difficulty
          </th>
          <th scope="col" className="w-32 px-3.5 py-3 type-small font-semibold text-ink">
            Status
          </th>
        </tr>
      );
    }

    return (
      <tr className="border-b border-border bg-canvas/75 dark:bg-subtle/35">
        <th scope="col" className="w-16 px-3.5 py-3 type-small font-semibold text-ink">
          Row
        </th>
        <th scope="col" className="px-3.5 py-3 type-small font-semibold text-ink">
          Question
        </th>
        <th scope="col" className="w-36 px-3.5 py-3 type-small font-semibold text-ink">
          Difficulty
        </th>
        <th scope="col" className="w-32 px-3.5 py-3 type-small font-semibold text-ink">
          Status
        </th>
        <th scope="col" className="w-32 px-3.5 py-3 type-small font-semibold text-ink">
          Validation
        </th>
      </tr>
    );
  }

  function renderRowCells(row: ImportPreviewRow, expanded: boolean) {
    const colSpan = contentType === 'lessons' ? 4 : 5;
    const hasDetails = row.issues.length > 0;

    if (contentType === 'lessons') {
      const title = String(row.normalizedData.title ?? '(Missing title)');
      const rawStatus = String(row.normalizedData.status ?? '');

      return (
        <Fragment key={row.rowNumber}>
          <tr className="transition-colors hover:bg-canvas/55 dark:hover:bg-subtle/25">
            <td className="px-3.5 py-3 font-mono type-small tabular-nums text-ink-secondary">
              {row.rowNumber}
            </td>
            <td className="max-w-xs px-3.5 py-3">
              <span title={title} className="block truncate type-small text-ink">
                {title}
              </span>
            </td>
            <td className="px-3.5 py-3 whitespace-nowrap">
              {VALID_STATUSES.has(rawStatus) ? (
                <AdminLearningPathStatusBadge
                  status={rawStatus as ContentStatus}
                />
              ) : (
                <span className="type-caption text-error-text">
                  {rawStatus || 'Invalid'}
                </span>
              )}
            </td>
            <td className="px-3.5 py-3 whitespace-nowrap">
              <ValidationStatusCell
                status={row.status}
                hasDetails={hasDetails}
                expanded={expanded}
                onToggle={() => toggleRowExpansion(row.rowNumber)}
              />
            </td>
          </tr>
          {expanded && hasDetails && (
            <tr className="bg-canvas/50 dark:bg-subtle/20">
              <td colSpan={colSpan} className="px-4 py-3">
                <RowIssuesPanel row={row} />
              </td>
            </tr>
          )}
        </Fragment>
      );
    }

    if (contentType === 'practice_questions') {
      const questionText = String(
        row.normalizedData.questionText ?? '(Missing question)',
      );
      const qType = row.normalizedData.questionType;
      const rawQType = String(row.normalizedData.rawQuestionType ?? 'Unknown');
      const diff = row.normalizedData.difficulty;
      const rawDiff = String(row.normalizedData.rawDifficulty ?? 'Unknown');

      return (
        <Fragment key={row.rowNumber}>
          <tr className="transition-colors hover:bg-canvas/55 dark:hover:bg-subtle/25">
            <td className="px-3.5 py-3 font-mono type-small tabular-nums text-ink-secondary">
              {row.rowNumber}
            </td>
            <td className="max-w-xs px-3.5 py-3">
              <span
                title={questionText}
                className="block truncate type-small text-ink"
              >
                {questionText}
              </span>
            </td>
            <td className="px-3.5 py-3 whitespace-nowrap">
              {typeof qType === 'string' && VALID_TYPES.has(qType) ? (
                <PracticeQuestionTypeBadge
                  type={qType as PracticeQuestionType}
                />
              ) : (
                <span className="rounded-pill border border-error/25 bg-error-bg px-2.5 py-0.5 type-caption font-semibold text-error-text">
                  {rawQType}
                </span>
              )}
            </td>
            <td className="px-3.5 py-3 whitespace-nowrap">
              {typeof diff === 'string' && VALID_DIFFICULTIES.has(diff) ? (
                <PracticeQuestionDifficultyBadge
                  difficulty={diff as PracticeQuestionDifficulty}
                />
              ) : (
                <span className="rounded-pill border border-error/25 bg-error-bg px-2.5 py-0.5 type-caption font-semibold text-error-text">
                  {rawDiff}
                </span>
              )}
            </td>
            <td className="px-3.5 py-3 whitespace-nowrap">
              <ValidationStatusCell
                status={row.status}
                hasDetails={hasDetails}
                expanded={expanded}
                onToggle={() => toggleRowExpansion(row.rowNumber)}
              />
            </td>
          </tr>
          {expanded && hasDetails && (
            <tr className="bg-canvas/50 dark:bg-subtle/20">
              <td colSpan={colSpan} className="px-4 py-3">
                <RowIssuesPanel row={row} />
              </td>
            </tr>
          )}
        </Fragment>
      );
    }

    // Interview Questions preview row
    const questionText = String(
      row.normalizedData.questionText ?? '(Missing question)',
    );
    const diff = row.normalizedData.difficulty;
    const rawDiff = String(row.normalizedData.rawDifficulty ?? 'Unknown');
    const st = row.normalizedData.status;
    const rawSt = String(row.normalizedData.rawStatus ?? 'Unknown');

    return (
      <Fragment key={row.rowNumber}>
        <tr className="transition-colors hover:bg-canvas/55 dark:hover:bg-subtle/25">
          <td className="px-3.5 py-3 font-mono type-small tabular-nums text-ink-secondary">
            {row.rowNumber}
          </td>
          <td className="max-w-xs px-3.5 py-3">
            <span
              title={questionText}
              className="block truncate type-small text-ink"
            >
              {questionText}
            </span>
          </td>
          <td className="px-3.5 py-3 whitespace-nowrap">
            {typeof diff === 'string' && VALID_DIFFICULTIES.has(diff) ? (
              <PracticeQuestionDifficultyBadge
                difficulty={diff as PracticeQuestionDifficulty}
              />
            ) : (
              <span className="rounded-pill border border-error/25 bg-error-bg px-2.5 py-0.5 type-caption font-semibold text-error-text">
                {rawDiff}
              </span>
            )}
          </td>
          <td className="px-3.5 py-3 whitespace-nowrap">
            {typeof st === 'string' && VALID_STATUSES.has(st) ? (
              <AdminLearningPathStatusBadge status={st as ContentStatus} />
            ) : (
              <span className="rounded-pill border border-error/25 bg-error-bg px-2.5 py-0.5 type-caption font-semibold text-error-text">
                {rawSt}
              </span>
            )}
          </td>
          <td className="px-3.5 py-3 whitespace-nowrap">
            <ValidationStatusCell
              status={row.status}
              hasDetails={hasDetails}
              expanded={expanded}
              onToggle={() => toggleRowExpansion(row.rowNumber)}
            />
          </td>
        </tr>
        {expanded && hasDetails && (
          <tr className="bg-canvas/50 dark:bg-subtle/20">
            <td colSpan={colSpan} className="px-4 py-3">
              <RowIssuesPanel row={row} />
            </td>
          </tr>
        )}
      </Fragment>
    );
  }

  return (
    <DashboardCard>
      <div className="flex items-start gap-2.5">
        <span
          aria-hidden="true"
          className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-pill border border-brand/30 bg-brand-soft font-mono type-caption font-bold text-brand"
        >
          4
        </span>
        <div className="min-w-0">
          <h3 className="type-h4 text-ink">Validate &amp; Preview</h3>
          <p className="mt-0.5 type-caption text-ink-secondary">
            Validate your file and preview the content before importing.
          </p>
        </div>
      </div>

      {/* Status Banner + Validate File Trigger */}
      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0 flex-1">{renderBanner()}</div>

        <Button
          type="button"
          variant="primary"
          size="md"
          isLoading={validationState === 'validating'}
          onClick={() => {
            setPreviewPage(1);
            setExpandedRowNumbers(new Set());
            onValidateFile();
          }}
          leftIcon={
            <ShieldCheck
              className="h-icon-sm w-icon-sm"
              strokeWidth={2}
              aria-hidden="true"
            />
          }
          className="w-full shrink-0 sm:w-auto"
        >
          Validate File
        </Button>
      </div>

      {/* Parsed Rows Preview Table (shown once validation has produced parsed rows) */}
      {validationResult && rows.length > 0 && (
        <div className="mt-4">
          <div className="overflow-x-auto rounded-card-compact border border-border">
            <table className="w-full min-w-xl border-collapse text-left">
              <thead>{renderTableHeader()}</thead>
              <tbody className="divide-y divide-border">
                {visibleRows.map((row) =>
                  renderRowCells(row, expandedRowNumbers.has(row.rowNumber)),
                )}
              </tbody>
            </table>
          </div>

          {rows.length > PREVIEW_PAGE_SIZE && (
            <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <p className="type-caption text-ink-secondary tabular-nums">
                Showing rows {pageStart + 1} to{' '}
                {Math.min(pageStart + PREVIEW_PAGE_SIZE, rows.length)} of{' '}
                {rows.length.toLocaleString('en-US')} parsed rows
              </p>

              <div className="inline-flex items-center gap-2">
                <button
                  type="button"
                  disabled={safePage <= 1}
                  onClick={() => setPreviewPage((p) => Math.max(1, p - 1))}
                  className="inline-flex h-8 items-center gap-1 rounded-control border border-border bg-surface px-2.5 type-caption font-semibold text-ink-secondary hover:bg-subtle disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
                >
                  <ChevronLeft className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                  <span>Prev</span>
                </button>
                <span className="font-mono type-caption tabular-nums text-ink-secondary">
                  {safePage} / {totalPreviewPages}
                </span>
                <button
                  type="button"
                  disabled={safePage >= totalPreviewPages}
                  onClick={() =>
                    setPreviewPage((p) => Math.min(totalPreviewPages, p + 1))
                  }
                  className="inline-flex h-8 items-center gap-1 rounded-control border border-border bg-surface px-2.5 type-caption font-semibold text-ink-secondary hover:bg-subtle disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
                >
                  <span>Next</span>
                  <ChevronRight className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </DashboardCard>
  );
}

function RowIssuesPanel({row}: {row: ImportPreviewRow}) {
  return (
    <div className="flex flex-col gap-1.5">
      <p className="type-caption font-semibold text-ink">
        Row {row.rowNumber} Validation Details
      </p>
      <ul className="flex flex-col gap-1">
        {row.issues.map((issue, idx) => (
          <li
            key={`${row.rowNumber}-${issue.field}-${idx}`}
            className={[
              'flex items-start gap-2 type-caption',
              issue.severity === 'error'
                ? 'text-error-text'
                : 'text-warning-text',
            ].join(' ')}
          >
            {issue.severity === 'error' ? (
              <AlertCircle
                className="mt-0.5 h-3.5 w-3.5 shrink-0"
                strokeWidth={2}
                aria-hidden="true"
              />
            ) : (
              <AlertTriangle
                className="mt-0.5 h-3.5 w-3.5 shrink-0"
                strokeWidth={2}
                aria-hidden="true"
              />
            )}
            <span>
              <strong className="font-mono font-semibold">{issue.field}:</strong>{' '}
              {issue.message}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
