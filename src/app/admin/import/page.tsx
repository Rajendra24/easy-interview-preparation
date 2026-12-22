import type {Metadata} from 'next';
import {AdminImportView} from '@/components/admin/import/AdminImportView';

export const metadata: Metadata = {
  title: 'Import Content — Easy Interview Preparation Admin',
  description:
    'Upload, validate, and preview bulk Lessons, Practice Questions, or Interview Questions from CSV, XLSX, or JSON files before importing.',
};

export default function AdminImportContentPage() {
  return <AdminImportView />;
}
