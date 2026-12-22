import type {
  AdminDashboardData,
  AdminNavItem,
  AdminNotification,
  AdminProfile,
} from '@/types/admin';

export const ADMIN_PROFILE: AdminProfile = {
  name: 'Admin',
  email: 'admin@eip.com',
  initial: 'A',
  roleLabel: 'Content Administrator',
};

export const ADMIN_SIDEBAR_NAV_ITEMS: AdminNavItem[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    href: '/admin',
    implementedRoute: true,
  },
  {
    id: 'categories',
    label: 'Categories',
    href: '/admin/categories',
    badge: 'New',
    implementedRoute: true,
  },
  {
    id: 'learning-paths',
    label: 'Learning Paths',
    href: '/admin/learning-paths',
    badge: 'New',
    implementedRoute: true,
  },
  {
    id: 'subjects',
    label: 'Subjects',
    href: '/admin/subjects',
    implementedRoute: true,
  },
  {
    id: 'lessons',
    label: 'Lessons',
    href: '/admin/lessons',
    implementedRoute: true,
  },
  {
    id: 'questions',
    label: 'Practice Questions',
    href: '/admin/questions',
    implementedRoute: true,
  },
  {
    id: 'interviews',
    label: 'Interview Questions',
    href: '/admin/interviews',
    implementedRoute: true,
  },
  {
    id: 'import',
    label: 'Import Content',
    href: '/admin/import',
    implementedRoute: true,
  },
  {
    id: 'review',
    label: 'Review & Publish',
    href: '/admin/review',
    implementedRoute: true,
  },
  {
    id: 'settings',
    label: 'Settings',
    href: '/admin/settings',
    implementedRoute: true,
  },
];

export const ADMIN_NOTIFICATIONS_MOCK: AdminNotification[] = [
  {
    id: 'notif-category-created',
    title: 'New category added',
    description: 'Category "College Student" and Learning Path "B.Tech CSE" are ready for subject mapping.',
    timeAgo: '2h ago',
    unread: true,
  },
  {
    id: 'notif-review-pending',
    title: '15 items pending review',
    description: 'Draft lessons and imported practice questions are waiting in Review & Publish.',
    timeAgo: '5h ago',
    unread: true,
  },
  {
    id: 'notif-import-js',
    title: 'Practice questions imported',
    description: '10 practice questions were added to "JavaScript" as Draft records.',
    timeAgo: '8h ago',
    unread: false,
  },
];

export const ADMIN_DASHBOARD_MOCK_DATA: AdminDashboardData = {
  profile: ADMIN_PROFILE,
  notifications: ADMIN_NOTIFICATIONS_MOCK,
  welcome: {
    heading: 'Welcome back, Admin!',
    description:
      'Manage categories, learning paths, subjects and all learning content from a single place.',
    backgroundImage: '/images/admin-welcome-bg.png',
  },
  metrics: [
    {
      id: 'categories',
      value: 4,
      label: 'Categories',
      href: '/admin/categories',
      tone: 'brand',
    },
    {
      id: 'learning-paths',
      value: 12,
      label: 'Learning Paths',
      href: '/admin/learning-paths',
      tone: 'success',
    },
    {
      id: 'subjects',
      value: 24,
      label: 'Subjects',
      href: '/admin/subjects',
      tone: 'secondary',
    },
    {
      id: 'lessons',
      value: 180,
      label: 'Lessons',
      href: '/admin/lessons',
      tone: 'warning',
    },
    {
      id: 'questions',
      value: 850,
      label: 'Questions',
      href: '/admin/questions',
      tone: 'info',
    },
    {
      id: 'pending-review',
      value: 15,
      label: 'Pending Review',
      href: '/admin/review',
      tone: 'error',
    },
  ],
  quickActions: [
    {
      id: 'add-category',
      label: 'Add Category',
      href: '/admin/categories/new',
    },
    {
      id: 'add-learning-path',
      label: 'Add Learning Path',
      href: '/admin/learning-paths/new',
    },
    {
      id: 'add-subject',
      label: 'Add Subject',
      href: '/admin/subjects/new',
    },
    {
      id: 'add-lesson',
      label: 'Add Lesson',
      href: '/admin/lessons/new',
    },
    {
      id: 'add-question',
      label: 'Add Question',
      href: '/admin/questions/new',
    },
    {
      id: 'import-content',
      label: 'Import Content',
      href: '/admin/import',
    },
  ],
  contentStatusItems: [
    {
      key: 'published',
      label: 'Published',
      count: 820,
      href: '/admin/review?status=published',
    },
    {
      key: 'draft',
      label: 'Draft',
      count: 120,
      href: '/admin/review?status=draft',
    },
    {
      key: 'in-review',
      label: 'In Review',
      count: 15,
      href: '/admin/review?status=in-review',
    },
    {
      key: 'archived',
      label: 'Archived',
      count: 90,
      href: '/admin/review?status=archived',
    },
  ],
  recentActivity: [
    {
      id: 'act-1',
      title: 'Category "College Student" created',
      timeAgo: '2 hours ago',
      kind: 'category',
      href: '/admin/categories',
    },
    {
      id: 'act-2',
      title: 'Learning Path "B.Tech CSE" added',
      timeAgo: '3 hours ago',
      kind: 'learning-path',
      href: '/admin/learning-paths',
    },
    {
      id: 'act-3',
      title: 'Subject "Data Structures" created',
      timeAgo: '5 hours ago',
      kind: 'subject',
      href: '/admin/subjects',
    },
    {
      id: 'act-4',
      title: 'Lesson "Arrays in JavaScript" updated',
      timeAgo: '6 hours ago',
      kind: 'lesson',
      href: '/admin/lessons',
    },
    {
      id: 'act-5',
      title: '10 practice questions imported to "JavaScript"',
      timeAgo: '8 hours ago',
      kind: 'import',
      href: '/admin/import/history',
    },
  ],
  catalogDistribution: [
    {
      id: 'categories',
      label: 'Categories',
      count: 4,
      tone: 'brand',
      href: '/admin/categories',
    },
    {
      id: 'learning-paths',
      label: 'Learning Paths',
      count: 12,
      tone: 'secondary',
      href: '/admin/learning-paths',
    },
    {
      id: 'subjects',
      label: 'Subjects',
      count: 24,
      tone: 'info',
      href: '/admin/subjects',
    },
    {
      id: 'lessons',
      label: 'Lessons',
      count: 180,
      tone: 'warning',
      href: '/admin/lessons',
    },
    {
      id: 'questions',
      label: 'Questions',
      count: 850,
      tone: 'success',
      href: '/admin/questions',
    },
  ],
};

export function resolveAdminPageTitle(pathname: string): string {
  if (pathname === '/admin') return 'Dashboard';
  if (pathname.startsWith('/admin/categories')) return 'Categories';
  if (pathname.startsWith('/admin/learning-paths')) return 'Learning Paths';
  if (pathname.startsWith('/admin/subjects')) return 'Subjects';
  if (pathname.startsWith('/admin/lessons')) return 'Lessons';
  if (pathname.startsWith('/admin/questions')) return 'Practice Questions';
  if (pathname.startsWith('/admin/interviews')) return 'Interview Questions';
  if (pathname.startsWith('/admin/import')) return 'Import Content';
  if (pathname.startsWith('/admin/review')) return 'Review & Publish';
  if (pathname.startsWith('/admin/settings')) return 'Settings';
  return 'Admin Panel';
}
