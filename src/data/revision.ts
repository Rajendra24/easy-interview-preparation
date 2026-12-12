import {DASHBOARD_MOCK_DATA} from '@/data/dashboard';
import {APP_SIDEBAR_NAV_ITEMS} from '@/data/navigation';
import type {
  QuickRevisionToolItem,
  RevisionBannerPillar,
  RevisionPageData,
  RevisionResourceItem,
  RevisionTopicItem,
  WeakAreaItem,
} from '@/types/revision';

export const REVISION_BANNER_PILLARS: RevisionBannerPillar[] = [
  {id: 'rev-quick', label: 'Quick Revision', icon: 'quick'},
  {id: 'rev-weak', label: 'Focus on Weak Areas', icon: 'weak'},
  {id: 'rev-perf', label: 'Better Performance', icon: 'performance'},
];

export const WEAK_AREAS_LIST: WeakAreaItem[] = [
  {
    id: 'weak-async-js',
    badgeText: 'JS',
    title: 'Async JavaScript',
    subtitle: 'Promises, async/await, error handling',
    scorePercent: 42,
    severity: 'critical',
    tone: 'warning',
  },
  {
    id: 'weak-closures',
    badgeText: '{ }',
    title: 'Closures',
    subtitle: 'Scope, lexical environment, use cases',
    scorePercent: 50,
    severity: 'moderate',
    tone: 'accent',
  },
  {
    id: 'weak-hof',
    badgeText: 'f()',
    title: 'Higher Order Functions',
    subtitle: 'map, filter, reduce, callbacks',
    scorePercent: 56,
    severity: 'moderate',
    tone: 'info',
  },
  {
    id: 'weak-error-handling',
    badgeText: 'try',
    title: 'Error Handling',
    subtitle: 'try-catch, finally, custom Error patterns',
    scorePercent: 58,
    severity: 'moderate',
    tone: 'secondary',
  },
];

export const QUICK_REVISION_TOOLS: QuickRevisionToolItem[] = [
  {
    id: 'topic-summaries',
    title: 'Topic Summaries',
    subtitle: 'Key points and notes',
    available: true,
    tone: 'brand',
  },
  {
    id: 'cheat-sheets',
    title: 'Cheat Sheets',
    subtitle: 'One-page quick revision',
    available: true,
    tone: 'secondary',
  },
  {
    id: 'flashcards',
    title: 'Flashcards',
    subtitle: 'Quick Q&A for recall',
    available: true,
    tone: 'warning',
  },
  {
    id: 'revision-videos',
    title: 'Revision Videos',
    subtitle: 'Short concept videos',
    available: false,
    badgeText: 'Coming Soon',
    tone: 'info',
  },
];

export const REVISION_TOPICS_LIST: RevisionTopicItem[] = [
  {
    id: 'rev-js-basics',
    title: 'JavaScript Basics',
    status: 'revised',
    icon: 'js',
    tone: 'warning',
    summaryNote: 'Execution basics, syntax rules, and console debugging.',
  },
  {
    id: 'rev-async-js',
    title: 'Async JavaScript',
    status: 'need-focus',
    icon: 'async',
    tone: 'secondary',
    summaryNote: 'Callbacks, Promise states, async/await error flows.',
  },
  {
    id: 'rev-functions-scope',
    title: 'Functions & Scope',
    status: 'revised',
    icon: 'function',
    tone: 'info',
    summaryNote: 'Function declarations, hoisting, closures, and lexical scope.',
  },
  {
    id: 'rev-es6-features',
    title: 'ES6+ Features',
    status: 'not-started',
    icon: 'layers',
    tone: 'brand',
    summaryNote: 'Arrow functions, destructuring, template literals, spread/rest.',
  },
  {
    id: 'rev-objects-arrays',
    title: 'Objects & Arrays',
    status: 'in-progress',
    icon: 'braces',
    tone: 'accent',
    summaryNote: 'map, filter, reduce, Object.keys, and reference copying.',
  },
  {
    id: 'rev-dom-events',
    title: 'DOM & Events',
    status: 'not-started',
    icon: 'dom',
    tone: 'info',
    summaryNote: 'Element selection, event listeners, bubbling, and delegation.',
  },
  {
    id: 'rev-variables-types',
    title: 'Variables & Data Types',
    status: 'revised',
    icon: 'code',
    tone: 'brand',
    summaryNote: 'var vs let vs const, primitive vs reference types, typeof.',
  },
  {
    id: 'rev-operators-conditions',
    title: 'Operators & Conditions',
    status: 'revised',
    icon: 'code',
    tone: 'secondary',
    summaryNote: 'Strict equality (===), truthy/falsy values, short-circuiting.',
  },
  {
    id: 'rev-error-handling',
    title: 'Error Handling',
    status: 'need-focus',
    icon: 'shield',
    tone: 'accent',
    summaryNote: 'try-catch-finally blocks and throwing descriptive errors.',
  },
  {
    id: 'rev-final-recap',
    title: 'Revision & Practice Recap',
    status: 'revised',
    icon: 'layers',
    tone: 'warning',
    summaryNote: 'High-frequency JavaScript Beginner interview recap checklist.',
  },
];

export const REVISION_RESOURCES_LIST: RevisionResourceItem[] = [
  {
    id: 'res-key-concepts',
    title: 'Key Concepts List',
    subtitle: 'Must-know concepts for interviews',
    icon: 'concepts',
    tone: 'warning',
  },
  {
    id: 'res-common-questions',
    title: 'Common Interview Questions',
    subtitle: 'Frequently asked revision questions',
    icon: 'questions',
    tone: 'brand',
  },
  {
    id: 'res-pdf-notes',
    title: 'Revision Notes (PDF)',
    subtitle: 'Concise notes for quick revision',
    icon: 'notes',
    tone: 'info',
  },
];

export const REVISION_MOCK_DATA: RevisionPageData = {
  user: {
    name: DASHBOARD_MOCK_DATA.user.name,
    email: DASHBOARD_MOCK_DATA.user.email,
    initial: DASHBOARD_MOCK_DATA.user.initial,
    roleLabel: DASHBOARD_MOCK_DATA.user.roleLabel,
    preferredLanguage: DASHBOARD_MOCK_DATA.user.preferredLanguage,
  },
  navigation: APP_SIDEBAR_NAV_ITEMS,
  notifications: DASHBOARD_MOCK_DATA.notifications,
  bannerTitle: 'Revise · Practice · Improve',
  bannerSubtitle:
    'Quickly revise key concepts, strengthen weak areas, and be fully prepared for your interview.',
  bannerPillars: REVISION_BANNER_PILLARS,
  stats: {
    totalTopics: 10,
    revisedCount: 6,
    needFocusCount: 3,
    progressPercent: 60,
  },
  weakAreas: WEAK_AREAS_LIST,
  quickTools: QUICK_REVISION_TOOLS,
  continueRevision: {
    id: 'continue-js-basics-revision',
    badgeText: 'JS',
    title: 'JavaScript Basics – Quick Revision',
    subtitle: 'Variables, Data Types, Operators',
    completedTopics: 4,
    totalTopics: 8,
    progressPercent: 50,
  },
  topics: REVISION_TOPICS_LIST,
  resources: REVISION_RESOURCES_LIST,
};
