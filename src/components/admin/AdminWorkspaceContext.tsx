'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import {
  ADMIN_REVIEW_QUEUE_MOCK_DATA,
  REVIEW_PRIORITY_LABELS,
} from '@/data/adminReview';
import {
  buildInitialReviewHistory,
  buildInitialReviewNotes,
} from '@/data/adminReviewDetails';
import type {
  ReviewHistoryEvent,
  ReviewNote,
  ReviewPriority,
  ReviewQueueFilterState,
  ReviewQueueRecord,
} from '@/types/adminReview';

export const DEFAULT_REVIEW_QUEUE_FILTERS: ReviewQueueFilterState = {
  searchQuery: '',
  contentType: 'all',
  reviewStatus: 'all',
  priority: 'all',
  dateRange: 'all',
  customStartDate: '',
  customEndDate: '',
  sortField: 'submittedAt',
  sortDirection: 'desc',
  pageSize: 10,
};

interface AdminWorkspaceContextValue {
  notice: string | null;
  notify: (message: string) => void;
  clearNotice: () => void;
  reviewRecords: ReviewQueueRecord[];
  reviewQueueFilters: ReviewQueueFilterState;
  setReviewQueueFilters: (
    updater:
      | ReviewQueueFilterState
      | ((prev: ReviewQueueFilterState) => ReviewQueueFilterState),
  ) => void;
  resetReviewQueueFilters: () => void;
  getReviewRecordByContentId: (
    contentId: string,
  ) => ReviewQueueRecord | undefined;
  getReviewNotesForRecord: (record: ReviewQueueRecord) => ReviewNote[];
  getReviewHistoryForRecord: (
    record: ReviewQueueRecord,
  ) => ReviewHistoryEvent[];
  startReview: (contentId: string) => boolean;
  addReviewNote: (contentId: string, text: string) => ReviewNote | null;
  requestChangesOnReview: (contentId: string, feedback: string) => boolean;
  approveReview: (contentId: string) => boolean;
  rejectReview: (contentId: string, reason: string) => boolean;
  changeReviewPriority: (
    contentId: string,
    nextPriority: ReviewPriority,
  ) => void;
}

const AdminWorkspaceContext = createContext<AdminWorkspaceContextValue | undefined>(
  undefined,
);

export function AdminWorkspaceProvider({children}: {children: ReactNode}) {
  const [notice, setNotice] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);
  const seqRef = useRef(1);

  const [reviewRecords, setReviewRecords] = useState<ReviewQueueRecord[]>(
    () => ADMIN_REVIEW_QUEUE_MOCK_DATA,
  );
  const [reviewQueueFilters, setReviewQueueFilters] =
    useState<ReviewQueueFilterState>(() => ({...DEFAULT_REVIEW_QUEUE_FILTERS}));
  const [notesByContentId, setNotesByContentId] = useState<
    Record<string, ReviewNote[]>
  >({});
  const [historyByContentId, setHistoryByContentId] = useState<
    Record<string, ReviewHistoryEvent[]>
  >({});

  const clearNotice = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setNotice(null);
  }, []);

  const notify = useCallback((message: string) => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    setNotice(message);
    timerRef.current = window.setTimeout(() => {
      setNotice(null);
      timerRef.current = null;
    }, 3600);
  }, []);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const resetReviewQueueFilters = useCallback(() => {
    setReviewQueueFilters({...DEFAULT_REVIEW_QUEUE_FILTERS});
  }, []);

  const getReviewRecordByContentId = useCallback(
    (contentId: string) =>
      reviewRecords.find(
        (item) => item.contentId.toLowerCase() === contentId.toLowerCase(),
      ),
    [reviewRecords],
  );

  const getReviewNotesForRecord = useCallback(
    (record: ReviewQueueRecord): ReviewNote[] =>
      notesByContentId[record.contentId] ?? buildInitialReviewNotes(record),
    [notesByContentId],
  );

  const getReviewHistoryForRecord = useCallback(
    (record: ReviewQueueRecord): ReviewHistoryEvent[] =>
      historyByContentId[record.contentId] ?? buildInitialReviewHistory(record),
    [historyByContentId],
  );

  const startReview = useCallback(
    (contentId: string): boolean => {
      const target = reviewRecords.find(
        (item) => item.contentId.toLowerCase() === contentId.toLowerCase(),
      );
      if (!target || target.reviewStatus !== 'pending') {
        return false;
      }

      const nowIso = new Date().toISOString();
      const seq = seqRef.current++;

      setReviewRecords((prev) =>
        prev.map((item) =>
          item.contentId === target.contentId
            ? {
                ...item,
                reviewStatus: 'in_review',
                reviewerId: 'adm-01',
                reviewerName: 'Admin',
              }
            : item,
        ),
      );

      setHistoryByContentId((prev) => {
        const current =
          prev[target.contentId] ?? buildInitialReviewHistory(target);
        return {
          ...prev,
          [target.contentId]: [
            ...current,
            {
              id: `hist-${target.contentId}-${seq}`,
              reviewId: target.id,
              action: 'start_review',
              actorName: 'Admin',
              createdAt: nowIso,
              description:
                'UI Simulation: Moved status from Pending to In Review.',
            },
          ],
        };
      });

      return true;
    },
    [reviewRecords],
  );

  const addReviewNote = useCallback(
    (contentId: string, text: string): ReviewNote | null => {
      const trimmed = text.trim();
      if (!trimmed) return null;

      const target = reviewRecords.find(
        (item) => item.contentId.toLowerCase() === contentId.toLowerCase(),
      );
      if (!target) return null;

      const nowIso = new Date().toISOString();
      const seq = seqRef.current++;
      const createdNote: ReviewNote = {
        id: `NOTE-${target.contentId}-${seq}`,
        reviewId: target.id,
        reviewerName: 'Admin',
        text: trimmed,
        createdAt: nowIso,
      };

      setNotesByContentId((prev) => {
        const current =
          prev[target.contentId] ?? buildInitialReviewNotes(target);
        return {
          ...prev,
          [target.contentId]: [...current, createdNote],
        };
      });

      setHistoryByContentId((prev) => {
        const current =
          prev[target.contentId] ?? buildInitialReviewHistory(target);
        return {
          ...prev,
          [target.contentId]: [
            ...current,
            {
              id: `hist-${target.contentId}-note-${seq}`,
              reviewId: target.id,
              action: 'note_added',
              actorName: 'Admin',
              createdAt: nowIso,
              description: trimmed,
            },
          ],
        };
      });

      return createdNote;
    },
    [reviewRecords],
  );

  const requestChangesOnReview = useCallback(
    (contentId: string, feedback: string): boolean => {
      const trimmed = feedback.trim();
      const target = reviewRecords.find(
        (item) => item.contentId.toLowerCase() === contentId.toLowerCase(),
      );
      if (
        !target ||
        !trimmed ||
        (target.reviewStatus !== 'pending' && target.reviewStatus !== 'in_review')
      ) {
        return false;
      }

      const nowIso = new Date().toISOString();
      const seq = seqRef.current++;

      setReviewRecords((prev) =>
        prev.map((item) =>
          item.contentId === target.contentId
            ? {
                ...item,
                reviewerId: 'adm-01',
                reviewerName: 'Admin',
                reviewNotes: trimmed,
                reviewedAt: nowIso,
              }
            : item,
        ),
      );

      setNotesByContentId((prev) => {
        const current =
          prev[target.contentId] ?? buildInitialReviewNotes(target);
        return {
          ...prev,
          [target.contentId]: [
            ...current,
            {
              id: `NOTE-${target.contentId}-${seq}`,
              reviewId: target.id,
              reviewerName: 'Admin',
              text: trimmed,
              createdAt: nowIso,
              action: 'request_changes',
            },
          ],
        };
      });

      setHistoryByContentId((prev) => {
        const current =
          prev[target.contentId] ?? buildInitialReviewHistory(target);
        return {
          ...prev,
          [target.contentId]: [
            ...current,
            {
              id: `hist-${target.contentId}-req-${seq}`,
              reviewId: target.id,
              action: 'request_changes',
              actorName: 'Admin',
              createdAt: nowIso,
              description: trimmed,
            },
          ],
        };
      });

      return true;
    },
    [reviewRecords],
  );

  const approveReview = useCallback(
    (contentId: string): boolean => {
      const target = reviewRecords.find(
        (item) => item.contentId.toLowerCase() === contentId.toLowerCase(),
      );
      if (!target || target.reviewStatus !== 'in_review') {
        return false;
      }

      const nowIso = new Date().toISOString();
      const seq = seqRef.current++;

      setReviewRecords((prev) =>
        prev.map((item) =>
          item.contentId === target.contentId
            ? {
                ...item,
                reviewStatus: 'approved',
                reviewerId: 'adm-01',
                reviewerName: 'Admin',
                reviewedAt: nowIso,
              }
            : item,
        ),
      );

      setHistoryByContentId((prev) => {
        const current =
          prev[target.contentId] ?? buildInitialReviewHistory(target);
        return {
          ...prev,
          [target.contentId]: [
            ...current,
            {
              id: `hist-${target.contentId}-app-${seq}`,
              reviewId: target.id,
              action: 'approve',
              actorName: 'Admin',
              createdAt: nowIso,
              description:
                'UI Simulation: Approved in review queue. Publication status remains separate.',
            },
          ],
        };
      });

      return true;
    },
    [reviewRecords],
  );

  const rejectReview = useCallback(
    (contentId: string, reason: string): boolean => {
      const trimmed = reason.trim();
      const target = reviewRecords.find(
        (item) => item.contentId.toLowerCase() === contentId.toLowerCase(),
      );
      if (!target || !trimmed || target.reviewStatus !== 'in_review') {
        return false;
      }

      const nowIso = new Date().toISOString();
      const seq = seqRef.current++;

      setReviewRecords((prev) =>
        prev.map((item) =>
          item.contentId === target.contentId
            ? {
                ...item,
                reviewStatus: 'rejected',
                reviewerId: 'adm-01',
                reviewerName: 'Admin',
                reviewedAt: nowIso,
                rejectionReason: trimmed,
              }
            : item,
        ),
      );

      setNotesByContentId((prev) => {
        const current =
          prev[target.contentId] ?? buildInitialReviewNotes(target);
        return {
          ...prev,
          [target.contentId]: [
            ...current,
            {
              id: `NOTE-${target.contentId}-${seq}`,
              reviewId: target.id,
              reviewerName: 'Admin',
              text: trimmed,
              createdAt: nowIso,
              action: 'reject',
            },
          ],
        };
      });

      setHistoryByContentId((prev) => {
        const current =
          prev[target.contentId] ?? buildInitialReviewHistory(target);
        return {
          ...prev,
          [target.contentId]: [
            ...current,
            {
              id: `hist-${target.contentId}-rej-${seq}`,
              reviewId: target.id,
              action: 'reject',
              actorName: 'Admin',
              createdAt: nowIso,
              description: trimmed,
            },
          ],
        };
      });

      return true;
    },
    [reviewRecords],
  );

  const changeReviewPriority = useCallback(
    (contentId: string, nextPriority: ReviewPriority) => {
      setReviewRecords((prev) =>
        prev.map((item) =>
          item.contentId === contentId
            ? {...item, priority: nextPriority}
            : item,
        ),
      );
      notify(
        `UI Demo Only: Updated priority for ${contentId} to ${REVIEW_PRIORITY_LABELS[nextPriority]} in local state.`,
      );
    },
    [notify],
  );

  return (
    <AdminWorkspaceContext.Provider
      value={{
        notice,
        notify,
        clearNotice,
        reviewRecords,
        reviewQueueFilters,
        setReviewQueueFilters,
        resetReviewQueueFilters,
        getReviewRecordByContentId,
        getReviewNotesForRecord,
        getReviewHistoryForRecord,
        startReview,
        addReviewNote,
        requestChangesOnReview,
        approveReview,
        rejectReview,
        changeReviewPriority,
      }}
    >
      {children}
    </AdminWorkspaceContext.Provider>
  );
}

export function useAdminWorkspace(): AdminWorkspaceContextValue {
  const context = useContext(AdminWorkspaceContext);
  if (!context) {
    throw new Error('useAdminWorkspace must be used within an AdminWorkspaceProvider');
  }
  return context;
}
