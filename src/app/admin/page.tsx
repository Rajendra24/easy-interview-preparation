import type {Metadata} from 'next';
import {AdminDashboardView} from '@/components/admin/AdminDashboardView';
import {ADMIN_DASHBOARD_MOCK_DATA} from '@/data/adminDashboard';

export const metadata: Metadata = {
  title: 'Admin Dashboard | Easy Interview Preparation',
  description:
    'Manage learning subjects, lessons, practice questions, interview Q&As, and editorial publishing.',
};

export default function AdminDashboardPage() {
  return <AdminDashboardView data={ADMIN_DASHBOARD_MOCK_DATA} />;
}
