import type {Metadata} from 'next';
import {AdminCategoriesView} from '@/components/admin/categories/AdminCategoriesView';
import {
  ADMIN_CATEGORIES_CATALOG_MOCK_TOTALS,
  ADMIN_CATEGORIES_MOCK_DATA,
} from '@/data/adminCategories';

export const metadata: Metadata = {
  title: 'Categories | Admin Panel | Easy Interview Preparation',
  description:
    'Manage content categories and their subcategories across the Easy Interview Preparation catalog.',
};

export default function AdminCategoriesPage() {
  return (
    <AdminCategoriesView
      initialCategories={ADMIN_CATEGORIES_MOCK_DATA}
      catalogTotals={ADMIN_CATEGORIES_CATALOG_MOCK_TOTALS}
    />
  );
}
