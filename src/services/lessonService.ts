import {IS_MOCK_DATA} from '@/config/dataSource';
import {LEARN_MOCK_DATA} from '@/data/learn';
import {JAVASCRIPT_BEGINNER_LESSONS} from '@/data/lessons';
import type {DynamicLessonRouteData} from '@/types/lesson';

/**
 * Resolves a dynamic /learn/[subject]/[level]/[section] route into structured lesson data.
 * Returns null when `isMockData` is false (no backend connected yet) or when slugs are invalid.
 */
export function getDynamicLessonRouteData(
  subjectSlug: string,
  levelSlug: string,
  sectionSlug: string,
  isMockData: boolean = IS_MOCK_DATA,
): DynamicLessonRouteData | null {
  if (!isMockData) {
    return null;
  }

  const normalizedSubject = subjectSlug.toLowerCase();
  const normalizedLevel = levelSlug.toLowerCase();
  const normalizedSection = sectionSlug.toLowerCase();

  const subjectOption = LEARN_MOCK_DATA.subjects.find(
    (item) => item.id === normalizedSubject && item.available,
  );
  if (!subjectOption) return null;

  const levelOption = LEARN_MOCK_DATA.levels.find(
    (item) => item.id === normalizedLevel && item.available,
  );
  if (!levelOption) return null;

  const sections = LEARN_MOCK_DATA.sections;
  const currentIndex = sections.findIndex(
    (item) => item.id === normalizedSection,
  );
  if (currentIndex === -1) return null;

  const currentSection = sections[currentIndex];
  const content = JAVASCRIPT_BEGINNER_LESSONS[currentSection.id];
  if (!content || !LEARN_MOCK_DATA.subject) return null;

  return {
    subjectSlug: subjectOption.id,
    subjectName: subjectOption.name,
    levelSlug: levelOption.id,
    levelLabel: levelOption.label,
    sectionSlug: currentSection.id,
    subjectOverview: LEARN_MOCK_DATA.subject,
    allSections: sections,
    currentSection,
    prevSection: currentIndex > 0 ? sections[currentIndex - 1] : null,
    nextSection:
      currentIndex < sections.length - 1 ? sections[currentIndex + 1] : null,
    content,
    defaultLanguage: 'english',
  };
}

/**
 * Generates static params for all currently available MVP v1 lesson sections.
 */
export function getAvailableLessonParams() {
  return LEARN_MOCK_DATA.sections.map((section) => ({
    subject: 'javascript',
    level: 'beginner',
    section: section.id,
  }));
}
