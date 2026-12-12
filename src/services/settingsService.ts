import {SETTINGS_MOCK_DATA} from '@/data/settings';
import type {SettingsPageData} from '@/types/settings';

/**
 * Service abstraction for Settings Page data.
 * Replace with authenticated API / database queries in a future backend phase.
 */
export function getSettingsPageData(): SettingsPageData {
  return SETTINGS_MOCK_DATA;
}
