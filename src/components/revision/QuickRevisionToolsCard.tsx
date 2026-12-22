'use client';

import {
  BookOpen,
  ChevronRight,
  Copy,
  Layers,
  PlaySquare,
  Zap,
} from 'lucide-react';
import {DashboardCard} from '@/components/ui/DashboardCard';
import {EmptyStateCard} from '@/components/ui/EmptyStateCard';
import type {LearningLanguage} from '@/types/learn';
import type {QuickRevisionToolItem, RevisionToolId} from '@/types/revision';

interface QuickRevisionToolsCardProps {
  tools: QuickRevisionToolItem[];
  language?: LearningLanguage;
  onSelectTool: (tool: QuickRevisionToolItem) => void;
}

const TOOL_ICONS: Record<RevisionToolId, typeof BookOpen> = {
  'topic-summaries': BookOpen,
  'cheat-sheets': Layers,
  flashcards: Copy,
  'revision-videos': PlaySquare,
};

const TOOL_TONES: Record<QuickRevisionToolItem['tone'], string> = {
  brand: 'bg-brand-soft text-brand',
  secondary: 'bg-secondary-soft text-brand-secondary-text',
  warning: 'bg-warning-soft text-warning-text',
  info: 'bg-info-bg text-info-text',
};

export function QuickRevisionToolsCard({
  tools,
  language = 'english',
  onSelectTool,
}: QuickRevisionToolsCardProps) {
  return (
    <DashboardCard
      title="Quick Revision"
      icon={<Zap className="h-icon-md w-icon-md text-warning-text" strokeWidth={1.75} />}
    >
      {tools.length === 0 ? (
        <EmptyStateCard
          icon={<Zap className="h-icon-md w-icon-md" strokeWidth={1.75} />}
          title="No quick revision tools available"
          description="Topic summaries, cheat sheets, and flashcards will appear here once content is loaded."
        />
      ) : (
        <>
          <p className="-mt-2 mb-4 type-caption text-ink-secondary">
            {language === 'hinglish'
              ? 'Important topics ke liye short aur focused revision.'
              : 'Short & focused revision for important topics.'}
          </p>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {tools.map((tool) => {
              const Icon = TOOL_ICONS[tool.id];

              return (
                <button
                  key={tool.id}
                  type="button"
                  onClick={() => onSelectTool(tool)}
                  className="flex min-h-control w-full items-center justify-between gap-3 rounded-card-compact border border-border bg-canvas/50 p-3.5 text-left transition-colors duration-200 ease-out hover:border-brand/40 hover:bg-subtle/60 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      aria-hidden="true"
                      className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-control ${TOOL_TONES[tool.tone]}`}
                    >
                      <Icon className="h-icon-md w-icon-md" strokeWidth={1.75} />
                    </span>

                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <p className="type-small font-semibold text-ink">
                          {tool.title}
                        </p>
                        {!tool.available && (
                          <span className="inline-flex items-center rounded-control bg-warning-bg px-2 py-0.5 type-caption font-semibold text-warning-text whitespace-nowrap">
                            {tool.badgeText ?? 'Coming Soon'}
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 type-caption text-ink-secondary">
                        {tool.subtitle}
                      </p>
                    </div>
                  </div>

                  <ChevronRight
                    className="h-4 w-4 shrink-0 text-ink-muted"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>
        </>
      )}
    </DashboardCard>
  );
}
