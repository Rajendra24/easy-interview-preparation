import type {
  CurriculumSectionItem,
  LearningLanguage,
  LearningLevelId,
  LearnSubjectId,
  SubjectOverviewData,
} from '@/types/learn';

export type LessonTabId =
  | 'learn'
  | 'examples'
  | 'practice'
  | 'notes'
  | 'qa'
  | 'ask-ai';

export interface LessonCodeExample {
  id: string;
  title: string;
  language: string;
  code: string;
  output: string;
  explanation: string;
  hinglishExplanation?: string;
}

export interface LessonTopicItem {
  id: string;
  order: number;
  title: string;
  shortDescription: string;
  summary: string;
  hinglishSummary: string;
  keyPoints: string[];
  hinglishKeyPoints?: string[];
  example: LessonCodeExample;
  completedByDefault: boolean;
  aiSuggestions: string[];
}

export interface LessonPracticeQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface LessonQaItem {
  id: string;
  question: string;
  answer: string;
  codeSnippet?: string;
}

export interface SectionLessonContent {
  sectionId: string;
  topics: LessonTopicItem[];
  extraExamples: LessonCodeExample[];
  practiceQuestions: LessonPracticeQuestion[];
  quickNotes: string[];
  interviewQa: LessonQaItem[];
}

export interface DynamicLessonRouteData {
  subjectSlug: LearnSubjectId;
  subjectName: string;
  levelSlug: LearningLevelId;
  levelLabel: string;
  sectionSlug: string;
  subjectOverview: SubjectOverviewData;
  allSections: CurriculumSectionItem[];
  currentSection: CurriculumSectionItem;
  prevSection: CurriculumSectionItem | null;
  nextSection: CurriculumSectionItem | null;
  content: SectionLessonContent;
  defaultLanguage: LearningLanguage;
}
