export type ContentType = 'category' | 'subcategory';

export type ContentStatus = 'draft' | 'in_review' | 'published' | 'archived';

export interface CategoryFormData {
  contentType: ContentType;
  parentCategoryId: string | null;
  name: string;
  description: string;
  icon: string;
  status: ContentStatus;
}

export interface CategoryFormErrors {
  parentCategoryId?: string;
  name?: string;
  description?: string;
  icon?: string;
  status?: string;
}

export type CategoryFormMode = 'create' | 'edit';

export interface CategoryRecord {
  id: string;
  contentType: ContentType;
  parentCategoryId: string | null;
  name: string;
  description: string;
  icon: string;
  status: ContentStatus;
  subcategoriesCount?: number;
  learningPathsCount?: number;
  subjectsCount?: number;
  createdAt: string;
  updatedAt: string;
}

export type CategoryIconTone = 'brand' | 'success' | 'secondary' | 'warning' | 'info';

export interface CategoryIconOption {
  id: string;
  label: string;
  tone: CategoryIconTone;
  group: 'primary' | 'more';
}
