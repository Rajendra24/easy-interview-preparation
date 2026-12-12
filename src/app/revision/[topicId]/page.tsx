import Link from 'next/link';
import {Suspense} from 'react';
import type {Metadata} from 'next';
import {AlertCircle, ArrowLeft} from 'lucide-react';
import {RevisionBreadcrumb} from '@/components/revision/shared/RevisionBreadcrumb';
import {TopicRevisionWorkspace} from '@/components/revision/topic/TopicRevisionWorkspace';
import {
  getRevisionTopicBySlug,
  REVISION_TOPICS_DETAILS,
} from '@/data/revisionTopicsContent';

interface TopicRevisionPageProps {
  params: Promise<{topicId: string}>;
}

export async function generateMetadata({
  params,
}: TopicRevisionPageProps): Promise<Metadata> {
  const {topicId} = await params;
  const topic = getRevisionTopicBySlug(topicId);

  if (!topic) {
    return {
      title: 'Topic Not Found | Quick Revision | Easy Interview Preparation',
    };
  }

  return {
    title: `${topic.title} – Quick Revision | Easy Interview Preparation`,
    description: topic.subtitle,
  };
}

export default async function TopicRevisionPage({
  params,
}: TopicRevisionPageProps) {
  const {topicId} = await params;
  const topic = getRevisionTopicBySlug(topicId);

  if (!topic) {
    return (
      <div className="flex flex-col gap-field-gap">
        <RevisionBreadcrumb
          segments={[
            {label: 'Revision', href: '/revision'},
            {label: 'Topic Not Found'},
          ]}
        />

        <section className="mx-auto flex w-full max-w-2xl flex-col items-center rounded-card border border-border bg-surface p-card-desktop text-center shadow-card">
          <span
            aria-hidden="true"
            className="inline-flex h-12 w-12 items-center justify-center rounded-card-compact border border-warning/30 bg-warning-bg text-warning-text"
          >
            <AlertCircle className="h-6 w-6" strokeWidth={2} />
          </span>
          <h1 className="mt-4 type-h2 text-ink">Revision Topic Not Found</h1>
          <p className="mt-2 type-small text-ink-secondary">
            We couldn&apos;t find a revision topic matching &ldquo;{topicId}
            &rdquo;. Choose one of the available JavaScript Beginner topics below
            or return to the Revision hub.
          </p>

          <div className="mt-5 flex flex-wrap justify-center gap-2">
            {REVISION_TOPICS_DETAILS.slice(0, 4).map((item) => (
              <Link
                key={item.slug}
                href={`/revision/${item.slug}`}
                className="inline-flex min-h-control items-center rounded-control border border-border bg-canvas px-3.5 type-small font-semibold text-ink hover:border-brand/50 hover:bg-subtle transition-colors duration-200"
              >
                {item.title}
              </Link>
            ))}
          </div>

          <div className="mt-6">
            <Link
              href="/revision"
              className="inline-flex min-h-control items-center gap-2 rounded-control bg-brand px-btn-x type-small font-semibold text-brand-foreground hover:bg-brand-hover transition-colors duration-200"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              <span>Back to Revision</span>
            </Link>
          </div>
        </section>
      </div>
    );
  }

  return (
    <Suspense
      fallback={
        <div
          aria-busy="true"
          className="flex flex-col gap-field-gap"
        >
          <div className="h-6 w-56 animate-pulse rounded-control bg-border/60" />
          <div className="h-24 w-full animate-pulse rounded-card border border-border bg-surface" />
          <div className="h-80 w-full animate-pulse rounded-card border border-border bg-surface" />
        </div>
      }
    >
      <TopicRevisionWorkspace
        topic={topic}
        allTopics={REVISION_TOPICS_DETAILS}
      />
    </Suspense>
  );
}
