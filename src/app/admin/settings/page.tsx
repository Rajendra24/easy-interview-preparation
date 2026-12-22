import type {Metadata} from 'next';
import {AdminSettingsView} from '@/components/admin/settings/AdminSettingsView';

export const metadata: Metadata = {
  title: 'Admin Settings — Easy Interview Preparation Admin',
  description:
    'Manage admin profile, platform preferences, notifications, content review settings, and appearance in the Easy Interview Preparation Admin Panel.',
};

export default function AdminSettingsPage() {
  return <AdminSettingsView />;
}
