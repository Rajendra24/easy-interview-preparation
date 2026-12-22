import type {Metadata} from 'next';
import {AdminAddCategoryView} from '@/components/admin/categories/AdminAddCategoryView';

export const metadata: Metadata = {
  title: 'Add Category / Subcategory | Admin Panel | Easy Interview Preparation',
  description:
    'Create a new top-level category or add a subcategory under an existing category.',
};

export default function AdminAddCategoryPage() {
  return <AdminAddCategoryView />;
}
