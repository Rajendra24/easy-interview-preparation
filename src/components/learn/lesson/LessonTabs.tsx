'use client';

import type {ReactNode} from 'react';
import {
  BookOpen,
  Bot,
  Code2,
  FileText,
  MessageSquare,
  Target,
} from 'lucide-react';
import type {LessonTabId} from '@/types/lesson';

interface LessonTabsProps {
  activeTab: LessonTabId;
  onSelectTab: (tab: LessonTabId) => void;
}

const LESSON_TABS: {
  id: LessonTabId;
  label: string;
  icon: ReactNode;
  hideOnWideDesktop?: boolean;
}[] = [
  {
    id: 'learn',
    label: 'Learn',
    icon: <BookOpen className="h-4 w-4" strokeWidth={1.85} />,
  },
  {
    id: 'examples',
    label: 'Examples',
    icon: <Code2 className="h-4 w-4" strokeWidth={1.85} />,
  },
  {
    id: 'practice',
    label: 'Practice',
    icon: <Target className="h-4 w-4" strokeWidth={1.85} />,
  },
  {
    id: 'notes',
    label: 'Notes',
    icon: <FileText className="h-4 w-4" strokeWidth={1.85} />,
  },
  {
    id: 'qa',
    label: 'Q&A',
    icon: <MessageSquare className="h-4 w-4" strokeWidth={1.85} />,
  },
  {
    id: 'ask-ai',
    label: 'Ask AI',
    icon: <Bot className="h-4 w-4" strokeWidth={1.85} />,
    hideOnWideDesktop: true,
  },
];

export function LessonTabs({activeTab, onSelectTab}: LessonTabsProps) {
  return (
    <div
      role="tablist"
      aria-label="Lesson section tabs"
      className="flex items-center gap-1 overflow-x-auto border-b border-border px-card-mobile pt-2 sm:px-card-tablet lg:px-card-desktop"
    >
      {LESSON_TABS.map((tab) => {
        const isActive = tab.id === activeTab;

        return (
          <button
            key={tab.id}
            id={`lesson-tab-${tab.id}`}
            type="button"
            role="tab"
            aria-selected={isActive}
            aria-controls={`lesson-panel-${tab.id}`}
            onClick={() => onSelectTab(tab.id)}
            className={[
              'relative inline-flex min-h-control shrink-0 items-center gap-2 rounded-t-control px-3.5 py-2.5 type-small font-semibold whitespace-nowrap transition-colors duration-200 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus',
              tab.hideOnWideDesktop ? 'xl:hidden' : '',
              isActive
                ? 'bg-brand-soft/60 text-brand'
                : 'text-ink-secondary hover:bg-subtle/60 hover:text-ink',
            ].join(' ')}
          >
            <span aria-hidden="true">{tab.icon}</span>
            <span>{tab.label}</span>
            {isActive && (
              <span
                aria-hidden="true"
                className="absolute inset-x-2 bottom-0 h-0.5 rounded-pill bg-brand"
              />
            )}
          </button>
        );
      })}
    </div>
  );
}
