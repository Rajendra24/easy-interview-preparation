import {PRACTICE_MOCK_DATA} from '@/data/practice';
import {
  PRACTICE_TEST_DEFINITIONS,
  resolvePracticeTestById,
} from '@/data/practiceTestsCatalog';
import type {
  PracticePageData,
  PracticeTestDefinition,
} from '@/types/practice';

/**
 * Static repository/service contract for Practice Tests data.
 * Replace with authenticated API / database queries during backend integration.
 */
export function getPracticePageData(): PracticePageData {
  return PRACTICE_MOCK_DATA;
}

export function getAllPracticeTestDefinitions(): PracticeTestDefinition[] {
  return PRACTICE_TEST_DEFINITIONS;
}

export function getPracticeTestById(
  testId: string,
): PracticeTestDefinition | null {
  return resolvePracticeTestById(testId);
}
