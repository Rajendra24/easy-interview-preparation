import {LEARN_MOCK_DATA} from '@/data/learn';
import type {LearnPageData} from '@/types/learn';

/**
 * Static repository/service contract for Learn page curriculum and progress data.
 * Replace with authenticated API / database queries during backend integration.
 */
export function getLearnPageData(): LearnPageData {
  return LEARN_MOCK_DATA;
}
