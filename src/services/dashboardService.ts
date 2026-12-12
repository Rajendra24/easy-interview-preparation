import {DASHBOARD_MOCK_DATA} from '@/data/dashboard';
import type {DashboardData} from '@/types/dashboard';

/**
 * Static repository/service contract for Dashboard data.
 * Replace with authenticated API / database queries during backend integration.
 */
export function getDashboardData(): DashboardData {
  return DASHBOARD_MOCK_DATA;
}
