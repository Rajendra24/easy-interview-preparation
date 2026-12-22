import type {Metadata} from 'next';
import {AdminImportHistoryView} from '@/components/admin/import-history/AdminImportHistoryView';
import {ADMIN_IMPORT_HISTORY_MOCK_DATA} from '@/data/adminImportHistory';

export const metadata: Metadata = {
  title: 'Import History — Easy Interview Preparation Admin',
  description:
    'Track previous bulk content imports, filter outcomes, inspect validation summaries, and troubleshoot issues in the Easy Interview Preparation Admin Panel.',
};

export default function AdminImportHistoryPage() {
  return (
    <AdminImportHistoryView initialRecords={ADMIN_IMPORT_HISTORY_MOCK_DATA} />
  );
}
