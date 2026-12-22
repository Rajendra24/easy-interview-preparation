import type {ImportContentType, ImportFileFormat} from '@/types/adminImport';

export type ImportStatus =
  | 'completed'
  | 'partially_completed'
  | 'failed'
  | 'in_progress';

export type ImportHistoryContentTypeFilter = 'all' | ImportContentType;

export type ImportHistoryStatusFilter = 'all' | ImportStatus;

export type ImportHistoryDateRangeFilter =
  | 'all'
  | 'today'
  | '7d'
  | '30d'
  | '90d'
  | 'custom';

export type ImportHistorySortField =
  | 'id'
  | 'fileName'
  | 'contentType'
  | 'status'
  | 'importedBy'
  | 'startedAt';

export type ImportHistorySortDirection = 'asc' | 'desc';

export interface ImportHistoryRecord {
  id: string;
  fileName: string;
  fileType: ImportFileFormat;
  fileSizeBytes: number;
  contentType: ImportContentType;
  status: ImportStatus;
  totalRecords: number;
  importedRecords: number;
  failedRecords: number;
  skippedRecords: number;
  pendingRecords: number;
  warningCount?: number;
  importedBy: string;
  startedAt: string;
  completedAt?: string;
  targetHierarchy?: string;
  errors?: string[];
  warnings?: string[];
}

export interface ImportHistorySummaryStats {
  totalImports: number;
  completedCount: number;
  partiallyCompletedCount: number;
  failedCount: number;
  inProgressCount: number;
}
