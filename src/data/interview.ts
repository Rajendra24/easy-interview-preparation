import {DASHBOARD_MOCK_DATA} from '@/data/dashboard';
import {
  DEFAULT_LEARN_USER_CONTEXT,
  LEARN_CATEGORIES,
  LEARN_MOCK_DATA,
  LEARN_PATH_CATALOG,
  LEARN_SUBCATEGORIES,
} from '@/data/learn';
import {APP_SIDEBAR_NAV_ITEMS} from '@/data/navigation';
import type {
  InterviewPageData,
  InterviewPillarItem,
  InterviewQuestionPreview,
  InterviewTopicOption,
  PreparationAreaItem,
  QuickResourceItem,
} from '@/types/interview';

export const INTERVIEW_PILLARS: InterviewPillarItem[] = [
  {id: 'pillar-questions', label: 'Key Questions', icon: 'questions'},
  {id: 'pillar-code', label: 'Code & Explain', icon: 'code'},
  {id: 'pillar-style', label: 'Real Interview Style', icon: 'style'},
];

export const INTERVIEW_TOPICS: InterviewTopicOption[] = [
  {
    id: 'javascript',
    label: 'JavaScript',
    questionCountLabel: '76 Questions',
    available: true,
    tone: 'warning',
  },
  {
    id: 'react',
    label: 'React',
    questionCountLabel: 'Coming Soon',
    available: false,
    badgeText: 'Coming Soon',
    tone: 'info',
  },
  {
    id: 'nodejs',
    label: 'Node.js',
    questionCountLabel: 'Coming Soon',
    available: false,
    badgeText: 'Coming Soon',
    tone: 'secondary',
  },
  {
    id: 'mongodb',
    label: 'MongoDB',
    questionCountLabel: 'Coming Soon',
    available: false,
    badgeText: 'Coming Soon',
    tone: 'success',
  },
  {
    id: 'sql',
    label: 'SQL',
    questionCountLabel: 'Coming Soon',
    available: false,
    badgeText: 'Coming Soon',
    tone: 'brand',
  },
  {
    id: 'more',
    label: 'More',
    questionCountLabel: 'Coming Soon',
    available: false,
    badgeText: 'Coming Soon',
    tone: 'neutral',
  },
];

export const PREPARATION_AREAS: PreparationAreaItem[] = [
  {
    id: 'interview-questions',
    title: 'Interview Questions',
    description: 'Topic-wise real interview questions with detailed answers.',
    hinglishDescription:
      'Topic-wise real interview questions aur detailed answers practice karein.',
    available: true,
    tone: 'brand',
  },
  {
    id: 'coding-practice',
    title: 'Coding Practice',
    description: 'Common coding problems and approach with solutions.',
    hinglishDescription:
      'Common coding problems, step-by-step approach aur solutions solve karein.',
    available: true,
    tone: 'info',
  },
  {
    id: 'system-design',
    title: 'System Design',
    description: 'Basics to advanced design concepts with examples.',
    hinglishDescription:
      'Basics se advanced system design concepts examples ke saath samjhein.',
    available: false,
    badgeText: 'Coming Soon',
    tone: 'secondary',
  },
  {
    id: 'mock-interview',
    title: 'Mock Interview',
    description: 'Timed interview sets and structured readiness walkthroughs.',
    hinglishDescription:
      'Timed interview sets aur structured mock walkthroughs try karein.',
    available: false,
    badgeText: 'Coming Soon',
    tone: 'warning',
  },
];

export const SAMPLE_INTERVIEW_QUESTIONS: InterviewQuestionPreview[] = [
  {
    id: 'iq-hoisting',
    areaId: 'interview-questions',
    question: 'Explain hoisting in JavaScript for var, let, const, and function declarations.',
    topicTag: 'Functions & Scope',
    levelLabel: 'Beginner',
    status: 'practiced',
  },
  {
    id: 'iq-closures',
    areaId: 'interview-questions',
    question: 'What is a closure in JavaScript? Give a practical interview example.',
    topicTag: 'Functions & Scope',
    levelLabel: 'Beginner',
    status: 'in-progress',
  },
  {
    id: 'iq-equality',
    areaId: 'interview-questions',
    question: 'What is the difference between == and === in JavaScript?',
    topicTag: 'Operators & Conditions',
    levelLabel: 'Beginner',
    status: 'practiced',
  },
  {
    id: 'iq-event-loop',
    areaId: 'interview-questions',
    question: 'How do Promises and async/await handle asynchronous operations?',
    topicTag: 'Async JavaScript',
    levelLabel: 'Beginner',
    status: 'not-started',
  },
  {
    id: 'cp-reverse-string',
    areaId: 'coding-practice',
    question: 'Reverse words in a sentence without using built-in reverse() on the whole string.',
    topicTag: 'Arrays & Strings',
    levelLabel: 'Beginner',
    status: 'in-progress',
  },
  {
    id: 'cp-unique-array',
    areaId: 'coding-practice',
    question: 'Remove duplicate values from an array and return the frequency count of each item.',
    topicTag: 'Objects & Arrays',
    levelLabel: 'Beginner',
    status: 'not-started',
  },
];

export const INTERVIEW_QUICK_RESOURCES: QuickResourceItem[] = [
  {
    id: 'res-tips',
    title: 'Interview Tips',
    subtitle: 'Key strategies to crack interviews',
    icon: 'tips',
    tone: 'brand',
  },
  {
    id: 'res-patterns',
    title: 'Common Patterns',
    subtitle: 'Frequently asked patterns & approaches',
    icon: 'patterns',
    tone: 'warning',
  },
  {
    id: 'res-cheatsheets',
    title: 'Cheat Sheets',
    subtitle: 'Quick revision notes (PDF)',
    icon: 'cheatsheet',
    tone: 'info',
  },
];

export const INTERVIEW_MOCK_DATA: InterviewPageData = {
  user: {
    name: DASHBOARD_MOCK_DATA.user.name,
    email: DASHBOARD_MOCK_DATA.user.email,
    initial: DASHBOARD_MOCK_DATA.user.initial,
    roleLabel: DASHBOARD_MOCK_DATA.user.roleLabel,
    preferredLanguage: DASHBOARD_MOCK_DATA.user.preferredLanguage,
  },
  navigation: APP_SIDEBAR_NAV_ITEMS,
  notifications: DASHBOARD_MOCK_DATA.notifications,
  bannerTitle: 'Complete Interview Readiness',
  bannerSubtitle:
    'Practice real interview questions, learn key concepts, and build confidence for your next interview.',
  pillars: INTERVIEW_PILLARS,
  topics: INTERVIEW_TOPICS,
  preparationAreas: PREPARATION_AREAS,
  sampleQuestions: SAMPLE_INTERVIEW_QUESTIONS,
  continuePreparation: {
    id: 'continue-js-interview-questions',
    badgeText: 'JS',
    title: 'JavaScript – Interview Questions',
    subtitle: 'Functions & Scope · Intermediate',
    completedCount: 4,
    totalCount: 10,
    progressPercent: 40,
  },
  progress: {
    overallPercent: 42,
    topicsCompleted: 3,
    totalTopics: 10,
    questionsPracticed: 32,
    totalQuestions: 76,
    interviewSetsCompleted: 2,
  },
  quickResources: INTERVIEW_QUICK_RESOURCES,
  categoriesMaster: LEARN_CATEGORIES,
  subcategoriesMaster: LEARN_SUBCATEGORIES,
  learningPaths: LEARN_PATH_CATALOG,
  subjectCatalog: LEARN_MOCK_DATA.subjectCatalog ?? {},
  userContext: DEFAULT_LEARN_USER_CONTEXT,
  defaultLanguage: 'english',
};
