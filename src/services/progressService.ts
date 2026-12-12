import {PROGRESS_MOCK_DATA} from '@/data/progress';
import type {ProgressPageData} from '@/types/progress';

/**
 * Static repository/service contract for Progress & Performance data.
 * Replace with authenticated API / database queries during backend integration.
 */
export function getProgressPageData(): ProgressPageData {
  return PROGRESS_MOCK_DATA;
}
