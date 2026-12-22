import type {Metadata} from 'next';
import {AdminReviewView} from '@/components/admin/review/AdminReviewView';
import {ADMIN_REVIEW_QUEUE_MOCK_DATA} from '@/data/adminReview';

export const metadata: Metadata = {
  title: 'Review Queue — Easy Interview Preparation Admin',
  description:
    'Review, approve, and manage submitted learning content in the Easy Interview Preparation Admin Panel.',
};

export default function AdminReviewQueuePage() {
  return <AdminReviewView initialRecords={ADMIN_REVIEW_QUEUE_MOCK_DATA} />;
}
