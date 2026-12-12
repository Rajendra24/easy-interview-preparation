import {PROFILE_MOCK_DATA} from '@/data/profile';
import type {ProfilePageData} from '@/types/profile';

/**
 * Static repository/service contract for User Profile data.
 * Replace with authenticated API / database queries during backend integration.
 */
export function getProfilePageData(): ProfilePageData {
  return PROFILE_MOCK_DATA;
}
