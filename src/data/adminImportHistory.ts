import type {ImportContentType, ImportFileFormat} from '@/types/adminImport';
import type {
  ImportHistoryDateRangeFilter,
  ImportHistoryRecord,
  ImportHistorySortDirection,
  ImportHistorySortField,
  ImportHistoryStatusFilter,
  ImportHistorySummaryStats,
  ImportStatus,
} from '@/types/adminImportHistory';

export const IMPORT_HISTORY_STATUS_LABELS: Record<ImportStatus, string> = {
  completed: 'Completed',
  partially_completed: 'Partial',
  failed: 'Failed',
  in_progress: 'In Progress',
};

export const IMPORT_HISTORY_STATUS_FULL_LABELS: Record<ImportStatus, string> = {
  completed: 'Completed',
  partially_completed: 'Partially Completed',
  failed: 'Failed',
  in_progress: 'In Progress',
};

export const IMPORT_HISTORY_CONTENT_TYPE_OPTIONS: Array<{
  value: 'all' | ImportContentType;
  label: string;
}> = [
  {value: 'all', label: 'All Types'},
  {value: 'lessons', label: 'Lessons'},
  {value: 'practice_questions', label: 'Practice Questions'},
  {value: 'interview_questions', label: 'Interview Questions'},
];

export const IMPORT_HISTORY_STATUS_OPTIONS: Array<{
  value: ImportHistoryStatusFilter;
  label: string;
}> = [
  {value: 'all', label: 'All Status'},
  {value: 'completed', label: 'Completed'},
  {value: 'partially_completed', label: 'Partially Completed'},
  {value: 'failed', label: 'Failed'},
  {value: 'in_progress', label: 'In Progress'},
];

export const IMPORT_HISTORY_DATE_RANGE_OPTIONS: Array<{
  value: ImportHistoryDateRangeFilter;
  label: string;
}> = [
  {value: 'all', label: 'All Time'},
  {value: 'today', label: 'Today'},
  {value: '7d', label: 'Last 7 Days'},
  {value: '30d', label: 'Last 30 Days'},
  {value: '90d', label: 'Last 90 Days'},
  {value: 'custom', label: 'Custom Range'},
];

export const IMPORT_HISTORY_PAGE_SIZE_OPTIONS = [
  {value: '10', label: '10'},
  {value: '20', label: '20'},
  {value: '50', label: '50'},
] as const;

export const IMPORT_HISTORY_STATUS_GUIDE_ITEMS: Array<{
  status: ImportStatus;
  badgeLabel: string;
  description: string;
}> = [
  {
    status: 'completed',
    badgeLabel: 'Completed',
    description: 'All records were imported successfully.',
  },
  {
    status: 'partially_completed',
    badgeLabel: 'Partial',
    description: 'Import completed with some warnings or skipped records.',
  },
  {
    status: 'failed',
    badgeLabel: 'Failed',
    description: 'Import failed due to validation or format errors.',
  },
  {
    status: 'in_progress',
    badgeLabel: 'In Progress',
    description: 'Import is currently running and processing records.',
  },
];

const HISTORICAL_SUBJECTS: Array<{
  slug: string;
  hierarchy: string;
  contentType: ImportContentType;
  fileType: ImportFileFormat;
  sizeBytes: number;
  total: number;
}> = [
  {
    slug: 'typescript_fundamentals',
    hierarchy:
      'Working Professional → Software Development → Frontend Development → TypeScript → Type System → Generics & Utility Types',
    contentType: 'practice_questions',
    fileType: 'xlsx',
    sizeBytes: 324608,
    total: 90,
  },
  {
    slug: 'system_design_caching',
    hierarchy:
      'Working Professional → Software Development → Backend & Architecture → System Design → Caching & CDN → Cache Eviction Policies',
    contentType: 'interview_questions',
    fileType: 'json',
    sizeBytes: 518144,
    total: 65,
  },
  {
    slug: 'react_hooks_patterns',
    hierarchy:
      'Working Professional → Software Development → Frontend Development → React → Hooks & State → Custom Hooks',
    contentType: 'lessons',
    fileType: 'csv',
    sizeBytes: 742400,
    total: 48,
  },
  {
    slug: 'dsa_binary_trees',
    hierarchy:
      'College Student → Computer Science → B.Tech CSE → Data Structures → Trees → Binary Search Trees',
    contentType: 'practice_questions',
    fileType: 'csv',
    sizeBytes: 412672,
    total: 110,
  },
  {
    slug: 'sql_window_functions',
    hierarchy:
      'Working Professional → Software Development → Backend Development → SQL → Analytical Queries → Window Functions',
    contentType: 'interview_questions',
    fileType: 'xlsx',
    sizeBytes: 289792,
    total: 72,
  },
  {
    slug: 'java_concurrency_basics',
    hierarchy:
      'Working Professional → Software Development → Backend Development → Java → Multithreading → Executor Framework',
    contentType: 'lessons',
    fileType: 'csv',
    sizeBytes: 655360,
    total: 54,
  },
  {
    slug: 'css_grid_architecture',
    hierarchy:
      'College Student → Web Engineering → Frontend Track → CSS → Layout Systems → Flexbox & Grid',
    contentType: 'practice_questions',
    fileType: 'json',
    sizeBytes: 215040,
    total: 85,
  },
  {
    slug: 'python_async_io',
    hierarchy:
      'Working Professional → Software Development → Backend Development → Python → Concurrency → Asyncio Event Loop',
    contentType: 'interview_questions',
    fileType: 'csv',
    sizeBytes: 348160,
    total: 60,
  },
  {
    slug: 'rest_api_security',
    hierarchy:
      'Working Professional → Software Development → Backend Development → Web Security → Authentication → JWT & OAuth2',
    contentType: 'lessons',
    fileType: 'xlsx',
    sizeBytes: 892928,
    total: 42,
  },
  {
    slug: 'aptitude_probability',
    hierarchy:
      'College Student → Placement Prep → Campus Aptitude → Quantitative Aptitude → Probability → Conditional Probability',
    contentType: 'practice_questions',
    fileType: 'csv',
    sizeBytes: 194560,
    total: 130,
  },
];

// Primary 8 historical records matching specification (IMP-0048 down to IMP-0041)
const PRIMARY_IMPORT_HISTORY_RECORDS: ImportHistoryRecord[] = [
  {
    id: 'IMP-0048',
    fileName: 'javascript_questions.xlsx',
    fileType: 'xlsx',
    fileSizeBytes: 248 * 1024,
    contentType: 'practice_questions',
    status: 'partially_completed',
    totalRecords: 120,
    importedRecords: 116,
    failedRecords: 1,
    skippedRecords: 3,
    pendingRecords: 0,
    warningCount: 3,
    importedBy: 'Admin',
    startedAt: '2025-01-16T16:20:00Z',
    completedAt: '2025-01-16T16:21:14Z',
    targetHierarchy:
      'Working Professional → Software Development → Frontend Development → JavaScript → Core Fundamentals → Variables & Scope',
    errors: [
      'Row 84: Missing correctAnswer value for MCQ question; row rejected.',
    ],
    warnings: [
      'Row 19: Missing explanation (optional); imported without explanation.',
      'Row 47: Duplicate question wording detected in target topic; skipped.',
      'Row 102: Deprecated difficulty alias normalized to Intermediate; skipped duplicate.',
    ],
  },
  {
    id: 'IMP-0047',
    fileName: 'react_lessons.csv',
    fileType: 'csv',
    fileSizeBytes: 1258291,
    contentType: 'lessons',
    status: 'partially_completed',
    totalRecords: 200,
    importedRecords: 190,
    failedRecords: 3,
    skippedRecords: 7,
    pendingRecords: 0,
    warningCount: 7,
    importedBy: 'Admin',
    startedAt: '2025-01-15T11:05:00Z',
    completedAt: '2025-01-15T11:07:02Z',
    targetHierarchy:
      'Working Professional → Software Development → Frontend Development → React → Core Concepts → Component Lifecycle',
    errors: [
      'Row 31: Lesson title must be at least 3 characters.',
      'Row 114: estimatedDuration (740) exceeds maximum limit of 600 minutes.',
      'Row 169: Invalid status "pending_edit". Expected Published, Draft, In Review, or Archived.',
    ],
    warnings: [
      '7 rows matched existing lesson slugs in React Basics and were skipped to preserve existing drafts.',
    ],
  },
  {
    id: 'IMP-0046',
    fileName: 'interview_questions.json',
    fileType: 'json',
    fileSizeBytes: 432 * 1024,
    contentType: 'interview_questions',
    status: 'completed',
    totalRecords: 80,
    importedRecords: 80,
    failedRecords: 0,
    skippedRecords: 0,
    pendingRecords: 0,
    warningCount: 0,
    importedBy: 'Admin',
    startedAt: '2025-01-14T17:40:00Z',
    completedAt: '2025-01-14T17:40:48Z',
    targetHierarchy:
      'Working Professional → Software Development → Frontend Development → React → Architecture → Virtual DOM & Reconciliation',
  },
  {
    id: 'IMP-0045',
    fileName: 'sql_practice.csv',
    fileType: 'csv',
    fileSizeBytes: 310 * 1024,
    contentType: 'practice_questions',
    status: 'failed',
    totalRecords: 150,
    importedRecords: 0,
    failedRecords: 150,
    skippedRecords: 0,
    pendingRecords: 0,
    warningCount: 0,
    importedBy: 'Admin',
    startedAt: '2025-01-13T15:10:00Z',
    completedAt: '2025-01-13T15:10:19Z',
    targetHierarchy:
      'Working Professional → Software Development → Backend Development → SQL → Joins & Subqueries → Outer Joins',
    errors: [
      'Schema mismatch: Required header column "questionType" was missing across uploaded CSV rows.',
      'Batch aborted before writing records because strict schema precheck failed on all 150 rows.',
    ],
  },
  {
    id: 'IMP-0044',
    fileName: 'node_interviews.xlsx',
    fileType: 'xlsx',
    fileSizeBytes: 512 * 1024,
    contentType: 'interview_questions',
    status: 'partially_completed',
    totalRecords: 100,
    importedRecords: 96,
    failedRecords: 2,
    skippedRecords: 2,
    pendingRecords: 0,
    warningCount: 4,
    importedBy: 'Admin',
    startedAt: '2025-01-12T10:25:00Z',
    completedAt: '2025-01-12T10:26:11Z',
    targetHierarchy:
      'Working Professional → Software Development → Backend Development → Node.js → Runtime Internals → Event Loop & Libuv',
    errors: [
      'Row 22: Published interview question answer is shorter than 30 meaningful characters.',
      'Row 79: Invalid difficulty "expert". Expected Beginner, Intermediate, or Advanced.',
    ],
    warnings: [
      'Row 14 & Row 58: Draft rows had blank tags and were skipped by duplicate-title rule.',
      '2 rows normalized estimatedAnswerTime format from "3-5m" to "3_5_min".',
    ],
  },
  {
    id: 'IMP-0043',
    fileName: 'javascript_lessons.csv',
    fileType: 'csv',
    fileSizeBytes: 890 * 1024,
    contentType: 'lessons',
    status: 'completed',
    totalRecords: 75,
    importedRecords: 75,
    failedRecords: 0,
    skippedRecords: 0,
    pendingRecords: 0,
    warningCount: 0,
    importedBy: 'Admin',
    startedAt: '2025-01-11T18:30:00Z',
    completedAt: '2025-01-11T18:31:05Z',
    targetHierarchy:
      'Working Professional → Software Development → Frontend Development → JavaScript → Asynchronous JavaScript → Promises & Async/Await',
  },
  {
    id: 'IMP-0042',
    fileName: 'react_questions.xlsx',
    fileType: 'xlsx',
    fileSizeBytes: 1153433,
    contentType: 'practice_questions',
    status: 'failed',
    totalRecords: 180,
    importedRecords: 0,
    failedRecords: 180,
    skippedRecords: 0,
    pendingRecords: 0,
    warningCount: 0,
    importedBy: 'Admin',
    startedAt: '2025-01-10T14:15:00Z',
    completedAt: '2025-01-10T14:15:24Z',
    targetHierarchy:
      'Working Professional → Software Development → Frontend Development → React → State Management → Context & Reducers',
    errors: [
      'Corrupted worksheet cell encoding in xl/sharedStrings.xml around record 12.',
      'All 180 rows rolled back cleanly with zero partial writes.',
    ],
  },
  {
    id: 'IMP-0041',
    fileName: 'database_lessons.csv',
    fileType: 'csv',
    fileSizeBytes: 620 * 1024,
    contentType: 'lessons',
    status: 'in_progress',
    totalRecords: 60,
    importedRecords: 58,
    failedRecords: 0,
    skippedRecords: 0,
    pendingRecords: 2,
    warningCount: 0,
    importedBy: 'Admin',
    startedAt: '2025-01-10T11:00:00Z',
    targetHierarchy:
      'Working Professional → Software Development → Backend Development → Databases → Indexing & Transactions → ACID Properties',
  },
];

// Remaining 40 historical records (IMP-0040 down to IMP-0001) ensuring exact 48 total:
// Completed: 35 (2 primary + 33 earlier)
// Partially Completed: 7 (3 primary + 4 earlier)
// Failed: 4 (2 primary + 2 earlier)
// In Progress: 2 (1 primary + 1 earlier)
const EARLIER_PARTIAL_NUMS = new Set([39, 32, 24, 15]);
const EARLIER_FAILED_NUMS = new Set([36, 18]);
const EARLIER_IN_PROGRESS_NUMS = new Set([28]);

function buildHistoricalArchiveRecords(): ImportHistoryRecord[] {
  const archive: ImportHistoryRecord[] = [];
  const baseMs = Date.parse('2025-01-09T16:45:00Z');

  for (let num = 40; num >= 1; num -= 1) {
    const offsetIndex = 40 - num;
    const template = HISTORICAL_SUBJECTS[offsetIndex % HISTORICAL_SUBJECTS.length];
    const startedDate = new Date(
      baseMs - offsetIndex * 36 * 60 * 60 * 1000,
    );
    const id = `IMP-${String(num).padStart(4, '0')}`;
    const suffix = num < 10 ? `_v2` : '';
    const fileName = `${template.slug}${suffix}.${template.fileType}`;
    const total = template.total + (num % 5) * 4;

    let status: ImportStatus = 'completed';
    if (EARLIER_PARTIAL_NUMS.has(num)) status = 'partially_completed';
    else if (EARLIER_FAILED_NUMS.has(num)) status = 'failed';
    else if (EARLIER_IN_PROGRESS_NUMS.has(num)) status = 'in_progress';

    if (status === 'completed') {
      const completedDate = new Date(startedDate.getTime() + 52_000);
      archive.push({
        id,
        fileName,
        fileType: template.fileType,
        fileSizeBytes: template.sizeBytes,
        contentType: template.contentType,
        status: 'completed',
        totalRecords: total,
        importedRecords: total,
        failedRecords: 0,
        skippedRecords: 0,
        pendingRecords: 0,
        warningCount: 0,
        importedBy: 'Admin',
        startedAt: startedDate.toISOString(),
        completedAt: completedDate.toISOString(),
        targetHierarchy: template.hierarchy,
      });
    } else if (status === 'partially_completed') {
      const failed = 2;
      const skipped = 3;
      const imported = total - failed - skipped;
      const completedDate = new Date(startedDate.getTime() + 68_000);
      archive.push({
        id,
        fileName,
        fileType: template.fileType,
        fileSizeBytes: template.sizeBytes,
        contentType: template.contentType,
        status: 'partially_completed',
        totalRecords: total,
        importedRecords: imported,
        failedRecords: failed,
        skippedRecords: skipped,
        pendingRecords: 0,
        warningCount: skipped,
        importedBy: 'Admin',
        startedAt: startedDate.toISOString(),
        completedAt: completedDate.toISOString(),
        targetHierarchy: template.hierarchy,
        errors: [
          `Row 14: Required field validation failed in ${fileName}.`,
          `Row 41: Unsupported status value rejected during row validation.`,
        ],
        warnings: [
          `${skipped} duplicate records were skipped to avoid overwriting curated content.`,
        ],
      });
    } else if (status === 'failed') {
      const completedDate = new Date(startedDate.getTime() + 18_000);
      archive.push({
        id,
        fileName,
        fileType: template.fileType,
        fileSizeBytes: template.sizeBytes,
        contentType: template.contentType,
        status: 'failed',
        totalRecords: total,
        importedRecords: 0,
        failedRecords: total,
        skippedRecords: 0,
        pendingRecords: 0,
        warningCount: 0,
        importedBy: 'Admin',
        startedAt: startedDate.toISOString(),
        completedAt: completedDate.toISOString(),
        targetHierarchy: template.hierarchy,
        errors: [
          `Unable to validate required columns for ${fileName}. Batch aborted with zero imported rows.`,
        ],
      });
    } else {
      archive.push({
        id,
        fileName,
        fileType: template.fileType,
        fileSizeBytes: template.sizeBytes,
        contentType: template.contentType,
        status: 'in_progress',
        totalRecords: total,
        importedRecords: Math.max(0, total - 5),
        failedRecords: 0,
        skippedRecords: 0,
        pendingRecords: 5,
        warningCount: 0,
        importedBy: 'Admin',
        startedAt: startedDate.toISOString(),
        targetHierarchy: template.hierarchy,
      });
    }
  }

  return archive;
}

export const ADMIN_IMPORT_HISTORY_MOCK_DATA: ImportHistoryRecord[] = [
  ...PRIMARY_IMPORT_HISTORY_RECORDS,
  ...buildHistoricalArchiveRecords(),
];

export function computeImportHistoryStats(
  records: ImportHistoryRecord[],
): ImportHistorySummaryStats {
  let completedCount = 0;
  let partiallyCompletedCount = 0;
  let failedCount = 0;
  let inProgressCount = 0;

  for (const record of records) {
    switch (record.status) {
      case 'completed':
        completedCount += 1;
        break;
      case 'partially_completed':
        partiallyCompletedCount += 1;
        break;
      case 'failed':
        failedCount += 1;
        break;
      case 'in_progress':
        inProgressCount += 1;
        break;
    }
  }

  return {
    totalImports: records.length,
    completedCount,
    partiallyCompletedCount,
    failedCount,
    inProgressCount,
  };
}

export function formatImportHistoryFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${Math.round(kb)} KB`;
  const mb = kb / 1024;
  return `${mb.toFixed(1)} MB`;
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

export function formatImportHistoryTimestamp(iso: string): {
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

export function isValidCustomDateRange(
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

function matchesDateRangeFilter(
  startedAtIso: string,
  dateRange: ImportHistoryDateRangeFilter,
  customStartDate: string,
  customEndDate: string,
  nowDate: Date,
): boolean {
  if (dateRange === 'all') return true;

  const recordDate = new Date(startedAtIso);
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

const CONTENT_TYPE_SORT_ORDER: Record<ImportContentType, number> = {
  lessons: 1,
  practice_questions: 2,
  interview_questions: 3,
};

const STATUS_SORT_ORDER: Record<ImportStatus, number> = {
  completed: 1,
  partially_completed: 2,
  in_progress: 3,
  failed: 4,
};

export function filterAndSortImportHistory(options: {
  records: ImportHistoryRecord[];
  searchQuery: string;
  contentType: 'all' | ImportContentType;
  status: ImportHistoryStatusFilter;
  dateRange: ImportHistoryDateRangeFilter;
  customStartDate: string;
  customEndDate: string;
  sortField: ImportHistorySortField;
  sortDirection: ImportHistorySortDirection;
  referenceDate?: Date;
}): ImportHistoryRecord[] {
  const {
    records,
    searchQuery,
    contentType,
    status,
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
    if (status !== 'all' && record.status !== status) {
      return false;
    }
    if (
      !matchesDateRangeFilter(
        record.startedAt,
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
      record.id.toLowerCase().includes(query) ||
      record.fileName.toLowerCase().includes(query)
    );
  });

  const factor = sortDirection === 'asc' ? 1 : -1;

  return [...filtered].sort((a, b) => {
    let comparison = 0;

    switch (sortField) {
      case 'id':
        comparison = a.id.localeCompare(b.id, undefined, {numeric: true});
        break;
      case 'fileName':
        comparison = a.fileName.localeCompare(b.fileName);
        break;
      case 'contentType':
        comparison =
          CONTENT_TYPE_SORT_ORDER[a.contentType] -
          CONTENT_TYPE_SORT_ORDER[b.contentType];
        break;
      case 'status':
        comparison = STATUS_SORT_ORDER[a.status] - STATUS_SORT_ORDER[b.status];
        break;
      case 'importedBy':
        comparison = a.importedBy.localeCompare(b.importedBy);
        break;
      case 'startedAt':
      default:
        comparison =
          Date.parse(a.startedAt) - Date.parse(b.startedAt);
        break;
    }

    if (comparison !== 0) return comparison * factor;
    return b.id.localeCompare(a.id, undefined, {numeric: true});
  });
}
