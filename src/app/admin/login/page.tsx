import type {Metadata} from 'next';
import {AdminLoginCard} from '@/components/admin/AdminLoginCard';

export const metadata: Metadata = {
  title: 'Admin Login | Easy Interview Preparation',
  description: 'Sign in to manage content and the Easy Interview Preparation platform.',
};

export default function AdminLoginPage() {
  return <AdminLoginCard />;
}
