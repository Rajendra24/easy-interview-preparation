'use client';

import Link from 'next/link';
import {useRouter} from 'next/navigation';
import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
  type DragEvent,
  type KeyboardEvent,
} from 'react';
import {
  AlertCircle,
  BookOpen,
  Braces,
  CheckCircle2,
  Database,
  Download,
  FileSpreadsheet,
  FileText,
  FolderTree,
  GraduationCap,
  History,
  Info,
  Layers,
  Monitor,
  Save,
  Upload,
  UploadCloud,
  X,
} from 'lucide-react';
import {useAdminWorkspace} from '@/components/admin/AdminWorkspaceContext';
import {Button} from '@/components/ui/Button';
import {DashboardCard} from '@/components/ui/DashboardCard';
import {SelectDropdown} from '@/components/ui/SelectDropdown';
import {
  ADMIN_LESSON_FORM_CATEGORY_OPTIONS,
  getAddLessonFormHierarchyOptions,
  isValidLessonHierarchyCombination,
  resolveLessonHierarchyPreview,
} from '@/data/adminLessons';
import {
  IMPORT_CONTENT_TYPE_LABELS,
  IMPORT_CONTENT_TYPE_OPTIONS,
  IMPORT_DRAFT_STORAGE_KEY,
  createInitialImportFormState,
  detectImportFileFormat,
  formatImportFileSize,
  getImportSampleTemplate,
} from '@/data/adminImport';
import {
  parseImportFile,
  validateSelectedImportFile,
} from '@/lib/adminImportParser';
import {validateParsedImportRecords} from '@/lib/adminImportValidation';
import type {
  ImportContentType,
  ImportDraftSnapshot,
  ImportFileFormat,
  ImportFormState,
} from '@/types/adminImport';
import {
  AdminImportConfirmModal,
  AdminImportUnsavedChangesModal,
} from './AdminImportModals';
import {AdminImportPreviewSection} from './AdminImportPreviewSection';
import {AdminImportReferencePanels} from './AdminImportReferencePanels';

function FileFormatBadgeIcon({format}: {format: ImportFileFormat | null}) {
  if (format === 'xlsx') {
    return (
      <span
        aria-hidden="true"
        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-control border border-success/25 bg-success-bg text-success-text"
      >
        <FileSpreadsheet className="h-4 w-4" strokeWidth={2} />
      </span>
    );
  }
  if (format === 'json') {
    return (
      <span
        aria-hidden="true"
        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-control border border-brand-secondary/25 bg-secondary-soft text-brand-secondary-text"
      >
        <Braces className="h-4 w-4" strokeWidth={2} />
      </span>
    );
  }
  return (
    <span
      aria-hidden="true"
      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-control border border-success/25 bg-success-bg text-success-text"
    >
      <FileText className="h-4 w-4" strokeWidth={2} />
    </span>
  );
}

export function AdminImportView() {
  const router = useRouter();
  const {notify} = useAdminWorkspace();

  const [formState, setFormState] = useState<ImportFormState>(
    createInitialImportFormState,
  );
  const [fileReadError, setFileReadError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isDirty, setIsDirty] = useState(false);
  const [savedDraftBanner, setSavedDraftBanner] =
    useState<ImportDraftSnapshot | null>(null);
  const [draftStatusNotice, setDraftStatusNotice] = useState<string | null>(
    null,
  );
  const [importModalOpen, setImportModalOpen] = useState(false);
  const [importPhase, setImportPhase] = useState<
    'confirm' | 'importing' | 'completed'
  >('confirm');
  const [importSimulatedComplete, setImportSimulatedComplete] = useState(false);
  const [pendingLeaveAction, setPendingLeaveAction] = useState<
    {type: 'reset'} | {type: 'navigate'; href: string} | null
  >(null);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const validationRunRef = useRef(0);
  const importTimerRef = useRef<number | null>(null);

  const contentTypeFieldId = useId();
  const categoryFieldId = useId();
  const subcategoryFieldId = useId();
  const learningPathFieldId = useId();
  const subjectFieldId = useId();
  const sectionFieldId = useId();
  const topicFieldId = useId();

  // Check sessionStorage on mount for a temporarily saved UI draft
  useEffect(() => {
    try {
      const raw = window.sessionStorage.getItem(IMPORT_DRAFT_STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as ImportDraftSnapshot;
      if (parsed && typeof parsed.contentType === 'string') {
        setSavedDraftBanner(parsed);
      }
    } catch {
      // Ignore storage read errors safely
    }
  }, []);

  // Warn browser tab close/refresh when unsaved changes exist
  useEffect(() => {
    if (!isDirty) return;
    function handleBeforeUnload(event: BeforeUnloadEvent) {
      event.preventDefault();
      event.returnValue = '';
    }
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [isDirty]);

  useEffect(() => {
    return () => {
      if (importTimerRef.current !== null) {
        window.clearTimeout(importTimerRef.current);
      }
    };
  }, []);

  const hierarchyOptions = useMemo(
    () =>
      getAddLessonFormHierarchyOptions({
        categoryId: formState.categoryId,
        subcategoryId: formState.subcategoryId,
        learningPathId: formState.learningPathId,
        subjectId: formState.subjectId,
        sectionId: formState.sectionId,
      }),
    [
      formState.categoryId,
      formState.subcategoryId,
      formState.learningPathId,
      formState.subjectId,
      formState.sectionId,
    ],
  );

  const hierarchyComplete = useMemo(
    () =>
      isValidLessonHierarchyCombination({
        categoryId: formState.categoryId,
        subcategoryId: formState.subcategoryId,
        learningPathId: formState.learningPathId,
        subjectId: formState.subjectId,
        sectionId: formState.sectionId,
        topicId: formState.topicId,
      }),
    [
      formState.categoryId,
      formState.subcategoryId,
      formState.learningPathId,
      formState.subjectId,
      formState.sectionId,
      formState.topicId,
    ],
  );

  const resolvedHierarchy = useMemo(
    () =>
      resolveLessonHierarchyPreview({
        categoryId: formState.categoryId,
        subcategoryId: formState.subcategoryId,
        learningPathId: formState.learningPathId,
        subjectId: formState.subjectId,
        sectionId: formState.sectionId,
        topicId: formState.topicId,
        title: '',
      }),
    [
      formState.categoryId,
      formState.subcategoryId,
      formState.learningPathId,
      formState.subjectId,
      formState.sectionId,
      formState.topicId,
    ],
  );

  const hierarchyBreadcrumb = useMemo(() => {
    const parts = [
      resolvedHierarchy.categoryName,
      resolvedHierarchy.subcategoryName,
      resolvedHierarchy.learningPathName,
      resolvedHierarchy.subjectName,
      resolvedHierarchy.sectionName,
      resolvedHierarchy.topicName,
    ].filter(Boolean);
    return parts.length > 0 ? parts.join(' → ') : 'Incomplete hierarchy';
  }, [resolvedHierarchy]);

  const selectedFileFormat = formState.selectedFile
    ? detectImportFileFormat(formState.selectedFile.name)
    : null;

  const hasValidSelectedFile =
    formState.selectedFile !== null && !fileReadError;

  const importableCount =
    formState.validationResult &&
    formState.validationState === 'completed' &&
    formState.validationResult.errorRows === 0
      ? formState.validationResult.validRows +
        formState.validationResult.warningRows
      : 0;

  const canStartImport =
    hasValidSelectedFile &&
    hierarchyComplete &&
    formState.validationState === 'completed' &&
    formState.validationResult !== null &&
    formState.validationResult.errorRows === 0 &&
    importableCount > 0;

  function invalidateValidationState() {
    validationRunRef.current += 1;
    setImportSimulatedComplete(false);
    setDraftStatusNotice(null);
  }

  function handleContentTypeChange(nextType: ImportContentType) {
    invalidateValidationState();
    setIsDirty(true);
    setFormState((prev) => ({
      ...prev,
      contentType: nextType,
      validationState: 'not_started',
      validationResult: null,
    }));
  }

  function applySelectedFile(file: File | null) {
    invalidateValidationState();
    setIsDirty(true);

    if (!file) {
      setFileReadError(null);
      setFormState((prev) => ({
        ...prev,
        selectedFile: null,
        validationState: 'not_started',
        validationResult: null,
      }));
      return;
    }

    const precheck = validateSelectedImportFile(file);
    if (!precheck.ok) {
      setFileReadError(precheck.error);
      setFormState((prev) => ({
        ...prev,
        selectedFile: null,
        validationState: 'not_started',
        validationResult: null,
      }));
      return;
    }

    setFileReadError(null);
    setFormState((prev) => ({
      ...prev,
      selectedFile: file,
      validationState: 'not_started',
      validationResult: null,
    }));
  }

  function handleFileInputChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0] ?? null;
    event.target.value = '';
    if (file) {
      applySelectedFile(file);
    }
  }

  function handleDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    event.stopPropagation();
    setIsDragging(false);
    const file = event.dataTransfer.files?.[0] ?? null;
    if (file) {
      applySelectedFile(file);
    }
  }

  function handleDropzoneKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      fileInputRef.current?.click();
    }
  }

  function handleDownloadSampleTemplate() {
    const spec = getImportSampleTemplate(formState.contentType);
    const blob = new Blob([spec.csvContent], {
      type: 'text/csv;charset=utf-8;',
    });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = spec.filename;
    anchor.style.display = 'none';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    URL.revokeObjectURL(url);
    notify(
      `Downloaded ${spec.filename} for ${IMPORT_CONTENT_TYPE_LABELS[formState.contentType]}.`,
    );
  }

  function handleHierarchyChange(
    level:
      | 'categoryId'
      | 'subcategoryId'
      | 'learningPathId'
      | 'subjectId'
      | 'sectionId'
      | 'topicId',
    nextValue: string,
  ) {
    invalidateValidationState();
    setIsDirty(true);

    setFormState((prev) => {
      if (level === 'categoryId') {
        return {
          ...prev,
          categoryId: nextValue,
          subcategoryId: '',
          learningPathId: '',
          subjectId: '',
          sectionId: '',
          topicId: '',
          validationState: 'not_started',
          validationResult: null,
        };
      }
      if (level === 'subcategoryId') {
        return {
          ...prev,
          subcategoryId: nextValue,
          learningPathId: '',
          subjectId: '',
          sectionId: '',
          topicId: '',
          validationState: 'not_started',
          validationResult: null,
        };
      }
      if (level === 'learningPathId') {
        return {
          ...prev,
          learningPathId: nextValue,
          subjectId: '',
          sectionId: '',
          topicId: '',
          validationState: 'not_started',
          validationResult: null,
        };
      }
      if (level === 'subjectId') {
        return {
          ...prev,
          subjectId: nextValue,
          sectionId: '',
          topicId: '',
          validationState: 'not_started',
          validationResult: null,
        };
      }
      if (level === 'sectionId') {
        return {
          ...prev,
          sectionId: nextValue,
          topicId: '',
          validationState: 'not_started',
          validationResult: null,
        };
      }
      return {
        ...prev,
        topicId: nextValue,
        validationState: 'not_started',
        validationResult: null,
      };
    });
  }

  async function handleValidateFile() {
    if (!formState.selectedFile) {
      setFileReadError(
        'Please upload a .CSV, .XLSX, or .JSON file before validating.',
      );
      return;
    }

    if (!hierarchyComplete) {
      setFileReadError(null);
      setFormState((prev) => ({
        ...prev,
        validationState: 'failed',
        validationResult: {
          totalRows: 0,
          validRows: 0,
          warningRows: 0,
          errorRows: 0,
          missingColumns: [],
          globalError:
            'Please complete all 6 content hierarchy fields (Category through Topic) before validating.',
          rows: [],
        },
      }));
      return;
    }

    const currentRun = validationRunRef.current + 1;
    validationRunRef.current = currentRun;
    setFileReadError(null);
    setImportSimulatedComplete(false);
    setFormState((prev) => ({
      ...prev,
      validationState: 'validating',
    }));

    try {
      const parsed = await parseImportFile(formState.selectedFile);
      if (validationRunRef.current !== currentRun) return;

      const result = validateParsedImportRecords({
        contentType: formState.contentType,
        hierarchy: {
          categoryId: formState.categoryId,
          subcategoryId: formState.subcategoryId,
          learningPathId: formState.learningPathId,
          subjectId: formState.subjectId,
          sectionId: formState.sectionId,
          topicId: formState.topicId,
        },
        parsed,
      });

      if (validationRunRef.current !== currentRun) return;

      setFormState((prev) => ({
        ...prev,
        validationState: result.globalError ? 'failed' : 'completed',
        validationResult: result,
      }));
    } catch (error) {
      if (validationRunRef.current !== currentRun) return;
      const message =
        error instanceof Error
          ? error.message
          : 'Unable to read this file. Please check its format.';
      setFormState((prev) => ({
        ...prev,
        validationState: 'failed',
        validationResult: {
          totalRows: 0,
          validRows: 0,
          warningRows: 0,
          errorRows: 0,
          missingColumns: [],
          globalError: message,
          rows: [],
        },
      }));
    }
  }

  function handleSaveDraft() {
    const fileFormat = formState.selectedFile
      ? detectImportFileFormat(formState.selectedFile.name)
      : null;

    const snapshot: ImportDraftSnapshot = {
      contentType: formState.contentType,
      categoryId: formState.categoryId,
      subcategoryId: formState.subcategoryId,
      learningPathId: formState.learningPathId,
      subjectId: formState.subjectId,
      sectionId: formState.sectionId,
      topicId: formState.topicId,
      fileMetadata:
        formState.selectedFile && fileFormat
          ? {
              name: formState.selectedFile.name,
              size: formState.selectedFile.size,
              format: fileFormat,
            }
          : null,
      savedAt: new Date().toISOString(),
    };

    try {
      window.sessionStorage.setItem(
        IMPORT_DRAFT_STORAGE_KEY,
        JSON.stringify(snapshot),
      );
      setIsDirty(false);
      setSavedDraftBanner(null);
      setDraftStatusNotice(
        snapshot.fileMetadata
          ? `Temporary UI draft saved in browser session (${IMPORT_CONTENT_TYPE_LABELS[snapshot.contentType]} · ${snapshot.fileMetadata.name}). Note: selected files must be re-attached after a page reload.`
          : `Temporary UI draft saved in browser session (${IMPORT_CONTENT_TYPE_LABELS[snapshot.contentType]}). No backend records were saved.`,
      );
      notify('Import draft saved temporarily in this browser session (UI demo).');
    } catch {
      notify('Unable to save temporary browser draft in this session.');
    }
  }

  function handleRestoreDraft() {
    if (!savedDraftBanner) return;
    invalidateValidationState();
    setFormState({
      ...createInitialImportFormState(),
      contentType: savedDraftBanner.contentType,
      categoryId: savedDraftBanner.categoryId,
      subcategoryId: savedDraftBanner.subcategoryId,
      learningPathId: savedDraftBanner.learningPathId,
      subjectId: savedDraftBanner.subjectId,
      sectionId: savedDraftBanner.sectionId,
      topicId: savedDraftBanner.topicId,
    });
    setFileReadError(null);
    setIsDirty(true);
    setDraftStatusNotice(
      savedDraftBanner.fileMetadata
        ? `Restored content type and hierarchy from temporary draft. Re-attach "${savedDraftBanner.fileMetadata.name}" to validate and import.`
        : 'Restored content type and hierarchy from temporary browser draft.',
    );
    setSavedDraftBanner(null);
  }

  function handleDismissDraftBanner() {
    setSavedDraftBanner(null);
    try {
      window.sessionStorage.removeItem(IMPORT_DRAFT_STORAGE_KEY);
    } catch {
      // Ignore storage removal errors
    }
  }

  function resetFormToInitial() {
    invalidateValidationState();
    setFormState(createInitialImportFormState());
    setFileReadError(null);
    setIsDirty(false);
    setImportModalOpen(false);
    setImportPhase('confirm');
  }

  function handleCancelClick() {
    if (isDirty) {
      setPendingLeaveAction({type: 'reset'});
      return;
    }
    resetFormToInitial();
  }

  function handleOpenStartImport() {
    if (!canStartImport) return;
    setImportPhase('confirm');
    setImportModalOpen(true);
  }

  function handleConfirmStartImport() {
    setImportPhase('importing');
    if (importTimerRef.current !== null) {
      window.clearTimeout(importTimerRef.current);
    }
    importTimerRef.current = window.setTimeout(() => {
      importTimerRef.current = null;
      setImportPhase('completed');
      setImportSimulatedComplete(true);
      setIsDirty(false);
      notify(
        `Simulated import completed for ${importableCount} ${IMPORT_CONTENT_TYPE_LABELS[formState.contentType]}. No database writes performed.`,
      );
    }, 900);
  }

  function handleConfirmDiscard() {
    const action = pendingLeaveAction;
    setPendingLeaveAction(null);
    if (!action) return;
    setIsDirty(false);
    if (action.type === 'navigate') {
      router.push(action.href);
      return;
    }
    resetFormToInitial();
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Page Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="type-h1 text-ink">Import Content</h2>
          <p className="mt-1 type-small text-ink-secondary">
            Upload and validate learning content in bulk before importing.
          </p>
        </div>

        <Link
          href="/admin/import/history"
          onClick={(event) => {
            if (isDirty) {
              event.preventDefault();
              setPendingLeaveAction({
                type: 'navigate',
                href: '/admin/import/history',
              });
            }
          }}
          className="inline-flex min-h-control shrink-0 items-center justify-center gap-label-gap rounded-control border border-border bg-surface px-btn-x type-small font-semibold whitespace-nowrap text-ink transition-colors duration-200 ease-out hover:border-brand/50 hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
        >
          <History className="h-icon-sm w-icon-sm" strokeWidth={2} aria-hidden="true" />
          <span>View Import History</span>
        </Link>
      </div>

      {/* Temporary Draft Restore Banner (when session draft exists on load) */}
      {savedDraftBanner && (
        <div
          role="status"
          className="flex flex-col gap-3 rounded-card-compact border border-info/30 bg-info-bg px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex items-start gap-2.5 type-small text-info-text">
            <Info className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
            <span>
              A temporary browser draft is available (
              <strong>
                {IMPORT_CONTENT_TYPE_LABELS[savedDraftBanner.contentType]}
              </strong>
              {savedDraftBanner.fileMetadata
                ? ` · previously selected ${savedDraftBanner.fileMetadata.name}`
                : ''}
              ).
            </span>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <Button
              type="button"
              variant="secondary"
              size="md"
              onClick={handleRestoreDraft}
            >
              Restore Draft
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="md"
              onClick={handleDismissDraftBanner}
            >
              Dismiss
            </Button>
          </div>
        </div>
      )}

      {/* Two-Column Content Grid */}
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        {/* Left Column: 4-Step Import Workflow + Actions */}
        <div className="flex flex-col gap-6 lg:col-span-8">
          {/* 1. Select Content Type */}
          <DashboardCard>
            <div className="flex items-start gap-2.5">
              <span
                aria-hidden="true"
                className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-pill border border-brand/30 bg-brand-soft font-mono type-caption font-bold text-brand"
              >
                1
              </span>
              <div className="min-w-0">
                <label
                  htmlFor={contentTypeFieldId}
                  className="inline-flex items-center gap-1 type-h4 text-ink"
                >
                  <span>Select Content Type</span>
                  <span className="text-error" aria-hidden="true">
                    *
                  </span>
                </label>
                <p className="mt-0.5 type-caption text-ink-secondary">
                  Choose the type of content you want to import.
                </p>
              </div>
            </div>

            <div className="mt-4 max-w-md">
              <div className="relative flex items-center">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3 z-10 inline-flex shrink-0 text-brand"
                >
                  <Layers className="h-4 w-4" strokeWidth={1.75} />
                </span>
                <SelectDropdown<ImportContentType>
                  id={contentTypeFieldId}
                  value={formState.contentType}
                  options={IMPORT_CONTENT_TYPE_OPTIONS}
                  onChange={handleContentTypeChange}
                  ariaLabel="Select Content Type"
                  align="left"
                  className="w-full"
                  triggerClassName="bg-surface pl-9"
                />
              </div>
            </div>
          </DashboardCard>

          {/* 2. Upload File */}
          <DashboardCard>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-pill border border-brand/30 bg-brand-soft font-mono type-caption font-bold text-brand"
                >
                  2
                </span>
                <div className="min-w-0">
                  <h3 className="inline-flex items-center gap-1 type-h4 text-ink">
                    <span>Upload File</span>
                    <span className="text-error" aria-hidden="true">
                      *
                    </span>
                  </h3>
                  <p className="mt-0.5 type-caption text-ink-secondary">
                    Upload a CSV, Excel or JSON file with your content.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleDownloadSampleTemplate}
                className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-control px-2 py-1 type-small font-semibold text-brand underline-offset-4 hover:bg-brand-soft/60 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
              >
                <Download className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                <span>Download Sample Template</span>
              </button>
            </div>

            {/* Drag and Drop Upload Zone */}
            <input
              ref={fileInputRef}
              type="file"
              accept=".csv,.xlsx,.json,text/csv,application/json,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
              onChange={handleFileInputChange}
              aria-label="Upload content file"
              className="sr-only"
            />

            <div
              role="button"
              tabIndex={0}
              aria-label="Upload content file. Drag and drop a CSV, XLSX, or JSON file or press Enter to browse."
              onClick={() => fileInputRef.current?.click()}
              onKeyDown={handleDropzoneKeyDown}
              onDragOver={(event) => {
                event.preventDefault();
                event.stopPropagation();
                if (!isDragging) setIsDragging(true);
              }}
              onDragLeave={(event) => {
                event.preventDefault();
                event.stopPropagation();
                setIsDragging(false);
              }}
              onDrop={handleDrop}
              className={[
                'mt-4 flex flex-col items-center justify-center rounded-card-compact border-2 border-dashed px-6 py-7 text-center transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer',
                isDragging
                  ? 'border-brand bg-brand-soft/65'
                  : 'border-brand/40 bg-brand-soft/20 hover:border-brand hover:bg-brand-soft/35',
              ].join(' ')}
            >
              <UploadCloud
                className="h-10 w-10 text-brand"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <p className="mt-2.5 type-body font-semibold text-ink">
                Drag &amp; drop your file here or{' '}
                <span className="text-brand underline underline-offset-4">
                  Browse Files
                </span>
              </p>
              <p className="mt-1 type-caption text-ink-secondary">
                Supports: .CSV, .XLSX, .JSON &nbsp;|&nbsp; Max file size: 10 MB
              </p>
            </div>

            {fileReadError && (
              <div
                role="alert"
                className="mt-3 flex items-start gap-2.5 rounded-control border border-error/30 bg-error-bg px-3.5 py-2.5 type-small text-error-text"
              >
                <AlertCircle
                  className="mt-0.5 h-4 w-4 shrink-0"
                  strokeWidth={2}
                  aria-hidden="true"
                />
                <span>{fileReadError}</span>
              </div>
            )}

            {formState.selectedFile && (
              <div className="mt-3 flex items-center justify-between gap-3 rounded-control border border-border bg-canvas/85 px-3.5 py-2.5">
                <div className="flex min-w-0 items-center gap-3">
                  <FileFormatBadgeIcon format={selectedFileFormat} />
                  <div className="min-w-0">
                    <p className="truncate type-small font-semibold text-ink">
                      {formState.selectedFile.name}
                    </p>
                    <p className="type-caption text-ink-secondary tabular-nums">
                      {formatImportFileSize(formState.selectedFile.size)}
                      {selectedFileFormat
                        ? ` · ${selectedFileFormat.toUpperCase()}`
                        : ''}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => applySelectedFile(null)}
                  aria-label={`Remove ${formState.selectedFile.name}`}
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-control text-ink-secondary transition-colors hover:bg-subtle hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
                >
                  <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                </button>
              </div>
            )}
          </DashboardCard>

          {/* 3. Map Content Hierarchy */}
          <DashboardCard>
            <div className="flex items-start gap-2.5">
              <span
                aria-hidden="true"
                className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-pill border border-brand/30 bg-brand-soft font-mono type-caption font-bold text-brand"
              >
                3
              </span>
              <div className="min-w-0">
                <h3 className="inline-flex items-center gap-1 type-h4 text-ink">
                  <span>Map Content Hierarchy</span>
                  <span className="text-error" aria-hidden="true">
                    *
                  </span>
                </h3>
                <p className="mt-0.5 type-caption text-ink-secondary">
                  Select the hierarchy where the imported content will be added.
                </p>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {/* Category */}
              <div className="flex flex-col">
                <label
                  htmlFor={categoryFieldId}
                  className="mb-label-gap inline-flex items-center gap-1 type-small font-semibold text-ink"
                >
                  <span>Category</span>
                  <span className="text-error" aria-hidden="true">
                    *
                  </span>
                </label>
                <div className="relative flex items-center">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3 z-10 inline-flex shrink-0 text-ink-secondary"
                  >
                    <GraduationCap className="h-4 w-4" strokeWidth={1.75} />
                  </span>
                  <SelectDropdown
                    id={categoryFieldId}
                    value={formState.categoryId}
                    options={ADMIN_LESSON_FORM_CATEGORY_OPTIONS}
                    onChange={(value) =>
                      handleHierarchyChange('categoryId', value)
                    }
                    placeholder="Select Category"
                    ariaLabel="Category"
                    align="left"
                    className="w-full"
                    triggerClassName={[
                      'bg-surface pl-9',
                      !formState.categoryId ? 'font-normal text-ink-muted' : '',
                    ]
                      .filter(Boolean)
                      .join(' ')}
                  />
                </div>
              </div>

              {/* Subcategory */}
              <div className="flex flex-col">
                <label
                  htmlFor={subcategoryFieldId}
                  className="mb-label-gap inline-flex items-center gap-1 type-small font-semibold text-ink"
                >
                  <span>Subcategory</span>
                  <span className="text-error" aria-hidden="true">
                    *
                  </span>
                </label>
                <div className="relative flex items-center">
                  <span
                    aria-hidden="true"
                    className={[
                      'pointer-events-none absolute left-3 z-10 inline-flex shrink-0',
                      !formState.categoryId
                        ? 'text-ink-muted'
                        : 'text-ink-secondary',
                    ].join(' ')}
                  >
                    <Layers className="h-4 w-4" strokeWidth={1.75} />
                  </span>
                  <SelectDropdown
                    id={subcategoryFieldId}
                    value={formState.subcategoryId}
                    options={hierarchyOptions.subcategories}
                    onChange={(value) =>
                      handleHierarchyChange('subcategoryId', value)
                    }
                    disabled={
                      !formState.categoryId ||
                      hierarchyOptions.subcategories.length === 0
                    }
                    placeholder={
                      formState.categoryId &&
                      hierarchyOptions.subcategories.length === 0
                        ? 'No subcategories'
                        : 'Select Subcategory'
                    }
                    ariaLabel="Subcategory"
                    align="left"
                    className="w-full"
                    triggerClassName={[
                      'bg-surface pl-9',
                      !formState.subcategoryId
                        ? 'font-normal text-ink-muted'
                        : '',
                    ]
                      .filter(Boolean)
                      .join(' ')}
                  />
                </div>
              </div>

              {/* Learning Path */}
              <div className="flex flex-col">
                <label
                  htmlFor={learningPathFieldId}
                  className="mb-label-gap inline-flex items-center gap-1 type-small font-semibold text-ink"
                >
                  <span>Learning Path</span>
                  <span className="text-error" aria-hidden="true">
                    *
                  </span>
                </label>
                <div className="relative flex items-center">
                  <span
                    aria-hidden="true"
                    className={[
                      'pointer-events-none absolute left-3 z-10 inline-flex shrink-0',
                      !formState.subcategoryId
                        ? 'text-ink-muted'
                        : 'text-ink-secondary',
                    ].join(' ')}
                  >
                    <Monitor className="h-4 w-4" strokeWidth={1.75} />
                  </span>
                  <SelectDropdown
                    id={learningPathFieldId}
                    value={formState.learningPathId}
                    options={hierarchyOptions.learningPaths}
                    onChange={(value) =>
                      handleHierarchyChange('learningPathId', value)
                    }
                    disabled={
                      !formState.subcategoryId ||
                      hierarchyOptions.learningPaths.length === 0
                    }
                    placeholder={
                      formState.subcategoryId &&
                      hierarchyOptions.learningPaths.length === 0
                        ? 'No learning paths'
                        : 'Select Learning Path'
                    }
                    ariaLabel="Learning Path"
                    align="left"
                    className="w-full"
                    triggerClassName={[
                      'bg-surface pl-9',
                      !formState.learningPathId
                        ? 'font-normal text-ink-muted'
                        : '',
                    ]
                      .filter(Boolean)
                      .join(' ')}
                  />
                </div>
              </div>

              {/* Subject */}
              <div className="flex flex-col">
                <label
                  htmlFor={subjectFieldId}
                  className="mb-label-gap inline-flex items-center gap-1 type-small font-semibold text-ink"
                >
                  <span>Subject</span>
                  <span className="text-error" aria-hidden="true">
                    *
                  </span>
                </label>
                <div className="relative flex items-center">
                  <span
                    aria-hidden="true"
                    className={[
                      'pointer-events-none absolute left-3 z-10 inline-flex shrink-0',
                      !formState.learningPathId
                        ? 'text-ink-muted'
                        : 'text-ink-secondary',
                    ].join(' ')}
                  >
                    <Database className="h-4 w-4" strokeWidth={1.75} />
                  </span>
                  <SelectDropdown
                    id={subjectFieldId}
                    value={formState.subjectId}
                    options={hierarchyOptions.subjects}
                    onChange={(value) =>
                      handleHierarchyChange('subjectId', value)
                    }
                    disabled={
                      !formState.learningPathId ||
                      hierarchyOptions.subjects.length === 0
                    }
                    placeholder={
                      formState.learningPathId &&
                      hierarchyOptions.subjects.length === 0
                        ? 'No mapped subjects'
                        : 'Select Subject'
                    }
                    ariaLabel="Subject"
                    align="left"
                    className="w-full"
                    triggerClassName={[
                      'bg-surface pl-9',
                      !formState.subjectId ? 'font-normal text-ink-muted' : '',
                    ]
                      .filter(Boolean)
                      .join(' ')}
                  />
                </div>
              </div>

              {/* Section */}
              <div className="flex flex-col">
                <label
                  htmlFor={sectionFieldId}
                  className="mb-label-gap inline-flex items-center gap-1 type-small font-semibold text-ink"
                >
                  <span>Section</span>
                  <span className="text-error" aria-hidden="true">
                    *
                  </span>
                </label>
                <div className="relative flex items-center">
                  <span
                    aria-hidden="true"
                    className={[
                      'pointer-events-none absolute left-3 z-10 inline-flex shrink-0',
                      !formState.subjectId
                        ? 'text-ink-muted'
                        : 'text-ink-secondary',
                    ].join(' ')}
                  >
                    <Layers className="h-4 w-4" strokeWidth={1.75} />
                  </span>
                  <SelectDropdown
                    id={sectionFieldId}
                    value={formState.sectionId}
                    options={hierarchyOptions.sections}
                    onChange={(value) =>
                      handleHierarchyChange('sectionId', value)
                    }
                    disabled={
                      !formState.subjectId ||
                      hierarchyOptions.sections.length === 0
                    }
                    placeholder={
                      formState.subjectId &&
                      hierarchyOptions.sections.length === 0
                        ? 'No sections available'
                        : 'Select Section'
                    }
                    ariaLabel="Section"
                    align="left"
                    className="w-full"
                    triggerClassName={[
                      'bg-surface pl-9',
                      !formState.sectionId ? 'font-normal text-ink-muted' : '',
                    ]
                      .filter(Boolean)
                      .join(' ')}
                  />
                </div>
              </div>

              {/* Topic */}
              <div className="flex flex-col">
                <label
                  htmlFor={topicFieldId}
                  className="mb-label-gap inline-flex items-center gap-1 type-small font-semibold text-ink"
                >
                  <span>Topic</span>
                  <span className="text-error" aria-hidden="true">
                    *
                  </span>
                </label>
                <div className="relative flex items-center">
                  <span
                    aria-hidden="true"
                    className={[
                      'pointer-events-none absolute left-3 z-10 inline-flex shrink-0',
                      !formState.sectionId
                        ? 'text-ink-muted'
                        : 'text-ink-secondary',
                    ].join(' ')}
                  >
                    <BookOpen className="h-4 w-4" strokeWidth={1.75} />
                  </span>
                  <SelectDropdown
                    id={topicFieldId}
                    value={formState.topicId}
                    options={hierarchyOptions.topics}
                    onChange={(value) =>
                      handleHierarchyChange('topicId', value)
                    }
                    disabled={
                      !formState.sectionId ||
                      hierarchyOptions.topics.length === 0
                    }
                    placeholder={
                      formState.sectionId && hierarchyOptions.topics.length === 0
                        ? 'No topics available'
                        : 'Select Topic'
                    }
                    ariaLabel="Topic"
                    align="left"
                    className="w-full"
                    triggerClassName={[
                      'bg-surface pl-9',
                      !formState.topicId ? 'font-normal text-ink-muted' : '',
                    ]
                      .filter(Boolean)
                      .join(' ')}
                  />
                </div>
              </div>
            </div>

            {hierarchyComplete && (
              <div className="mt-4 flex items-center gap-2 rounded-control border border-border bg-canvas/75 px-3.5 py-2 type-caption text-ink-secondary">
                <FolderTree
                  className="h-4 w-4 shrink-0 text-brand"
                  strokeWidth={2}
                  aria-hidden="true"
                />
                <span>
                  Target destination:{' '}
                  <strong className="font-semibold text-ink">
                    {hierarchyBreadcrumb}
                  </strong>
                </span>
              </div>
            )}
          </DashboardCard>

          {/* 4. Validate & Preview */}
          <AdminImportPreviewSection
            contentType={formState.contentType}
            selectedFile={formState.selectedFile}
            hierarchyComplete={hierarchyComplete}
            validationState={formState.validationState}
            validationResult={formState.validationResult}
            fileReadError={fileReadError}
            onValidateFile={handleValidateFile}
          />

          {/* Temporary UI Draft Notice */}
          {draftStatusNotice && (
            <div
              role="status"
              className="flex items-start gap-2.5 rounded-control border border-info/30 bg-info-bg px-4 py-3 type-small text-info-text"
            >
              <Info className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
              <span>{draftStatusNotice}</span>
            </div>
          )}

          {/* Simulated Import Completion Notice */}
          {importSimulatedComplete && (
            <div
              role="status"
              className="flex items-start gap-2.5 rounded-control border border-success/30 bg-success-bg px-4 py-3 type-small text-success-text"
            >
              <CheckCircle2
                className="mt-0.5 h-4 w-4 shrink-0"
                strokeWidth={2}
                aria-hidden="true"
              />
              <span>
                Import simulation completed successfully for{' '}
                <strong>
                  {importableCount.toLocaleString('en-US')}{' '}
                  {IMPORT_CONTENT_TYPE_LABELS[formState.contentType]}
                </strong>{' '}
                under <strong>{hierarchyBreadcrumb}</strong>. No records were
                persisted to a database (UI-first preview mode).
              </span>
            </div>
          )}

          {/* Bottom Actions */}
          <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
            <Button
              type="button"
              variant="secondary"
              size="md"
              onClick={handleCancelClick}
              className="w-full sm:w-auto"
            >
              Cancel
            </Button>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button
                type="button"
                variant="secondary"
                size="md"
                onClick={handleSaveDraft}
                leftIcon={
                  <Save
                    className="h-icon-sm w-icon-sm"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                }
                className="w-full sm:w-auto"
              >
                Save Draft
              </Button>

              <Button
                type="button"
                variant="primary"
                size="md"
                disabled={!canStartImport}
                onClick={handleOpenStartImport}
                leftIcon={
                  <Upload
                    className="h-icon-sm w-icon-sm"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                }
                className="w-full sm:w-auto"
              >
                Start Import
              </Button>
            </div>
          </div>
        </div>

        {/* Right Column: Checklist, Formats, Summary & How Import Works */}
        <aside
          aria-label="Import checklist, supported formats, summary and workflow guide"
          className="lg:col-span-4"
        >
          <AdminImportReferencePanels
            hasValidSelectedFile={hasValidSelectedFile}
            hierarchyComplete={hierarchyComplete}
            validationState={formState.validationState}
            validationResult={formState.validationResult}
            importSimulatedComplete={importSimulatedComplete}
          />
        </aside>
      </div>

      {/* Confirmation & Unsaved Changes Modals */}
      <AdminImportConfirmModal
        open={importModalOpen}
        contentType={formState.contentType}
        fileName={formState.selectedFile?.name ?? ''}
        hierarchyBreadcrumb={hierarchyBreadcrumb}
        importableCount={importableCount}
        validCount={formState.validationResult?.validRows ?? 0}
        warningCount={formState.validationResult?.warningRows ?? 0}
        phase={importPhase}
        onCancel={() => {
          if (importPhase === 'importing') return;
          setImportModalOpen(false);
        }}
        onConfirm={handleConfirmStartImport}
      />

      <AdminImportUnsavedChangesModal
        open={pendingLeaveAction !== null}
        onContinueEditing={() => setPendingLeaveAction(null)}
        onDiscard={handleConfirmDiscard}
      />
    </div>
  );
}
