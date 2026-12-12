import type {AppNavItem} from '@/types/navigation';

/**
 * Shared post-login sidebar navigation configuration.
 * Reused across Dashboard, Profile, Settings, and all authenticated modules.
 */
export const APP_SIDEBAR_NAV_ITEMS: AppNavItem[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    href: '/dashboard',
    section: 'primary',
    implementedRoute: true,
  },
  {
    id: 'learn',
    label: 'Learn',
    href: '/learn',
    section: 'primary',
    implementedRoute: true,
  },
  {
    id: 'practice-tests',
    label: 'Practice Tests',
    href: '/practice',
    section: 'primary',
    implementedRoute: true,
  },
  {
    id: 'interview-prep',
    label: 'Interview Prep',
    href: '/interview',
    section: 'primary',
    implementedRoute: true,
  },
  {
    id: 'revision',
    label: 'Revision',
    href: '/revision',
    section: 'primary',
    implementedRoute: true,
  },
  {
    id: 'progress',
    label: 'Progress',
    href: '/progress',
    section: 'primary',
    implementedRoute: true,
  },
  {
    id: 'profile',
    label: 'Profile',
    href: '/profile',
    section: 'account',
    implementedRoute: true,
  },
  {
    id: 'settings',
    label: 'Settings',
    href: '/settings',
    section: 'account',
    implementedRoute: true,
  },
];
