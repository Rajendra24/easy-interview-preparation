'use client';

import Link from 'next/link';
import {ArrowRight, Star} from 'lucide-react';
import {DashboardCard} from '@/components/ui/DashboardCard';
import {EmptyStateCard} from '@/components/ui/EmptyStateCard';
import type {DashboardTone, RecommendedTopicItem} from '@/types/dashboard';

const TOPIC_BADGE: Record<DashboardTone, string> = {
  brand: 'bg-brand-soft text-brand border-brand/25',
  secondary: 'bg-secondary-soft text-brand-secondary-text border-brand-secondary/30',
  accent: 'bg-accent-soft text-brand-accent-text border-brand-accent/25',
  info: 'bg-info-bg text-info-text border-info/25',
};

interface RecommendedTopicsCardProps {
  topics: RecommendedTopicItem[];
  searchQuery: string;
  viewAllHref?: string;
}

export function RecommendedTopicsCard({
  topics,
  searchQuery,
  viewAllHref = '/learn',
}: RecommendedTopicsCardProps) {
  const hasSearch = searchQuery.trim().length > 0;

  return (
    <DashboardCard
      id="recommended-topics"
      title="Recommended for You"
      icon={
        <Star
          className="h-icon-md w-icon-md text-warning fill-warning"
          strokeWidth={1.75}
        />
      }
      headerAction={
        topics.length > 0 ? (
          <Link
            href={viewAllHref}
            className="inline-flex items-center gap-1 rounded-sm type-small font-semibold text-brand hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
          >
            <span>View All</span>
            <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </Link>
        ) : undefined
      }
      className="scroll-mt-20"
    >
      {topics.length === 0 ? (
        hasSearch ? (
          <div className="rounded-card-compact border border-border bg-canvas/70 p-5 text-center">
            <p className="type-small text-ink-secondary">
              No recommended topics match &ldquo;{searchQuery}&rdquo;.
            </p>
          </div>
        ) : (
          <EmptyStateCard
            icon={<Star className="h-icon-md w-icon-md" strokeWidth={1.75} />}
            title="Explore your subjects to discover learning content."
            description="Recommendations update from your learning progress and practice activity."
            actionLabel="Explore Learn"
            actionHref={viewAllHref}
          />
        )
      ) : (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
          {topics.map((topic) => {
            if (topic.available === false) {
              return (
                <div
                  key={topic.id}
                  aria-disabled="true"
                  className="flex flex-col items-start rounded-card-compact border border-border bg-canvas/50 p-4 text-left opacity-70 cursor-not-allowed"
                >
                  <div className="flex w-full items-center justify-between gap-2">
                    <span
                      className={`inline-flex h-10 min-w-10 items-center justify-center rounded-control border px-2 font-mono type-caption font-bold ${TOPIC_BADGE[topic.tone]}`}
                    >
                      {topic.codeLabel}
                    </span>
                    <span className="rounded-control bg-warning-bg px-2 py-0.5 type-caption font-semibold text-warning-text">
                      Coming Soon
                    </span>
                  </div>

                  <h3 className="mt-3 type-small font-semibold text-ink">{topic.title}</h3>
                  <p className="mt-1 type-caption text-ink-secondary">{topic.description}</p>
                </div>
              );
            }

            return (
              <Link
                key={topic.id}
                href={topic.href || '/learn'}
                className="flex flex-col items-start rounded-card-compact border border-border bg-canvas/70 p-4 text-left transition-colors duration-200 ease-out hover:border-brand/50 hover:bg-subtle/60 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span
                    className={`inline-flex h-10 min-w-10 items-center justify-center rounded-control border px-2 font-mono type-caption font-bold ${TOPIC_BADGE[topic.tone]}`}
                  >
                    {topic.codeLabel}
                  </span>
                  <span className="type-caption text-ink-muted">{topic.sectionLabel}</span>
                </div>

                <h3 className="mt-3 type-small font-semibold text-ink">{topic.title}</h3>
                <p className="mt-1 type-caption text-ink-secondary">{topic.description}</p>
              </Link>
            );
          })}
        </div>
      )}
    </DashboardCard>
  );
}
