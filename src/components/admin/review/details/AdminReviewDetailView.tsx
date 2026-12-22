'use client';

import {useRouter} from 'next/navigation';
import {useEffect, useMemo, useState, type KeyboardEvent} from 'react';
import {
  ArrowLeft,
  Check,
  ChevronRight,
  FileSearch,
  Home,
  MessageSquare,
  X,
} from 'lucide-react';
import {useAdminWorkspace} from '@/components/admin/AdminWorkspaceContext';
import {AdminReviewStartReviewModal} from '@/components/admin/review/AdminReviewModals';
import {Button} from '@/components/ui/Button';
import {DashboardCard} from '@/components/ui/DashboardCard';
import {EmptyStateCard} from '@/components/ui/EmptyStateCard';
import {
  REVIEW_CHECKLIST_ITEMS,
  canApproveReviewStatus,
  canRejectReviewStatus,
  canRequestChangesStatus,
  canStartReviewStatus,
  countCompletedChecklistItems,
  createInitialChecklistForStatus,
  isReviewChecklistComplete,
  resolveReviewContentPreview,
} from '@/data/adminReviewDetails';
import type {ReviewChecklist, ReviewDetailTab} from '@/types/adminReview';
import {AdminReviewContentPreview} from './AdminReviewContentPreview';
import {AdminReviewContentSummaryCard} from './AdminReviewContentSummaryCard';
import {
  AdminReviewApproveDialog,
  AdminReviewRejectDialog,
  AdminReviewRequestChangesDialog,
  AdminReviewUnsavedChangesDialog,
} from './AdminReviewDecisionDialogs';
import {AdminReviewHistoryTab} from './AdminReviewHistoryTab';
import {AdminReviewNotesTab} from './AdminReviewNotesTab';
import {AdminReviewRightPanels} from './AdminReviewRightPanels';
import {AdminReviewSubmissionInfoTab} from './AdminReviewSubmissionInfoTab';

interface AdminReviewDetailViewProps {
  contentId: string;
}

export function AdminReviewDetailView({contentId}: AdminReviewDetailViewProps) {
  const router = useRouter();
  const {
    notify,
    getReviewRecordByContentId,
    getReviewNotesForRecord,
    getReviewHistoryForRecord,
    startReview,
    addReviewNote,
    requestChangesOnReview,
    approveReview,
    rejectReview,
  } = useAdminWorkspace();

  const record = getReviewRecordByContentId(contentId);

  const [activeTab, setActiveTab] = useState<ReviewDetailTab>('content');
  const [checklist, setChecklist] = useState<ReviewChecklist>(() =>
    createInitialChecklistForStatus(record?.reviewStatus ?? 'pending'),
  );
  const [savedChecklistSnapshot, setSavedChecklistSnapshot] = useState<string>(
    () =>
      JSON.stringify(
        createInitialChecklistForStatus(record?.reviewStatus ?? 'pending'),
      ),
  );
  const [noteInput, setNoteInput] = useState('');
  const [noteValidationError, setNoteValidationError] = useState<string | null>(
    null,
  );
  const [isStartReviewOpen, setIsStartReviewOpen] = useState(false);
  const [isRequestChangesOpen, setIsRequestChangesOpen] = useState(false);
  const [isRejectOpen, setIsRejectOpen] = useState(false);
  const [isApproveOpen, setIsApproveOpen] = useState(false);
  const [isUnsavedDialogOpen, setIsUnsavedDialogOpen] = useState(false);

  // Reset per-record UI state cleanly whenever Content ID route changes
  useEffect(() => {
    const initial = createInitialChecklistForStatus(
      record?.reviewStatus ?? 'pending',
    );
    setActiveTab('content');
    setChecklist(initial);
    setSavedChecklistSnapshot(JSON.stringify(initial));
    setNoteInput('');
    setNoteValidationError(null);
    setIsStartReviewOpen(false);
    setIsRequestChangesOpen(false);
    setIsRejectOpen(false);
    setIsApproveOpen(false);
    setIsUnsavedDialogOpen(false);
    // Reset only when navigating to a different Content ID
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [contentId]);

  const hasPendingConfirmation =
    isStartReviewOpen || isRequestChangesOpen || isRejectOpen || isApproveOpen;

  const isDirty = useMemo(() => {
    if (!record) return false;
    const isTerminal =
      record.reviewStatus === 'approved' || record.reviewStatus === 'rejected';
    if (isTerminal) return noteInput.trim().length > 0;
    return (
      JSON.stringify(checklist) !== savedChecklistSnapshot ||
      noteInput.trim().length > 0 ||
      hasPendingConfirmation
    );
  }, [
    record,
    checklist,
    savedChecklistSnapshot,
    noteInput,
    hasPendingConfirmation,
  ]);

  useEffect(() => {
    if (!isDirty) return;
    function handleBeforeUnload(event: BeforeUnloadEvent) {
      event.preventDefault();
      event.returnValue = '';
    }
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [isDirty]);

  function handleNavigateBackToQueue() {
    if (isDirty) {
      setIsUnsavedDialogOpen(true);
      return;
    }
    router.push('/admin/review');
  }

  if (!record) {
    return (
      <div className="flex flex-col gap-6">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 type-small"
        >
          <Home
            className="h-3.5 w-3.5 shrink-0 text-ink-muted"
            strokeWidth={1.85}
            aria-hidden="true"
          />
          <button
            type="button"
            onClick={() => router.push('/admin/review')}
            className="rounded-sm font-medium text-ink-secondary transition-colors duration-150 ease-out hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
          >
            Review &amp; Publish
          </button>
          <ChevronRight
            className="h-4 w-4 shrink-0 text-ink-muted"
            strokeWidth={1.75}
            aria-hidden="true"
          />
          <button
            type="button"
            onClick={() => router.push('/admin/review')}
            className="rounded-sm font-medium text-ink-secondary transition-colors duration-150 ease-out hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
          >
            Review Queue
          </button>
          <ChevronRight
            className="h-4 w-4 shrink-0 text-ink-muted"
            strokeWidth={1.75}
            aria-hidden="true"
          />
          <span className="font-semibold text-ink" aria-current="page">
            Review Details
          </span>
        </nav>

        <EmptyStateCard
          variant="card"
          icon={<FileSearch className="h-icon-md w-icon-md" strokeWidth={1.75} />}
          title="Review Not Found"
          description="The requested review record could not be found."
          actionLabel="Back to Review Queue"
          actionHref="/admin/review"
        />
      </div>
    );
  }

  const contentPreview = resolveReviewContentPreview(record);
  const notes = getReviewNotesForRecord(record);
  const historyEvents = getReviewHistoryForRecord(record);

  const completedChecklistCount = countCompletedChecklistItems(checklist);
  const checklistComplete = isReviewChecklistComplete(checklist);

  const canStart = canStartReviewStatus(record.reviewStatus);
  const canRequestChanges = canRequestChangesStatus(record.reviewStatus);
  const canReject = canRejectReviewStatus(record.reviewStatus);
  const canApprove =
    canApproveReviewStatus(record.reviewStatus) && checklistComplete;

  const tabs: Array<{id: ReviewDetailTab; label: string}> = [
    {id: 'content', label: 'Content'},
    {id: 'submission_info', label: 'Submission Info'},
    {id: 'review_notes', label: `Review Notes (${notes.length})`},
    {id: 'history', label: 'History'},
  ];

  function handleTabKeyDown(
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    const nextIndex =
      event.key === 'ArrowRight'
        ? (index + 1) % tabs.length
        : (index - 1 + tabs.length) % tabs.length;
    setActiveTab(tabs[nextIndex].id);
  }

  function handleToggleChecklistItem(key: keyof ReviewChecklist) {
    setChecklist((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  }

  function handleSaveNote() {
    if (!record) return;
    const trimmed = noteInput.trim();
    if (!trimmed) {
      setNoteValidationError('Please enter a review note before saving.');
      return;
    }

    const created = addReviewNote(record.contentId, trimmed);
    if (created) {
      setNoteInput('');
      setNoteValidationError(null);
      setSavedChecklistSnapshot(JSON.stringify(checklist));
      notify(
        `UI Demo Only: Added review note for ${record.contentId} in client-side state.`,
      );
    }
  }

  function handleConfirmStartReview() {
    if (!record) return;
    const moved = startReview(record.contentId);
    setIsStartReviewOpen(false);
    if (moved) {
      notify(
        `UI Demo Only: ${record.contentId} moved from Pending to In Review.`,
      );
    }
  }

  function handleConfirmRequestChanges(feedback: string) {
    if (!record) return;
    const applied = requestChangesOnReview(record.contentId, feedback);
    setIsRequestChangesOpen(false);
    if (applied) {
      setNoteInput('');
      setNoteValidationError(null);
      setSavedChecklistSnapshot(JSON.stringify(checklist));
      notify(
        `UI Demo Only: Changes requested feedback logged for ${record.contentId}.`,
      );
    }
  }

  function handleConfirmReject(reason: string) {
    if (!record) return;
    const rejected = rejectReview(record.contentId, reason);
    setIsRejectOpen(false);
    if (rejected) {
      setNoteInput('');
      setNoteValidationError(null);
      setSavedChecklistSnapshot(JSON.stringify(checklist));
      notify(
        `UI Demo Only: ${record.contentId} marked Rejected in client-side state.`,
      );
    }
  }

  function handleConfirmApprove() {
    if (!record) return;
    const approved = approveReview(record.contentId);
    setIsApproveOpen(false);
    if (approved) {
      setSavedChecklistSnapshot(JSON.stringify(checklist));
      notify(
        `UI Demo Only: ${record.contentId} marked Approved. Publication remains separate.`,
      );
    }
  }

  const approveDisabledReason =
    record.reviewStatus === 'pending'
      ? 'Start Review first before approving this item.'
      : record.reviewStatus !== 'in_review'
        ? `Cannot approve a record that is already ${record.reviewStatus.replace('_', ' ')}.`
        : !checklistComplete
          ? `Complete all ${REVIEW_CHECKLIST_ITEMS.length} checklist items before approving.`
          : 'Approve submission in UI mock state';

  const rejectDisabledReason =
    record.reviewStatus === 'pending'
      ? 'Start Review first before rejecting this item.'
      : record.reviewStatus !== 'in_review'
        ? `Cannot reject a record that is already ${record.reviewStatus.replace('_', ' ')}.`
        : 'Reject submission in UI mock state';

  return (
    <div className="flex flex-col gap-6">
      {/* Breadcrumb & Header Row */}
      <div className="flex flex-col gap-4">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 type-small"
        >
          <Home
            className="h-3.5 w-3.5 shrink-0 text-ink-muted"
            strokeWidth={1.85}
            aria-hidden="true"
          />
          <button
            type="button"
            onClick={handleNavigateBackToQueue}
            className="rounded-sm font-medium text-ink-secondary transition-colors duration-150 ease-out hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
          >
            Review &amp; Publish
          </button>
          <ChevronRight
            className="h-4 w-4 shrink-0 text-ink-muted"
            strokeWidth={1.75}
            aria-hidden="true"
          />
          <button
            type="button"
            onClick={handleNavigateBackToQueue}
            className="rounded-sm font-medium text-ink-secondary transition-colors duration-150 ease-out hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
          >
            Review Queue
          </button>
          <ChevronRight
            className="h-4 w-4 shrink-0 text-ink-muted"
            strokeWidth={1.75}
            aria-hidden="true"
          />
          <span className="font-semibold text-ink" aria-current="page">
            Review Details
          </span>
        </nav>

        <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div>
            <h2 className="type-h1 text-ink">Review Details</h2>
            <p className="mt-1 type-small text-ink-secondary">
              Review the submitted content, check quality and take an action.
            </p>
          </div>

          {/* 4 Header Action Buttons */}
          <div className="flex flex-wrap items-center gap-2.5">
            <Button
              type="button"
              variant="secondary"
              size="md"
              onClick={handleNavigateBackToQueue}
              leftIcon={
                <ArrowLeft className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              }
            >
              Back to Review Queue
            </Button>

            <button
              type="button"
              disabled={!canRequestChanges}
              onClick={() => setIsRequestChangesOpen(true)}
              title={
                canRequestChanges
                  ? 'Request changes with reviewer feedback'
                  : 'Feedback unavailable on completed review records'
              }
              className="inline-flex min-h-control items-center justify-center gap-2 rounded-control border border-brand/50 bg-surface px-btn-x type-small font-semibold text-brand transition-colors duration-200 ease-out hover:border-brand hover:bg-brand-soft disabled:cursor-not-allowed disabled:opacity-55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
            >
              <MessageSquare
                className="h-4 w-4 shrink-0"
                strokeWidth={2}
                aria-hidden="true"
              />
              <span>Request Changes</span>
            </button>

            <button
              type="button"
              disabled={!canReject}
              onClick={() => setIsRejectOpen(true)}
              title={rejectDisabledReason}
              className="inline-flex min-h-control items-center justify-center gap-2 rounded-control border border-error/30 bg-error-bg px-btn-x type-small font-semibold text-error-text transition-colors duration-200 ease-out hover:bg-error/15 disabled:cursor-not-allowed disabled:opacity-55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
            >
              <X className="h-4 w-4 shrink-0" strokeWidth={2.2} aria-hidden="true" />
              <span>Reject</span>
            </button>

            <button
              type="button"
              disabled={!canApprove}
              onClick={() => setIsApproveOpen(true)}
              title={approveDisabledReason}
              className="inline-flex min-h-control items-center justify-center gap-2 rounded-control bg-emerald-600 px-btn-x type-small font-semibold text-white shadow-header transition-colors duration-200 ease-out hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
            >
              <Check className="h-4 w-4 shrink-0" strokeWidth={2.2} aria-hidden="true" />
              <span>Approve</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Two-Column Desktop Layout */}
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        {/* Left Column (~65–70%) */}
        <div className="flex flex-col gap-5 lg:col-span-8 xl:col-span-9">
          <AdminReviewContentSummaryCard
            record={record}
            onRequestStartReview={() => setIsStartReviewOpen(true)}
          />

          {/* 4-Tab Bar */}
          <div className="overflow-x-auto">
            <div
              role="tablist"
              aria-label="Review detail sections"
              className="inline-flex min-w-full rounded-card-compact border border-border bg-surface p-1 shadow-header sm:min-w-0"
            >
              {tabs.map((tab, idx) => {
                const isSelected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    id={`review-tab-${tab.id}`}
                    aria-selected={isSelected}
                    aria-controls={`review-tabpanel-${tab.id}`}
                    onClick={() => setActiveTab(tab.id)}
                    onKeyDown={(event) => handleTabKeyDown(event, idx)}
                    className={[
                      'min-h-9 shrink-0 rounded-control px-4 py-1.5 type-small font-semibold whitespace-nowrap transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer',
                      isSelected
                        ? 'bg-brand text-brand-foreground shadow-header'
                        : 'text-ink-secondary hover:bg-subtle hover:text-ink',
                    ].join(' ')}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Tab Panel */}
          <div
            role="tabpanel"
            id={`review-tabpanel-${activeTab}`}
            aria-labelledby={`review-tab-${activeTab}`}
          >
            <DashboardCard>
              {activeTab === 'content' && (
                <AdminReviewContentPreview preview={contentPreview} />
              )}
              {activeTab === 'submission_info' && (
                <AdminReviewSubmissionInfoTab record={record} />
              )}
              {activeTab === 'review_notes' && (
                <AdminReviewNotesTab notes={notes} />
              )}
              {activeTab === 'history' && (
                <AdminReviewHistoryTab events={historyEvents} />
              )}
            </DashboardCard>
          </div>
        </div>

        {/* Right Column (~30–35%) */}
        <aside
          aria-label="Review summary, checklist, and notes editor"
          className="lg:col-span-4 xl:col-span-3"
        >
          <AdminReviewRightPanels
            record={record}
            checklist={checklist}
            onToggleChecklistItem={handleToggleChecklistItem}
            noteInput={noteInput}
            onNoteInputChange={(val) => {
              setNoteInput(val);
              if (noteValidationError) setNoteValidationError(null);
            }}
            noteValidationError={noteValidationError}
            onSaveNote={handleSaveNote}
          />
        </aside>
      </div>

      {/* Confirmation Dialogs */}
      <AdminReviewStartReviewModal
        record={canStart && isStartReviewOpen ? record : null}
        onConfirm={handleConfirmStartReview}
        onClose={() => setIsStartReviewOpen(false)}
      />

      <AdminReviewRequestChangesDialog
        record={isRequestChangesOpen ? record : null}
        initialFeedback={noteInput}
        onConfirm={handleConfirmRequestChanges}
        onClose={() => setIsRequestChangesOpen(false)}
      />

      <AdminReviewRejectDialog
        record={isRejectOpen ? record : null}
        initialReason={noteInput}
        onConfirm={handleConfirmReject}
        onClose={() => setIsRejectOpen(false)}
      />

      <AdminReviewApproveDialog
        record={isApproveOpen ? record : null}
        completedChecklistCount={completedChecklistCount}
        totalChecklistCount={REVIEW_CHECKLIST_ITEMS.length}
        onConfirm={handleConfirmApprove}
        onClose={() => setIsApproveOpen(false)}
      />

      <AdminReviewUnsavedChangesDialog
        isOpen={isUnsavedDialogOpen}
        onContinueReviewing={() => setIsUnsavedDialogOpen(false)}
        onDiscardChanges={() => {
          setIsUnsavedDialogOpen(false);
          router.push('/admin/review');
        }}
      />
    </div>
  );
}
