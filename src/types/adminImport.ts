export type ImportContentType =
  | 'lessons'
  | 'practice_questions'
  | 'interview_questions';

export type ImportFileFormat = 'csv' | 'xlsx' | 'json';

export type ImportValidationStatus = 'valid' | 'warning' | 'error';

export type ImportValidationLifecycle =
  | 'not_started'
  | 'validating'
  | 'completed'
  | 'failed';

export interface ImportRowIssue {
  field: string;
  severity: 'warning' | 'error';
  message: string;
}

export interface ImportPreviewRow {
  rowNumber: number;
  rawData: Record<string, unknown>;
  normalizedData: Record<string, unknown>;
  status: ImportValidationStatus;
  errors: string[];
  warnings: string[];
  issues: ImportRowIssue[];
}

export interface ImportValidationResult {
  totalRows: number;
  validRows: number;
  warningRows: number;
  errorRows: number;
  missingColumns: string[];
  globalError?: string;
  rows: ImportPreviewRow[];
}

export interface ImportFormState {
  contentType: ImportContentType;
  categoryId: string;
  subcategoryId: string;
  learningPathId: string;
  subjectId: string;
  sectionId: string;
  topicId: string;
  selectedFile: File | null;
  validationState: ImportValidationLifecycle;
  validationResult: ImportValidationResult | null;
}

export interface ImportDraftFileMetadata {
  name: string;
  size: number;
  format: ImportFileFormat;
}

export interface ImportDraftSnapshot {
  contentType: ImportContentType;
  categoryId: string;
  subcategoryId: string;
  learningPathId: string;
  subjectId: string;
  sectionId: string;
  topicId: string;
  fileMetadata: ImportDraftFileMetadata | null;
  savedAt: string;
}
