import type {Metadata} from 'next';
import {AdminAddSubjectView} from '@/components/admin/subjects/AdminAddSubjectView';

export const metadata: Metadata = {
  title: 'Add Subject | Easy Interview Preparation Admin',
  description:
    'Create a reusable subject and assign it to multiple learning paths in Easy Interview Preparation.',
};

export default function AdminAddSubjectPage() {
  return <AdminAddSubjectView />;
}
