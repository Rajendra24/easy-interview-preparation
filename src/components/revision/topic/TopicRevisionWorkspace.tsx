'use client';

import Link from 'next/link';
import {useSearchParams} from 'next/navigation';
import {useEffect, useMemo, useState} from 'react';
import {
  Bookmark,
  BookOpen,
  Check,
  ChevronRight,
  Code2,
  FileDown,
  HelpCircle,
  Layers,
  LayoutGrid,
  Lightbulb,
  NotebookPen,
  Play,
  X,
  Zap,
} from 'lucide-react';
import {AlertBanner} from '@/components/ui/AlertBanner';
import {Button} from '@/components/ui/Button';
import {EmptyStateCard} from '@/components/ui/EmptyStateCard';
import {
  getAllTopicRevisionProgress,
  getTopicRevisionProgress,
  markTopicTabVisited,
  saveTopicRevisionProgress,
  setLastActiveRevisionTopicSlugForSubject,
} from '@/lib/revisionStorage';
import type {
  RevisionTopicDetail,
  RevisionTopicStatus,
  TopicRevisionProgressRecord,
  TopicRevisionTabId,
} from '@/types/revision';
import {RevisionBreadcrumb} from '../shared/RevisionBreadcrumb';
import {RevisionProgress} from '../shared/RevisionProgress';
import {RevisionStatusBadge} from '../shared/RevisionStatusBadge';
import {TopicNavigator} from '../shared/TopicNavigator';
import {CodeExample} from './CodeExample';
import {FlashcardViewer} from './FlashcardViewer';
import {InterviewQACard} from './InterviewQACard';
import {KeyConcepts} from './KeyConcepts';
import {TopicNavigation} from './TopicNavigation';
import {TopicSummary} from './TopicSummary';

interface TopicRevisionWorkspaceProps {
  topic: RevisionTopicDetail;
  allTopics: RevisionTopicDetail[];
  learningPathId?: string;
  adminSubjectId?: string;
}

function parseTabParam(raw: string | null): TopicRevisionTabId {
  if (
    raw === 'summary' ||
    raw === 'concepts' ||
    raw === 'examples' ||
    raw === 'qa' ||
    raw === 'flashcards'
  ) {
    return raw;
  }
  return 'summary';
}

export function TopicRevisionWorkspace({
  topic,
  allTopics,
  learningPathId,
  adminSubjectId,
}: TopicRevisionWorkspaceProps) {
  const searchParams = useSearchParams();
  const initialTab = parseTabParam(searchParams.get('tab'));
  const activePathId = searchParams.get('path') ?? learningPathId ?? '';
  const effectiveSubjectId =
    searchParams.get('subject') ?? adminSubjectId ?? topic.adminSubjectId ?? 'subject-002';

  const contextQuery = useMemo(() => {
    const params = new URLSearchParams();
    if (activePathId) params.set('path', activePathId);
    if (effectiveSubjectId) params.set('subject', effectiveSubjectId);
    const qs = params.toString();
    return qs ? `?${qs}` : '';
  }, [activePathId, effectiveSubjectId]);

  const [activeTab, setActiveTab] = useState<TopicRevisionTabId>(initialTab);
  const [progress, setProgress] = useState<TopicRevisionProgressRecord>(() =>
    getTopicRevisionProgress(topic.slug, topic.defaultStatus === 'revised'),
  );
  const [revisedSlugs, setRevisedSlugs] = useState<Record<string, boolean>>({});
  const [notesOpen, setNotesOpen] = useState(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [actionNotice, setActionNotice] = useState<string | null>(null);

  // Sync persisted state and remember last active revision topic per Subject
  useEffect(() => {
    setLastActiveRevisionTopicSlugForSubject(effectiveSubjectId, topic.slug);
    const loaded = getTopicRevisionProgress(
      topic.slug,
      topic.defaultStatus === 'revised',
    );
    const withTab = markTopicTabVisited(loaded, initialTab);
    setProgress(withTab);

    const allSaved = getAllTopicRevisionProgress();
    const map: Record<string, boolean> = {};
    for (const item of allTopics) {
      map[item.slug] = allSaved[item.slug]
        ? allSaved[item.slug].revised
        : item.defaultStatus === 'revised';
    }
    setRevisedSlugs(map);
  }, [allTopics, effectiveSubjectId, initialTab, topic.defaultStatus, topic.slug]);

  useEffect(() => {
    if (!mobileDrawerOpen) return;
    function handleKey(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMobileDrawerOpen(false);
      }
    }
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [mobileDrawerOpen]);

  const currentIndex = useMemo(
    () => allTopics.findIndex((item) => item.slug === topic.slug),
    [allTopics, topic.slug],
  );
  const previousTopic = currentIndex > 0 ? allTopics[currentIndex - 1] : null;
  const nextTopic =
    currentIndex >= 0 && currentIndex < allTopics.length - 1
      ? allTopics[currentIndex + 1]
      : null;

  const relatedTopics = useMemo(
    () =>
      topic.relatedTopicSlugs
        .map((slug) => allTopics.find((item) => item.slug === slug))
        .filter((item): item is RevisionTopicDetail => Boolean(item)),
    [allTopics, topic.relatedTopicSlugs],
  );

  const computedStatus: RevisionTopicStatus = progress.revised
    ? 'revised'
    : progress.completedTabs.length > 1
      ? 'in-progress'
      : topic.defaultStatus === 'revised'
        ? 'in-progress'
        : topic.defaultStatus;

  function handleSelectTab(tab: TopicRevisionTabId) {
    setActiveTab(tab);
    setProgress((prev) => markTopicTabVisited(prev, tab));
    setMobileDrawerOpen(false);
  }

  function handleToggleRevised() {
    setProgress((prev) => {
      const nextRevised = !prev.revised;
      const saved = saveTopicRevisionProgress({
        ...prev,
        revised: nextRevised,
        completedTabs: nextRevised
          ? ['summary', 'concepts', 'examples', 'qa', 'flashcards']
          : prev.completedTabs,
      });
      setRevisedSlugs((map) => ({...map, [topic.slug]: nextRevised}));
      setActionNotice(
        nextRevised
          ? `"${topic.title}" marked as revised and saved to your progress.`
          : `"${topic.title}" unmarked from revised.`,
      );
      return saved;
    });
  }

  function handleToggleBookmark() {
    setProgress((prev) => {
      const nextBookmarked = !prev.bookmarked;
      const saved = saveTopicRevisionProgress({
        ...prev,
        bookmarked: nextBookmarked,
      });
      setActionNotice(
        nextBookmarked
          ? `Bookmarked "${topic.title}" for quick revisit.`
          : `Removed bookmark for "${topic.title}".`,
      );
      return saved;
    });
  }

  function handleToggleMasteredFlashcard(cardId: string) {
    setProgress((prev) => {
      const exists = prev.masteredFlashcardIds.includes(cardId);
      const nextIds = exists
        ? prev.masteredFlashcardIds.filter((id) => id !== cardId)
        : [...prev.masteredFlashcardIds, cardId];
      return saveTopicRevisionProgress({
        ...prev,
        masteredFlashcardIds: nextIds,
      });
    });
  }

  function handleTogglePracticedQA(qaId: string) {
    setProgress((prev) => {
      const exists = prev.practicedQAIds.includes(qaId);
      const nextIds = exists
        ? prev.practicedQAIds.filter((id) => id !== qaId)
        : [...prev.practicedQAIds, qaId];
      return saveTopicRevisionProgress({
        ...prev,
        practicedQAIds: nextIds,
      });
    });
  }

  function handleNotesChange(value: string) {
    setProgress((prev) =>
      saveTopicRevisionProgress({
        ...prev,
        personalNotes: value,
      }),
    );
  }

  function handleDownloadNotes() {
    const content = [
      `${topic.title} — Quick Revision Notes (${topic.subjectName})`,
      '====================================================',
      '',
      'TOPIC OVERVIEW',
      topic.overview,
      '',
      'KEY POINTS',
      ...topic.keyPoints.map((p, idx) => `${idx + 1}. ${p}`),
      '',
      'IN SHORT',
      topic.inShort,
      '',
      'KEY CONCEPTS',
      ...topic.keyConcepts.flatMap((c) => [
        `- ${c.title}: ${c.explanation}`,
        `  Interview Note: ${c.interviewNote}`,
      ]),
      ...(progress.personalNotes.trim()
        ? ['', 'PERSONAL NOTES', progress.personalNotes.trim()]
        : []),
    ].join('\n');

    const blob = new Blob([content], {type: 'text/plain;charset=utf-8'});
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${topic.slug}-quick-revision-notes.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setActionNotice(`Downloaded quick revision notes for "${topic.title}".`);
  }

  const tabs: {id: TopicRevisionTabId; label: string; icon: typeof BookOpen}[] =
    [
      {id: 'summary', label: 'Summary', icon: BookOpen},
      {id: 'concepts', label: 'Key Concepts', icon: Lightbulb},
      {id: 'examples', label: 'Examples', icon: Code2},
      {id: 'qa', label: 'Interview Q&A', icon: HelpCircle},
      {id: 'flashcards', label: 'Flashcards', icon: Layers},
    ];

  const practiceTargetHref = useMemo(() => {
    const params = new URLSearchParams();
    if (activePathId) params.set('path', activePathId);
    if (effectiveSubjectId) params.set('subject', effectiveSubjectId);
    if (topic.linkedWeakAreaSlug) params.set('topic', topic.linkedWeakAreaSlug);
    const qs = params.toString();
    return `/revision/weak-areas${qs ? `?${qs}` : ''}`;
  }, [activePathId, effectiveSubjectId, topic.linkedWeakAreaSlug]);

  const sidebarContent = (
    <>
      <RevisionProgress
        completedTabs={progress.completedTabs}
        activeTab={activeTab}
        isRevised={progress.revised}
        onSelectTab={handleSelectTab}
      />

      {/* Quick Actions Card */}
      <section
        aria-labelledby="topic-quick-actions-heading"
        className="rounded-card border border-border bg-surface p-card-mobile shadow-card sm:p-card-tablet lg:p-card-desktop"
      >
        <div className="flex items-center gap-2">
          <Zap
            className="h-icon-sm w-icon-sm shrink-0 text-warning-text"
            strokeWidth={2}
            aria-hidden="true"
          />
          <h2 id="topic-quick-actions-heading" className="type-h4 text-ink">
            Quick Actions
          </h2>
        </div>

        <div className="mt-3.5 flex flex-col gap-2">
          <Link
            href={practiceTargetHref}
            onClick={() => setMobileDrawerOpen(false)}
            className="flex min-h-control items-center justify-between gap-2 rounded-card-compact border border-border bg-canvas/50 px-3.5 py-2 type-small font-semibold text-ink hover:border-brand/40 hover:bg-subtle/60 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
          >
            <span className="inline-flex items-center gap-2.5">
              <Play className="h-4 w-4 text-brand" strokeWidth={2} aria-hidden="true" />
              <span>Practice Questions</span>
            </span>
            <ChevronRight className="h-4 w-4 text-ink-muted" strokeWidth={1.75} aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={handleDownloadNotes}
            className="flex min-h-control w-full items-center justify-between gap-2 rounded-card-compact border border-border bg-canvas/50 px-3.5 py-2 text-left type-small font-semibold text-ink hover:border-brand/40 hover:bg-subtle/60 transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
          >
            <span className="inline-flex items-center gap-2.5">
              <FileDown className="h-4 w-4 text-brand" strokeWidth={2} aria-hidden="true" />
              <span>Download Notes</span>
            </span>
            <ChevronRight className="h-4 w-4 text-ink-muted" strokeWidth={1.75} aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setNotesOpen((prev) => !prev)}
            className="flex min-h-control w-full items-center justify-between gap-2 rounded-card-compact border border-border bg-canvas/50 px-3.5 py-2 text-left type-small font-semibold text-ink hover:border-brand/40 hover:bg-subtle/60 transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
          >
            <span className="inline-flex items-center gap-2.5">
              <NotebookPen className="h-4 w-4 text-brand" strokeWidth={2} aria-hidden="true" />
              <span>
                {notesOpen ? 'Hide Personal Notes' : 'Add Personal Notes'}
              </span>
            </span>
            <ChevronRight className="h-4 w-4 text-ink-muted" strokeWidth={1.75} aria-hidden="true" />
          </button>

          {notesOpen && (
            <div className="mt-1 flex flex-col gap-1.5 rounded-card-compact border border-border bg-canvas p-3">
              <label
                htmlFor="topic-personal-notes"
                className="type-caption font-semibold text-ink-secondary"
              >
                Personal Notes (Auto-saved)
              </label>
              <textarea
                id="topic-personal-notes"
                rows={4}
                value={progress.personalNotes}
                onChange={(event) => handleNotesChange(event.target.value)}
                placeholder="Write quick reminders or interview mnemonics..."
                className="w-full resize-y rounded-control border border-border bg-surface p-2.5 type-small text-ink placeholder:text-ink-muted focus:border-brand focus:outline-none focus:ring-2 focus:ring-focus"
              />
            </div>
          )}
        </div>
      </section>

      <TopicNavigator
        currentSlug={topic.slug}
        relatedTopics={relatedTopics}
        allTopics={allTopics}
        revisedSlugs={revisedSlugs}
        contextQuery={contextQuery}
        onNavigate={() => setMobileDrawerOpen(false)}
      />
    </>
  );

  return (
    <div className="flex flex-col gap-field-gap">
      {/* Breadcrumb */}
      <RevisionBreadcrumb
        segments={[
          {label: 'Revision', href: `/revision${contextQuery}`},
          {label: 'Topic Revision', href: `/revision${contextQuery}`},
          {label: topic.title},
        ]}
      />

      {/* Header Row */}
      <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex min-w-0 items-start gap-3.5">
          <span
            aria-hidden="true"
            className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-card-compact border border-warning/30 bg-warning-soft font-mono type-h4 font-bold text-warning-text"
          >
            {topic.subjectCode}
          </span>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="type-h1 text-ink">
                {topic.title} &ndash; Quick Revision
              </h1>
              <RevisionStatusBadge status={computedStatus} />
            </div>
            <p className="mt-1 type-small text-ink-secondary">
              {topic.subtitle}
            </p>
          </div>
        </div>

        {/* Right Actions: Mark as Revised + Bookmark + Mobile Panel */}
        <div className="flex flex-wrap items-center gap-2.5 sm:shrink-0">
          <Button
            variant="secondary"
            size="md"
            onClick={() => setMobileDrawerOpen(true)}
            leftIcon={
              <LayoutGrid className="h-4 w-4 text-brand" strokeWidth={2} aria-hidden="true" />
            }
            className="lg:hidden"
          >
            Topics &amp; Progress
          </Button>

          <button
            type="button"
            onClick={handleToggleRevised}
            className={[
              'inline-flex min-h-control items-center gap-2 rounded-control border px-4 type-small font-semibold whitespace-nowrap transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus',
              progress.revised
                ? 'border-success/35 bg-success-bg text-success-text hover:bg-success-bg/80'
                : 'border-border bg-surface text-ink hover:border-success/40 hover:bg-success-bg/40',
            ].join(' ')}
          >
            <Check className="h-4 w-4 shrink-0" strokeWidth={2.25} aria-hidden="true" />
            <span>{progress.revised ? 'Revised' : 'Mark as Revised'}</span>
          </button>

          <button
            type="button"
            onClick={handleToggleBookmark}
            aria-label={progress.bookmarked ? 'Remove bookmark' : 'Bookmark topic'}
            aria-pressed={progress.bookmarked}
            className={[
              'inline-flex h-control w-control items-center justify-center rounded-control border transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus',
              progress.bookmarked
                ? 'border-brand bg-brand-soft text-brand'
                : 'border-border bg-surface text-ink-secondary hover:border-brand/50 hover:text-brand',
            ].join(' ')}
          >
            <Bookmark
              className="h-icon-sm w-icon-sm"
              strokeWidth={2}
              fill={progress.bookmarked ? 'currentColor' : 'none'}
              aria-hidden="true"
            />
          </button>
        </div>
      </header>

      {/* Optional Status Notice */}
      {actionNotice && (
        <div className="relative">
          <AlertBanner tone="success" message={actionNotice} />
          <button
            type="button"
            onClick={() => setActionNotice(null)}
            aria-label="Dismiss notice"
            className="absolute top-1.5 right-2 inline-flex h-8 w-8 items-center justify-center rounded-control text-success-text hover:bg-surface/60 cursor-pointer"
          >
            <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </button>
        </div>
      )}

      {/* Section Tabs Strip */}
      <div
        role="tablist"
        aria-label="Topic revision sections"
        className="flex items-center gap-2 overflow-x-auto pb-1"
      >
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => handleSelectTab(tab.id)}
              className={[
                'inline-flex min-h-control shrink-0 items-center gap-2 rounded-control border px-4 type-small font-semibold whitespace-nowrap transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus',
                active
                  ? 'border-brand bg-brand text-brand-foreground shadow-card'
                  : 'border-border bg-surface text-ink-secondary hover:border-brand/40 hover:bg-subtle hover:text-ink',
              ].join(' ')}
            >
              <Icon className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Main Two-Column Responsive Layout */}
      <div className="flex flex-col gap-field-gap lg:flex-row lg:items-start">
        {/* Left Content Column */}
        <div className="flex min-w-0 flex-1 flex-col gap-field-gap">
          {activeTab === 'summary' && <TopicSummary topic={topic} />}

          {activeTab === 'concepts' && (
            <KeyConcepts concepts={topic.keyConcepts} />
          )}

          {activeTab === 'examples' && (
            <div className="flex flex-col gap-field-gap">
              {topic.examples.length > 0 ? (
                topic.examples.map((example) => (
                  <CodeExample
                    key={example.id}
                    example={example}
                    showExplanation
                  />
                ))
              ) : (
                <EmptyStateCard
                  icon={<Code2 className="h-icon-md w-icon-md" strokeWidth={1.75} />}
                  title="No code examples added yet"
                  description="Code examples for this topic will appear here once published."
                />
              )}
            </div>
          )}

          {activeTab === 'qa' &&
            (topic.interviewQAs.length > 0 ? (
              <InterviewQACard
                questions={topic.interviewQAs}
                practicedIds={progress.practicedQAIds}
                onTogglePracticed={handleTogglePracticedQA}
              />
            ) : (
              <EmptyStateCard
                icon={<HelpCircle className="h-icon-md w-icon-md" strokeWidth={1.75} />}
                title="No interview Q&A available yet"
                description="Published interview questions for this topic will appear here once available."
              />
            ))}

          {activeTab === 'flashcards' &&
            (topic.flashcards.length > 0 ? (
              <FlashcardViewer
                flashcards={topic.flashcards}
                masteredIds={progress.masteredFlashcardIds}
                onToggleMastered={handleToggleMasteredFlashcard}
              />
            ) : (
              <EmptyStateCard
                icon={<Layers className="h-icon-md w-icon-md" strokeWidth={1.75} />}
                title="No flashcards available yet"
                description="Quick recall flashcards for this topic will appear here once published."
              />
            ))}

          {/* Footer Previous/Next Topic Bar */}
          <TopicNavigation
            currentIndex={currentIndex}
            totalTopics={allTopics.length}
            previousTopic={previousTopic}
            nextTopic={nextTopic}
            contextQuery={contextQuery}
          />
        </div>

        {/* Desktop Right Sidebar */}
        <aside
          aria-label="Topic progress, quick actions, and related topics"
          className="hidden lg:flex lg:w-80 lg:shrink-0 lg:flex-col lg:gap-field-gap"
        >
          {sidebarContent}
        </aside>
      </div>

      {/* Mobile & Tablet Collapsible Drawer */}
      {mobileDrawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Topic progress and navigator"
          className="fixed inset-0 z-50 flex justify-end lg:hidden"
        >
          <div
            className="fixed inset-0 bg-ink/50 backdrop-blur-xs"
            onClick={() => setMobileDrawerOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-10 flex h-full w-80 max-w-full flex-col border-l border-border bg-canvas p-card-mobile shadow-card sm:p-card-tablet">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <h2 className="type-h4 text-ink">Topics &amp; Progress</h2>
              <button
                type="button"
                onClick={() => setMobileDrawerOpen(false)}
                aria-label="Close topic panel"
                className="inline-flex h-control w-control items-center justify-center rounded-control text-ink-muted hover:bg-subtle hover:text-ink cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
              >
                <X className="h-icon-md w-icon-md" strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>
            <div className="mt-4 flex flex-1 flex-col gap-field-gap overflow-y-auto pb-4">
              {sidebarContent}
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
