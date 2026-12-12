import {REVISION_MOCK_DATA} from '@/data/revision';
import type {RevisionPageData} from '@/types/revision';

/**
 * Static repository/service contract for Quick Revision & Weak Areas data.
 * Replace with authenticated API / database queries during backend integration.
 */
export function getRevisionPageData(): RevisionPageData {
  return REVISION_MOCK_DATA;
}
