export type AppNavId =
  | 'dashboard'
  | 'learn'
  | 'practice-tests'
  | 'interview-prep'
  | 'revision'
  | 'progress'
  | 'profile'
  | 'settings';

export type AppNavSection = 'primary' | 'account';

export interface AppNavItem {
  id: AppNavId;
  label: string;
  href: string;
  section: AppNavSection;
  implementedRoute: boolean;
}

export interface SidebarTrackSummary {
  label: string;
  title: string;
  meta: string;
}

export interface AppHeaderUser {
  name: string;
  email: string;
  initial: string;
  roleLabel: string;
  preferredLanguage?: string;
}

export interface AppNotification {
  id: string;
  title: string;
  description: string;
  timeAgo: string;
  unread: boolean;
}
