import type {Metadata} from 'next';
import {DashboardView} from '@/components/dashboard/DashboardView';
import {getDashboardData} from '@/services/dashboardService';

export const metadata: Metadata = {
  title: 'Dashboard | Easy Interview Preparation',
  description:
    'Track your JavaScript Beginner learning progress, practice test stats, streak, and upcoming assessments.',
};

export default function DashboardPage() {
  const data = getDashboardData();
  return <DashboardView data={data} />;
}
