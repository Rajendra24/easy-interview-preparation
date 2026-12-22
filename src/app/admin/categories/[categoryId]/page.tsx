import type {Metadata} from 'next';
import {AdminEditCategoryView} from '@/components/admin/categories/AdminEditCategoryView';
import {getAdminCategoryRecordById} from '@/data/adminCategoryForm';

interface AdminEditCategoryPageProps {
  params: Promise<{categoryId: string}>;
}

export async function generateMetadata({
  params,
}: AdminEditCategoryPageProps): Promise<Metadata> {
  const {categoryId} = await params;
  const record = getAdminCategoryRecordById(categoryId);

  if (!record) {
    return {
      title: 'Category Not Found | Admin Panel — Easy Interview Preparation',
      description: 'The requested category or subcategory could not be found.',
    };
  }

  return {
    title: `Edit ${record.name} | Admin Panel — Easy Interview Preparation`,
    description: `Update details for ${record.name} in the Easy Interview Preparation catalog.`,
  };
}

export default async function AdminEditCategoryPage({
  params,
}: AdminEditCategoryPageProps) {
  const {categoryId} = await params;
  const record = getAdminCategoryRecordById(categoryId);

  return <AdminEditCategoryView record={record} requestedId={categoryId} />;
}
