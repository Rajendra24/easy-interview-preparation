'use client';

import {
  BarChart3,
  Braces,
  Check,
  CheckCircle2,
  ClipboardList,
  FileSpreadsheet,
  FileText,
  Info,
  Layers,
} from 'lucide-react';
import {DashboardCard} from '@/components/ui/DashboardCard';
import {
  IMPORT_HOW_IT_WORKS_STEPS,
  IMPORT_SUPPORTED_FORMAT_CARDS,
} from '@/data/adminImport';
import type {
  ImportFileFormat,
  ImportValidationLifecycle,
  ImportValidationResult,
} from '@/types/adminImport';

interface AdminImportReferencePanelsProps {
  hasValidSelectedFile: boolean;
  hierarchyComplete: boolean;
  validationState: ImportValidationLifecycle;
  validationResult: ImportValidationResult | null;
  importSimulatedComplete: boolean;
}

const FORMAT_ICON: Record<ImportFileFormat, typeof FileText> = {
  csv: FileText,
  xlsx: FileSpreadsheet,
  json: Braces,
};

export function AdminImportReferencePanels({
  hasValidSelectedFile,
  hierarchyComplete,
  validationState,
  validationResult,
  importSimulatedComplete,
}: AdminImportReferencePanelsProps) {
  const isValidated =
    validationState === 'completed' && validationResult !== null;
  const zeroBlockingErrors =
    isValidated &&
    validationResult.errorRows === 0 &&
    validationResult.validRows + validationResult.warningRows > 0;

  const checklistItems = [
    {
      id: 'type',
      label:
        'Select the correct content type (Lessons, Practice Questions or Interview Questions).',
      done: true,
    },
    {
      id: 'file',
      label: 'Upload a file in a supported format (CSV, XLSX or JSON).',
      done: hasValidSelectedFile,
    },
    {
      id: 'hierarchy',
      label:
        'Map the content to the appropriate hierarchy (Category → Topic).',
      done: hierarchyComplete,
    },
    {
      id: 'validate',
      label: 'Validate the file to check format and required fields.',
      done: isValidated,
    },
    {
      id: 'resolve',
      label: 'Preview the content and resolve any warnings or errors.',
      done: zeroBlockingErrors,
    },
    {
      id: 'import',
      label: 'Start the import once the file is valid.',
      done: importSimulatedComplete,
    },
  ];

  const fileRows = isValidated ? validationResult.totalRows : 0;
  const validRows = isValidated ? validationResult.validRows : 0;
  const warningRows = isValidated ? validationResult.warningRows : 0;
  const errorRows = isValidated ? validationResult.errorRows : 0;

  return (
    <div className="flex flex-col gap-6">
      {/* Import Checklist */}
      <DashboardCard>
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-control border border-brand/25 bg-brand-soft text-brand"
          >
            <ClipboardList className="h-4 w-4" strokeWidth={2} />
          </span>
          <h3 className="type-h4 text-ink">Import Checklist</h3>
        </div>

        <ul className="mt-4 flex flex-col gap-2.5">
          {checklistItems.map((item) => (
            <li key={item.id} className="flex items-start gap-2.5">
              {item.done ? (
                <Check
                  className="mt-0.5 h-4 w-4 shrink-0 text-success-text"
                  strokeWidth={2.5}
                  aria-hidden="true"
                />
              ) : (
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-ink-muted"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              )}
              <span
                className={[
                  'type-small',
                  item.done ? 'text-ink' : 'text-ink-secondary',
                ].join(' ')}
              >
                {item.label}
              </span>
            </li>
          ))}
        </ul>
      </DashboardCard>

      {/* Supported File Formats */}
      <DashboardCard>
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-control border border-brand/25 bg-brand-soft text-brand"
          >
            <Layers className="h-4 w-4" strokeWidth={2} />
          </span>
          <h3 className="type-h4 text-ink">Supported File Formats</h3>
        </div>

        <p className="mt-3 type-small text-ink-secondary">
          You can import content using the following file formats:
        </p>

        <div className="mt-3 grid grid-cols-3 gap-2.5">
          {IMPORT_SUPPORTED_FORMAT_CARDS.map((card) => {
            const Icon = FORMAT_ICON[card.format];
            return (
              <div
                key={card.format}
                className={[
                  'flex items-center justify-center gap-2 rounded-control border px-2.5 py-2.5',
                  card.toneClass,
                ].join(' ')}
              >
                <span
                  aria-hidden="true"
                  className={[
                    'inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-sm',
                    card.iconBgClass,
                  ].join(' ')}
                >
                  <Icon className="h-3.5 w-3.5" strokeWidth={2} />
                </span>
                <span className="type-small font-bold tracking-wide">
                  {card.label}
                </span>
              </div>
            );
          })}
        </div>

        <p className="mt-3 type-caption text-ink-muted">
          Max file size: 10 MB | Use the sample template for the correct format.
        </p>
      </DashboardCard>

      {/* Import Summary */}
      <DashboardCard>
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-control border border-brand/25 bg-brand-soft text-brand"
          >
            <BarChart3 className="h-4 w-4" strokeWidth={2} />
          </span>
          <h3 className="type-h4 text-ink">Import Summary</h3>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
          <div className="rounded-card-compact border border-brand/20 bg-brand-soft px-2.5 py-3 text-center">
            <p className="font-mono type-h3 font-bold tabular-nums text-brand">
              {fileRows.toLocaleString('en-US')}
            </p>
            <p className="mt-0.5 type-caption font-medium text-ink-secondary">
              File Rows
            </p>
          </div>

          <div className="rounded-card-compact border border-success/25 bg-success-bg px-2.5 py-3 text-center">
            <p className="font-mono type-h3 font-bold tabular-nums text-success-text">
              {validRows.toLocaleString('en-US')}
            </p>
            <p className="mt-0.5 type-caption font-medium text-success-text">
              Valid
            </p>
          </div>

          <div className="rounded-card-compact border border-warning/30 bg-warning-soft px-2.5 py-3 text-center">
            <p className="font-mono type-h3 font-bold tabular-nums text-warning-text">
              {warningRows.toLocaleString('en-US')}
            </p>
            <p className="mt-0.5 type-caption font-medium text-warning-text">
              Warnings
            </p>
          </div>

          <div className="rounded-card-compact border border-error/25 bg-error-bg px-2.5 py-3 text-center">
            <p className="font-mono type-h3 font-bold tabular-nums text-error-text">
              {errorRows.toLocaleString('en-US')}
            </p>
            <p className="mt-0.5 type-caption font-medium text-error-text">
              Errors
            </p>
          </div>
        </div>
      </DashboardCard>

      {/* How Import Works */}
      <DashboardCard>
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-control border border-brand/25 bg-brand-soft text-brand"
          >
            <Info className="h-4 w-4" strokeWidth={2} />
          </span>
          <h3 className="type-h4 text-ink">How Import Works</h3>
        </div>

        <ol className="mt-4 flex flex-col gap-3.5">
          {IMPORT_HOW_IT_WORKS_STEPS.map((item, idx) => {
            const isLast = idx === IMPORT_HOW_IT_WORKS_STEPS.length - 1;
            return (
              <li key={item.step} className="relative flex items-start gap-3">
                {!isLast && (
                  <span
                    aria-hidden="true"
                    className="absolute left-3.5 top-7 bottom-[-14px] w-px bg-border"
                  />
                )}
                <span
                  aria-hidden="true"
                  className="relative z-10 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-pill border border-brand/30 bg-brand-soft font-mono type-caption font-bold text-brand"
                >
                  {item.step}
                </span>
                <div className="min-w-0">
                  <p className="type-small font-semibold text-ink">
                    {item.title}
                  </p>
                  <p className="mt-0.5 type-caption text-ink-secondary">
                    {item.description}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </DashboardCard>
    </div>
  );
}
