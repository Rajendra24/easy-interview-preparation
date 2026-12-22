import type {Metadata} from 'next';
import {DashboardView} from '@/components/dashboard/DashboardView';
import {IS_MOCK_DATA} from '@/config/dataSource';
import {getDashboardData} from '@/services/dashboardService';

export const metadata: Metadata = {
  title: 'Dashboard | Easy Interview Preparation',
  description:
    'Track your JavaScript Beginner learning progress, practice test stats, streak, and upcoming assessments.',
};

export default function DashboardPage() {
  const isMockData = IS_MOCK_DATA;
  const data = getDashboardData(isMockData);
  return <DashboardView data={data} isMockData={isMockData} />;
}
