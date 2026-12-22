export type AdminNavId =
  | 'dashboard'
  | 'categories'
  | 'learning-paths'
  | 'subjects'
  | 'lessons'
  | 'questions'
  | 'interviews'
  | 'import'
  | 'review'
  | 'settings';

export interface AdminNavItem {
  id: AdminNavId;
  label: string;
  href: string;
  badge?: string;
  implementedRoute: boolean;
}

export interface AdminProfile {
  name: string;
  email: string;
  initial: string;
  roleLabel: string;
}

export interface AdminNotification {
  id: string;
  title: string;
  description: string;
  timeAgo: string;
  unread: boolean;
}

export type AdminMetricTone =
  | 'brand'
  | 'success'
  | 'secondary'
  | 'warning'
  | 'info'
  | 'error';

export interface AdminOverviewMetric {
  id: 'categories' | 'learning-paths' | 'subjects' | 'lessons' | 'questions' | 'pending-review';
  value: number;
  label: string;
  href: string;
  tone: AdminMetricTone;
}

export interface AdminQuickAction {
  id:
    | 'add-category'
    | 'add-learning-path'
    | 'add-subject'
    | 'add-lesson'
    | 'add-question'
    | 'import-content';
  label: string;
  href: string;
}

export type AdminContentStatusKey = 'published' | 'draft' | 'in-review' | 'archived';

export interface AdminContentStatusItem {
  key: AdminContentStatusKey;
  label: string;
  count: number;
  href: string;
}

export type AdminActivityKind = 'category' | 'learning-path' | 'subject' | 'lesson' | 'import';

export interface AdminActivityItem {
  id: string;
  title: string;
  timeAgo: string;
  kind: AdminActivityKind;
  href: string;
}

export interface AdminCatalogDistributionItem {
  id: 'categories' | 'learning-paths' | 'subjects' | 'lessons' | 'questions';
  label: string;
  count: number;
  tone: Exclude<AdminMetricTone, 'error'>;
  href: string;
}

export interface AdminDashboardData {
  profile: AdminProfile;
  notifications: AdminNotification[];
  welcome: {
    heading: string;
    description: string;
    backgroundImage: string;
  };
  metrics: AdminOverviewMetric[];
  quickActions: AdminQuickAction[];
  contentStatusItems: AdminContentStatusItem[];
  recentActivity: AdminActivityItem[];
  catalogDistribution: AdminCatalogDistributionItem[];
}
