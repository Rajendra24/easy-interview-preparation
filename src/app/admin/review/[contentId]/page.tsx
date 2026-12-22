import type {Metadata} from 'next';
import {AdminReviewDetailView} from '@/components/admin/review/details/AdminReviewDetailView';

interface AdminReviewDetailPageProps {
  params: Promise<{contentId: string}>;
}

export async function generateMetadata({
  params,
}: AdminReviewDetailPageProps): Promise<Metadata> {
  const {contentId} = await params;
  const decodedId = decodeURIComponent(contentId);

  return {
    title: `Review ${decodedId} — Easy Interview Preparation Admin`,
    description: `Inspect submitted content, verification checklist, and review workflow actions for ${decodedId} in the Easy Interview Preparation Admin Panel.`,
  };
}

export default async function AdminReviewDetailPage({
  params,
}: AdminReviewDetailPageProps) {
  const {contentId} = await params;
  const decodedId = decodeURIComponent(contentId);

  return <AdminReviewDetailView contentId={decodedId} />;
}
