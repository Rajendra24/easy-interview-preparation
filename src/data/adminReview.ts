import type {
  ReviewContentType,
  ReviewContentTypeFilter,
  ReviewDateRangeFilter,
  ReviewPriority,
  ReviewPriorityFilter,
  ReviewQueueRecord,
  ReviewQueueSummaryStats,
  ReviewSortDirection,
  ReviewSortField,
  ReviewStatus,
  ReviewStatusFilter,
} from '@/types/adminReview';

export const REVIEW_CONTENT_TYPE_LABELS: Record<ReviewContentType, string> = {
  lesson: 'Lesson',
  practice_question: 'Practice Question',
  interview_question: 'Interview Question',
};

export const REVIEW_STATUS_LABELS: Record<ReviewStatus, string> = {
  pending: 'Pending',
  in_review: 'In Review',
  approved: 'Approved',
  rejected: 'Rejected',
};

export const REVIEW_PRIORITY_LABELS: Record<ReviewPriority, string> = {
  high: 'High',
  medium: 'Medium',
  low: 'Low',
};

export const REVIEW_CONTENT_TYPE_FILTER_OPTIONS: Array<{
  value: ReviewContentTypeFilter;
  label: string;
}> = [
  {value: 'all', label: 'All Types'},
  {value: 'lesson', label: 'Lessons'},
  {value: 'practice_question', label: 'Practice Questions'},
  {value: 'interview_question', label: 'Interview Questions'},
];

export const REVIEW_STATUS_FILTER_OPTIONS: Array<{
  value: ReviewStatusFilter;
  label: string;
}> = [
  {value: 'all', label: 'All Status'},
  {value: 'pending', label: 'Pending'},
  {value: 'in_review', label: 'In Review'},
  {value: 'approved', label: 'Approved'},
  {value: 'rejected', label: 'Rejected'},
];

export const REVIEW_PRIORITY_FILTER_OPTIONS: Array<{
  value: ReviewPriorityFilter;
  label: string;
}> = [
  {value: 'all', label: 'All Priority'},
  {value: 'high', label: 'High'},
  {value: 'medium', label: 'Medium'},
  {value: 'low', label: 'Low'},
];

export const REVIEW_DATE_RANGE_OPTIONS: Array<{
  value: ReviewDateRangeFilter;
  label: string;
}> = [
  {value: 'all', label: 'All Time'},
  {value: 'today', label: 'Today'},
  {value: '7d', label: 'Last 7 Days'},
  {value: '30d', label: 'Last 30 Days'},
  {value: '90d', label: 'Last 90 Days'},
  {value: 'custom', label: 'Custom Range'},
];

export const REVIEW_PAGE_SIZE_OPTIONS = [
  {value: '10', label: '10'},
  {value: '20', label: '20'},
  {value: '50', label: '50'},
] as const;

export const REVIEW_WORKFLOW_STEPS = [
  {
    step: 1,
    key: 'submit',
    title: '1. Submit',
    description: 'Content is added (manual or bulk import) for review.',
  },
  {
    step: 2,
    key: 'review',
    title: '2. Review',
    description: 'Review the content for accuracy, quality and compliance.',
  },
  {
    step: 3,
    key: 'decide',
    title: '3. Approve / Request Changes',
    description: 'Approve to publish, or reject with feedback for corrections.',
  },
  {
    step: 4,
    key: 'publish',
    title: '4. Publish',
    description: 'Approved content is published and made available to learners.',
  },
] as const;

export const REVIEW_GUIDELINES_ITEMS = [
  {
    id: 'accuracy',
    title: 'Content Accuracy',
    description:
      'Verify that explanations, code outputs, and model interview answers are technically accurate and current.',
  },
  {
    id: 'clarity',
    title: 'Clarity',
    description:
      'Ensure concepts, question stems, and step-by-step solutions are understandable and clearly structured.',
  },
  {
    id: 'completeness',
    title: 'Completeness',
    description:
      'Check that all required metadata, options, edge cases, and hierarchy assignments are complete.',
  },
  {
    id: 'formatting',
    title: 'Formatting',
    description:
      'Verify readable headings, properly fenced code blocks, clean lists, and consistent terminology.',
  },
  {
    id: 'difficulty',
    title: 'Difficulty',
    description:
      'Confirm that the selected difficulty tier (Beginner, Intermediate, or Advanced) reflects the topic depth.',
  },
  {
    id: 'duplicates',
    title: 'Duplicates',
    description:
      'Check for duplicate or substantially overlapping questions/lessons within the target topic.',
  },
  {
    id: 'compliance',
    title: 'Compliance',
    description:
      'Ensure submitted material follows curriculum quality standards and keeps publication status separate until published.',
  },
] as const;

const PRIMARY_REVIEW_RECORDS: ReviewQueueRecord[] = [
  {
    id: 'rev-1089',
    contentId: 'CNT-1089',
    contentTitle: 'JavaScript Closures Explained',
    contentType: 'lesson',
    priority: 'high',
    reviewStatus: 'pending',
    publicationStatus: 'in_review',
    submittedById: 'usr-rs',
    submittedByName: 'Rohit Sharma',
    submittedAt: '2025-01-16T16:25:00Z',
    source: 'manual',
    targetHierarchy:
      'Working Professional → Software Development → Frontend Development → JavaScript → Core Fundamentals → Functions & Closures',
  },
  {
    id: 'rev-1088',
    contentId: 'CNT-1088',
    contentTitle: 'React Hooks: useEffect',
    contentType: 'practice_question',
    priority: 'medium',
    reviewStatus: 'in_review',
    publicationStatus: 'in_review',
    submittedById: 'usr-ap',
    submittedByName: 'Aman Patel',
    submittedAt: '2025-01-16T14:10:00Z',
    reviewerId: 'adm-01',
    reviewerName: 'Admin',
    source: 'bulk_import',
    reviewNotes: 'Checking cleanup function edge cases and distractor wording.',
    targetHierarchy:
      'Working Professional → Software Development → Frontend Development → React → Hooks & Lifecycle → Effect Dependencies',
  },
  {
    id: 'rev-1087',
    contentId: 'CNT-1087',
    contentTitle: 'Explain Database Indexing',
    contentType: 'interview_question',
    priority: 'high',
    reviewStatus: 'pending',
    publicationStatus: 'in_review',
    submittedById: 'usr-sk',
    submittedByName: 'Sneha Kapoor',
    submittedAt: '2025-01-15T18:40:00Z',
    source: 'manual',
    targetHierarchy:
      'Working Professional → Software Development → Backend Development → SQL → Query Optimization → B-Tree & Hash Indexes',
  },
  {
    id: 'rev-1086',
    contentId: 'CNT-1086',
    contentTitle: 'JavaScript Event Loop Basics',
    contentType: 'lesson',
    priority: 'low',
    reviewStatus: 'approved',
    publicationStatus: 'draft',
    submittedById: 'usr-vk',
    submittedByName: 'Vikram Kumar',
    submittedAt: '2025-01-15T11:30:00Z',
    reviewerId: 'adm-01',
    reviewerName: 'Admin',
    reviewedAt: '2025-01-15T15:10:00Z',
    source: 'manual',
    reviewNotes:
      'Approved for curriculum accuracy; ready for separate publishing step.',
    targetHierarchy:
      'Working Professional → Software Development → Frontend Development → JavaScript → Asynchronous JavaScript → Event Loop & Microtasks',
  },
  {
    id: 'rev-1085',
    contentId: 'CNT-1085',
    contentTitle: 'System Design: URL Shortener',
    contentType: 'interview_question',
    priority: 'high',
    reviewStatus: 'in_review',
    publicationStatus: 'in_review',
    submittedById: 'usr-pd',
    submittedByName: 'Priya Desai',
    submittedAt: '2025-01-14T17:15:00Z',
    reviewerId: 'adm-01',
    reviewerName: 'Admin',
    source: 'manual',
    reviewNotes: 'Verifying base62 collision estimates and caching throughput.',
    targetHierarchy:
      'Working Professional → Software Development → Backend & Architecture → System Design → Distributed Storage → URL Shortening Architecture',
  },
  {
    id: 'rev-1084',
    contentId: 'CNT-1084',
    contentTitle: 'SQL JOINs Practice Set',
    contentType: 'practice_question',
    priority: 'medium',
    reviewStatus: 'rejected',
    publicationStatus: 'draft',
    submittedById: 'usr-ak',
    submittedByName: 'Arjun Kapoor',
    submittedAt: '2025-01-14T10:20:00Z',
    reviewerId: 'adm-01',
    reviewerName: 'Admin',
    reviewedAt: '2025-01-14T13:45:00Z',
    source: 'bulk_import',
    rejectionReason:
      'Option C and Option D both produce identical output for LEFT JOIN with NULL filter. Please revise distractors.',
    targetHierarchy:
      'Working Professional → Software Development → Backend Development → SQL → Joins & Subqueries → Outer Joins',
  },
];

const ARCHIVE_SUBMITTERS = [
  {id: 'usr-rs', name: 'Rohit Sharma'},
  {id: 'usr-ap', name: 'Aman Patel'},
  {id: 'usr-sk', name: 'Sneha Kapoor'},
  {id: 'usr-vk', name: 'Vikram Kumar'},
  {id: 'usr-pd', name: 'Priya Desai'},
  {id: 'usr-ak', name: 'Arjun Kapoor'},
  {id: 'usr-nm', name: 'Neha Mehta'},
  {id: 'usr-kr', name: 'Karan Rao'},
];

const ARCHIVE_CONTENT_TEMPLATES: Array<{
  title: string;
  contentType: ReviewContentType;
  hierarchy: string;
}> = [
  {
    title: 'TypeScript Generics & Constraints',
    contentType: 'lesson',
    hierarchy:
      'Working Professional → Software Development → Frontend Development → TypeScript → Type System → Generics',
  },
  {
    title: 'Binary Search Edge Cases',
    contentType: 'practice_question',
    hierarchy:
      'College Student → Computer Science → B.Tech CSE → Data Structures → Searching → Binary Search',
  },
  {
    title: 'REST vs GraphQL Trade-offs',
    contentType: 'interview_question',
    hierarchy:
      'Working Professional → Software Development → Backend Development → API Design → Architecture Patterns',
  },
  {
    title: 'CSS Grid Subgrid Layouts',
    contentType: 'lesson',
    hierarchy:
      'College Student → Web Engineering → Frontend Track → CSS → Layout Systems → Grid',
  },
  {
    title: 'Python Asyncio Coroutine Scheduling',
    contentType: 'practice_question',
    hierarchy:
      'Working Professional → Software Development → Backend Development → Python → Concurrency → Asyncio',
  },
  {
    title: 'Explain CAP Theorem in Distributed Systems',
    contentType: 'interview_question',
    hierarchy:
      'Working Professional → Software Development → Backend & Architecture → System Design → Consistency Models',
  },
  {
    title: 'Java Virtual Threads Overview',
    contentType: 'lesson',
    hierarchy:
      'Working Professional → Software Development → Backend Development → Java → Concurrency → Virtual Threads',
  },
  {
    title: 'React Reconciliation Keys Quiz',
    contentType: 'practice_question',
    hierarchy:
      'Working Professional → Software Development → Frontend Development → React → Rendering → Lists & Keys',
  },
  {
    title: 'How TLS Handshake Secures HTTPS',
    contentType: 'interview_question',
    hierarchy:
      'Working Professional → Software Development → Backend Development → Security → Transport Encryption',
  },
  {
    title: 'Dynamic Programming Memoization Guide',
    contentType: 'lesson',
    hierarchy:
      'College Student → Computer Science → B.Tech CSE → Algorithms → Dynamic Programming → Top-Down Memoization',
  },
];

// Remaining 122 historical records (CNT-1083 down to CNT-0962) ensuring exact 128 total:
// Pending: 46 (2 primary + 44 archive)
// In Review: 32 (2 primary + 30 archive)
// Approved: 38 (1 primary + 37 archive)
// Rejected: 12 (1 primary + 11 archive)
function buildArchiveStatusPool(): ReviewStatus[] {
  const pool: ReviewStatus[] = [];
  for (let i = 0; i < 44; i += 1) pool.push('pending');
  for (let i = 0; i < 30; i += 1) pool.push('in_review');
  for (let i = 0; i < 37; i += 1) pool.push('approved');
  for (let i = 0; i < 11; i += 1) pool.push('rejected');

  // Deterministic interleave so list pages show realistic status distribution
  const interleaved: ReviewStatus[] = [];
  const buckets: Record<ReviewStatus, ReviewStatus[]> = {
    pending: pool.filter((s) => s === 'pending'),
    in_review: pool.filter((s) => s === 'in_review'),
    approved: pool.filter((s) => s === 'approved'),
    rejected: pool.filter((s) => s === 'rejected'),
  };
  const order: ReviewStatus[] = [
    'pending',
    'approved',
    'in_review',
    'pending',
    'approved',
    'in_review',
    'rejected',
    'pending',
    'approved',
  ];
  let safety = 0;
  while (interleaved.length < 122 && safety < 1500) {
    for (const key of order) {
      const item = buckets[key].pop();
      if (item) interleaved.push(item);
      if (interleaved.length === 122) break;
    }
    safety += 1;
  }
  return interleaved;
}

function buildArchiveReviewRecords(): ReviewQueueRecord[] {
  const statuses = buildArchiveStatusPool();
  const baseMs = Date.parse('2025-01-13T17:45:00Z');
  const priorities: ReviewPriority[] = ['high', 'medium', 'low'];
  const archive: ReviewQueueRecord[] = [];

  for (let idx = 0; idx < 122; idx += 1) {
    const num = 1083 - idx;
    const contentId = `CNT-${num}`;
    const template = ARCHIVE_CONTENT_TEMPLATES[idx % ARCHIVE_CONTENT_TEMPLATES.length];
    const submitter = ARCHIVE_SUBMITTERS[idx % ARCHIVE_SUBMITTERS.length];
    const status = statuses[idx];
    const priority = priorities[idx % priorities.length];
    const submittedDate = new Date(baseMs - idx * 9 * 60 * 60 * 1000);
    const batchTag = idx >= 10 ? ` (Set ${Math.floor(idx / 10) + 1})` : '';

    archive.push({
      id: `rev-${num}`,
      contentId,
      contentTitle: `${template.title}${batchTag}`,
      contentType: template.contentType,
      priority,
      reviewStatus: status,
      publicationStatus:
        status === 'approved' ? (idx % 3 === 0 ? 'published' : 'draft') : 'in_review',
      submittedById: submitter.id,
      submittedByName: submitter.name,
      submittedAt: submittedDate.toISOString(),
      source: idx % 3 === 0 ? 'bulk_import' : 'manual',
      reviewerId: status === 'pending' ? undefined : 'adm-01',
      reviewerName: status === 'pending' ? undefined : 'Admin',
      reviewedAt:
        status === 'approved' || status === 'rejected'
          ? new Date(submittedDate.getTime() + 4 * 60 * 60 * 1000).toISOString()
          : undefined,
      reviewNotes:
        status === 'approved'
          ? 'Verified technical accuracy and formatting standards.'
          : status === 'in_review'
            ? 'Currently under editorial verification.'
            : undefined,
      rejectionReason:
        status === 'rejected'
          ? 'Explanation needs clearer time-complexity breakdown before approval.'
          : undefined,
      targetHierarchy: template.hierarchy,
    });
  }

  return archive;
}

export const ADMIN_REVIEW_QUEUE_MOCK_DATA: ReviewQueueRecord[] = [
  ...PRIMARY_REVIEW_RECORDS,
  ...buildArchiveReviewRecords(),
];

export function computeReviewQueueStats(
  records: ReviewQueueRecord[],
): ReviewQueueSummaryStats {
  let pendingCount = 0;
  let inReviewCount = 0;
  let approvedCount = 0;
  let rejectedCount = 0;

  for (const record of records) {
    switch (record.reviewStatus) {
      case 'pending':
        pendingCount += 1;
        break;
      case 'in_review':
        inReviewCount += 1;
        break;
      case 'approved':
        approvedCount += 1;
        break;
      case 'rejected':
        rejectedCount += 1;
        break;
    }
  }

  return {
    totalReviews: records.length,
    pendingCount,
    inReviewCount,
    approvedCount,
    rejectedCount,
  };
}

export function getSubmitterInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

const UTC_DATE_FORMATTER = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: '2-digit',
  year: 'numeric',
  timeZone: 'UTC',
});

const UTC_TIME_FORMATTER = new Intl.DateTimeFormat('en-US', {
  hour: '2-digit',
  minute: '2-digit',
  hour12: true,
  timeZone: 'UTC',
});

export function formatReviewTimestamp(iso: string): {
  dateLine: string;
  timeLine: string;
  full: string;
} {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) {
    return {dateLine: 'Invalid date', timeLine: '', full: 'Invalid date'};
  }
  const dateLine = UTC_DATE_FORMATTER.format(date);
  const timeLine = UTC_TIME_FORMATTER.format(date);
  return {
    dateLine,
    timeLine,
    full: `${dateLine}, ${timeLine}`,
  };
}

export function isValidReviewCustomDateRange(
  startDate: string,
  endDate: string,
): {valid: boolean; error: string | null} {
  if (!startDate && !endDate) {
    return {valid: true, error: null};
  }
  if (startDate && endDate && startDate > endDate) {
    return {
      valid: false,
      error: 'Start date must be on or before end date.',
    };
  }
  return {valid: true, error: null};
}

function matchesReviewDateRange(
  submittedAtIso: string,
  dateRange: ReviewDateRangeFilter,
  customStartDate: string,
  customEndDate: string,
  nowDate: Date,
): boolean {
  if (dateRange === 'all') return true;

  const recordDate = new Date(submittedAtIso);
  if (Number.isNaN(recordDate.getTime())) return false;

  if (dateRange === 'custom') {
    const startMs = customStartDate
      ? Date.parse(`${customStartDate}T00:00:00Z`)
      : null;
    const endMs = customEndDate
      ? Date.parse(`${customEndDate}T23:59:59.999Z`)
      : null;
    if (startMs !== null && !Number.isNaN(startMs) && recordDate.getTime() < startMs) {
      return false;
    }
    if (endMs !== null && !Number.isNaN(endMs) && recordDate.getTime() > endMs) {
      return false;
    }
    return true;
  }

  const startOfToday = new Date(
    nowDate.getFullYear(),
    nowDate.getMonth(),
    nowDate.getDate(),
  );

  if (dateRange === 'today') {
    return recordDate.getTime() >= startOfToday.getTime();
  }

  const daysBack = dateRange === '7d' ? 7 : dateRange === '30d' ? 30 : 90;
  const cutoffMs = startOfToday.getTime() - (daysBack - 1) * 24 * 60 * 60 * 1000;
  return recordDate.getTime() >= cutoffMs;
}

const TYPE_SORT_ORDER: Record<ReviewContentType, number> = {
  lesson: 1,
  practice_question: 2,
  interview_question: 3,
};

const PRIORITY_SORT_ORDER: Record<ReviewPriority, number> = {
  high: 1,
  medium: 2,
  low: 3,
};

const STATUS_SORT_ORDER: Record<ReviewStatus, number> = {
  pending: 1,
  in_review: 2,
  approved: 3,
  rejected: 4,
};

export function filterAndSortReviewQueue(options: {
  records: ReviewQueueRecord[];
  searchQuery: string;
  contentType: ReviewContentTypeFilter;
  reviewStatus: ReviewStatusFilter;
  priority: ReviewPriorityFilter;
  dateRange: ReviewDateRangeFilter;
  customStartDate: string;
  customEndDate: string;
  sortField: ReviewSortField;
  sortDirection: ReviewSortDirection;
  referenceDate?: Date;
}): ReviewQueueRecord[] {
  const {
    records,
    searchQuery,
    contentType,
    reviewStatus,
    priority,
    dateRange,
    customStartDate,
    customEndDate,
    sortField,
    sortDirection,
    referenceDate = new Date(),
  } = options;

  const query = searchQuery.trim().toLowerCase();

  const filtered = records.filter((record) => {
    if (contentType !== 'all' && record.contentType !== contentType) {
      return false;
    }
    if (reviewStatus !== 'all' && record.reviewStatus !== reviewStatus) {
      return false;
    }
    if (priority !== 'all' && record.priority !== priority) {
      return false;
    }
    if (
      !matchesReviewDateRange(
        record.submittedAt,
        dateRange,
        customStartDate,
        customEndDate,
        referenceDate,
      )
    ) {
      return false;
    }

    if (!query) return true;

    return (
      record.contentId.toLowerCase().includes(query) ||
      record.contentTitle.toLowerCase().includes(query) ||
      record.submittedByName.toLowerCase().includes(query)
    );
  });

  const factor = sortDirection === 'asc' ? 1 : -1;

  return [...filtered].sort((a, b) => {
    let comparison = 0;

    switch (sortField) {
      case 'contentId':
        comparison = a.contentId.localeCompare(b.contentId, undefined, {
          numeric: true,
        });
        break;
      case 'contentTitle':
        comparison = a.contentTitle.localeCompare(b.contentTitle);
        break;
      case 'contentType':
        comparison =
          TYPE_SORT_ORDER[a.contentType] - TYPE_SORT_ORDER[b.contentType];
        break;
      case 'priority':
        comparison =
          PRIORITY_SORT_ORDER[a.priority] - PRIORITY_SORT_ORDER[b.priority];
        break;
      case 'reviewStatus':
        comparison =
          STATUS_SORT_ORDER[a.reviewStatus] -
          STATUS_SORT_ORDER[b.reviewStatus];
        break;
      case 'submittedByName':
        comparison = a.submittedByName.localeCompare(b.submittedByName);
        break;
      case 'submittedAt':
      default:
        comparison =
          Date.parse(a.submittedAt) - Date.parse(b.submittedAt);
        break;
    }

    if (comparison !== 0) return comparison * factor;
    return b.contentId.localeCompare(a.contentId, undefined, {numeric: true});
  });
}
