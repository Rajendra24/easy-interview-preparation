'use client';

import {useMemo, useState} from 'react';
import {
  Bookmark,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  CircleDashed,
  Eye,
  Lightbulb,
  RefreshCw,
} from 'lucide-react';
import {ModelAnswerPanel} from '@/components/interview/session/ModelAnswerPanel';
import type {InterviewQuestionReviewItem} from '@/types/interview';

type ReviewTabId = 'questions' | 'answers' | 'takeaways';
type AnswerFilterId = 'all' | 'need-revision' | 'marked' | 'confident';

interface InterviewReviewTabsProps {
  items: InterviewQuestionReviewItem[];
}

function ConfidenceStatusLabel({
  confidence,
}: {
  confidence: InterviewQuestionReviewItem['confidence'];
}) {
  if (confidence === 'confident') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-control border border-success/25 bg-success-bg px-2.5 py-1 type-caption font-semibold text-success-text whitespace-nowrap">
        <CheckCircle2
          className="h-3.5 w-3.5 shrink-0"
          strokeWidth={2}
          aria-hidden="true"
        />
        <span>Confident</span>
      </span>
    );
  }

  if (confidence === 'need-revision') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-control border border-warning/30 bg-warning-bg px-2.5 py-1 type-caption font-semibold text-warning-text whitespace-nowrap">
        <RefreshCw
          className="h-3.5 w-3.5 shrink-0"
          strokeWidth={2}
          aria-hidden="true"
        />
        <span>Need Revision</span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 rounded-control border border-border bg-subtle px-2.5 py-1 type-caption font-medium text-ink-secondary whitespace-nowrap">
      <CircleDashed
        className="h-3.5 w-3.5 shrink-0"
        strokeWidth={2}
        aria-hidden="true"
      />
      <span>Not Rated</span>
    </span>
  );
}

export function InterviewReviewTabs({items}: InterviewReviewTabsProps) {
  const [activeTab, setActiveTab] = useState<ReviewTabId>('questions');
  const [answerFilter, setAnswerFilter] = useState<AnswerFilterId>('all');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>(() =>
    items[0] ? {[items[0].question.id]: true} : {},
  );

  const filteredAnswerItems = useMemo(() => {
    switch (answerFilter) {
      case 'need-revision':
        return items.filter((item) => item.confidence === 'need-revision');
      case 'marked':
        return items.filter((item) => item.markedForRevision);
      case 'confident':
        return items.filter((item) => item.confidence === 'confident');
      default:
        return items;
    }
  }, [answerFilter, items]);

  const groupedTakeaways = useMemo(() => {
    const groups = new Map<
      string,
      {topicLabel: string; hasRevisionFlag: boolean; points: string[]}
    >();

    for (const item of items) {
      const key = item.question.topicId;
      const isWeak =
        item.confidence === 'need-revision' || item.markedForRevision;
      const existing = groups.get(key);

      if (existing) {
        if (isWeak) existing.hasRevisionFlag = true;
        for (const point of item.question.modelAnswer.keyPoints) {
          if (!existing.points.includes(point)) {
            existing.points.push(point);
          }
        }
      } else {
        groups.set(key, {
          topicLabel: item.question.topicLabel,
          hasRevisionFlag: isWeak,
          points: [...item.question.modelAnswer.keyPoints],
        });
      }
    }

    return Array.from(groups.values()).sort(
      (a, b) => Number(b.hasRevisionFlag) - Number(a.hasRevisionFlag),
    );
  }, [items]);

  function handleReviewQuestion(questionId: string) {
    setAnswerFilter('all');
    setExpandedIds((prev) => ({...prev, [questionId]: true}));
    setActiveTab('answers');

    window.setTimeout(() => {
      const target = document.getElementById(`answer-review-${questionId}`);
      target?.scrollIntoView({behavior: 'smooth', block: 'start'});
    }, 60);
  }

  function handleToggleExpand(questionId: string) {
    setExpandedIds((prev) => ({
      ...prev,
      [questionId]: !prev[questionId],
    }));
  }

  function handleExpandAll() {
    const next: Record<string, boolean> = {};
    for (const item of filteredAnswerItems) {
      next[item.question.id] = true;
    }
    setExpandedIds(next);
  }

  function handleCollapseAll() {
    setExpandedIds({});
  }

  const tabs: {id: ReviewTabId; label: string; icon: typeof CheckCircle2}[] = [
    {
      id: 'questions',
      label: `Question Review (${items.length})`,
      icon: CheckCircle2,
    },
    {
      id: 'answers',
      label: 'Answers & Explanations',
      icon: BookOpen,
    },
    {
      id: 'takeaways',
      label: 'Key Takeaways',
      icon: Lightbulb,
    },
  ];

  const filterButtons: {id: AnswerFilterId; label: string}[] = [
    {id: 'all', label: `All (${items.length})`},
    {
      id: 'need-revision',
      label: `Need Revision (${items.filter((i) => i.confidence === 'need-revision').length})`,
    },
    {
      id: 'marked',
      label: `Marked (${items.filter((i) => i.markedForRevision).length})`,
    },
    {
      id: 'confident',
      label: `Confident (${items.filter((i) => i.confidence === 'confident').length})`,
    },
  ];

  return (
    <section
      aria-label="Interview question review and explanations"
      className="overflow-hidden rounded-card border border-border bg-surface shadow-card"
    >
      {/* Tab Bar */}
      <div
        role="tablist"
        aria-label="Interview review sections"
        className="grid grid-cols-1 border-b border-border bg-subtle/40 sm:grid-cols-3"
      >
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`interview-review-panel-${tab.id}`}
              id={`interview-review-tab-${tab.id}`}
              onClick={() => setActiveTab(tab.id)}
              className={[
                'inline-flex min-h-control items-center justify-center gap-2 px-4 py-3 type-small font-semibold whitespace-nowrap transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-focus',
                isActive
                  ? 'bg-brand text-brand-foreground'
                  : 'text-ink-secondary hover:bg-subtle hover:text-ink',
              ].join(' ')}
            >
              <Icon className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
              <span className="truncate">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Panel 1: Question Review List */}
      {activeTab === 'questions' && (
        <div
          id="interview-review-panel-questions"
          role="tabpanel"
          aria-labelledby="interview-review-tab-questions"
          className="divide-y divide-border p-card-mobile sm:p-card-tablet lg:p-card-desktop"
        >
          {items.map((item) => (
            <div
              key={item.question.id}
              className="flex flex-col gap-3 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex min-w-0 items-start gap-3.5">
                <span
                  aria-hidden="true"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-pill bg-brand-soft font-mono type-small font-bold text-brand tabular-nums"
                >
                  {item.index}
                </span>

                <div className="min-w-0">
                  <p className="type-small font-semibold text-ink">
                    {item.question.question}
                  </p>
                  <div className="mt-1.5 flex flex-wrap items-center gap-2 type-caption text-ink-secondary">
                    <span className="rounded-control bg-brand-soft px-2 py-0.5 font-medium text-brand">
                      {item.question.topicLabel}
                    </span>
                    {item.markedForRevision && (
                      <span className="inline-flex items-center gap-1 text-brand-accent-text font-medium">
                        <Bookmark
                          className="h-3.5 w-3.5 shrink-0"
                          strokeWidth={2}
                          aria-hidden="true"
                        />
                        <span>Marked for Revision</span>
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pl-11 sm:shrink-0 sm:pl-0">
                <ConfidenceStatusLabel confidence={item.confidence} />

                <button
                  type="button"
                  onClick={() => handleReviewQuestion(item.question.id)}
                  className="inline-flex min-h-control items-center gap-1.5 rounded-control border border-border bg-surface px-3.5 type-small font-semibold text-ink hover:border-brand/50 hover:bg-subtle transition-colors duration-200 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                >
                  <Eye
                    className="h-4 w-4 shrink-0 text-brand"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                  <span>Review</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tab Panel 2: Answers & Explanations */}
      {activeTab === 'answers' && (
        <div
          id="interview-review-panel-answers"
          role="tabpanel"
          aria-labelledby="interview-review-tab-answers"
          className="flex flex-col gap-4 p-card-mobile sm:p-card-tablet lg:p-card-desktop"
        >
          {/* Filter + Expand/Collapse Toolbar */}
          <div className="flex flex-col gap-3 border-b border-border pb-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-1.5">
              {filterButtons.map((btn) => {
                const active = answerFilter === btn.id;
                return (
                  <button
                    key={btn.id}
                    type="button"
                    onClick={() => setAnswerFilter(btn.id)}
                    className={[
                      'rounded-control border px-3 py-1.5 type-caption font-semibold whitespace-nowrap transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus',
                      active
                        ? 'border-brand bg-brand-soft text-brand'
                        : 'border-border bg-surface text-ink-secondary hover:bg-subtle hover:text-ink',
                    ].join(' ')}
                  >
                    {btn.label}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleExpandAll}
                className="type-caption font-semibold text-brand hover:underline cursor-pointer"
              >
                Expand all
              </button>
              <span aria-hidden="true" className="text-ink-muted">
                &middot;
              </span>
              <button
                type="button"
                onClick={handleCollapseAll}
                className="type-caption font-semibold text-ink-secondary hover:text-ink hover:underline cursor-pointer"
              >
                Collapse all
              </button>
            </div>
          </div>

          {filteredAnswerItems.length === 0 ? (
            <div className="rounded-card-compact border border-border bg-subtle/40 p-6 text-center">
              <p className="type-small text-ink-secondary">
                No questions match this filter.
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-3.5">
              {filteredAnswerItems.map((item) => {
                const isExpanded = Boolean(expandedIds[item.question.id]);

                return (
                  <article
                    key={item.question.id}
                    id={`answer-review-${item.question.id}`}
                    className="overflow-hidden rounded-card-compact border border-border bg-surface"
                  >
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={() => handleToggleExpand(item.question.id)}
                      className="flex w-full items-start justify-between gap-3 p-4 text-left hover:bg-subtle/40 transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-focus"
                    >
                      <div className="flex min-w-0 items-start gap-3">
                        <span
                          aria-hidden="true"
                          className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-pill bg-brand-soft font-mono type-caption font-bold text-brand tabular-nums"
                        >
                          {item.index}
                        </span>
                        <div className="min-w-0">
                          <p className="type-small font-semibold text-ink">
                            {item.question.question}
                          </p>
                          <div className="mt-1.5 flex flex-wrap items-center gap-2">
                            <span className="type-caption font-medium text-ink-secondary">
                              {item.question.topicLabel}
                            </span>
                            <ConfidenceStatusLabel confidence={item.confidence} />
                            {item.markedForRevision && (
                              <span className="inline-flex items-center gap-1 rounded-control border border-brand-accent/25 bg-accent-soft px-2 py-0.5 type-caption font-medium text-brand-accent-text">
                                <Bookmark
                                  className="h-3 w-3 shrink-0"
                                  strokeWidth={2}
                                  aria-hidden="true"
                                />
                                <span>Revision</span>
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      <span className="mt-0.5 shrink-0 text-ink-muted">
                        {isExpanded ? (
                          <ChevronUp className="h-icon-sm w-icon-sm" strokeWidth={2} aria-hidden="true" />
                        ) : (
                          <ChevronDown className="h-icon-sm w-icon-sm" strokeWidth={2} aria-hidden="true" />
                        )}
                      </span>
                    </button>

                    {isExpanded && (
                      <div className="flex flex-col gap-4 border-t border-border p-4">
                        {/* User's Saved Answer */}
                        <div className="rounded-card-compact border border-border bg-canvas p-3.5">
                          <p className="type-caption font-semibold text-ink-secondary">
                            Your Answer
                          </p>
                          {item.userAnswer.trim().length > 0 ? (
                            <p className="mt-1.5 whitespace-pre-wrap type-small text-ink">
                              {item.userAnswer}
                            </p>
                          ) : (
                            <p className="mt-1.5 type-small italic text-ink-muted">
                              No written answer was saved for this question.
                            </p>
                          )}
                        </div>

                        {/* Reused ModelAnswerPanel */}
                        <ModelAnswerPanel modelAnswer={item.question.modelAnswer} />
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Tab Panel 3: Key Takeaways */}
      {activeTab === 'takeaways' && (
        <div
          id="interview-review-panel-takeaways"
          role="tabpanel"
          aria-labelledby="interview-review-tab-takeaways"
          className="flex flex-col gap-4 p-card-mobile sm:p-card-tablet lg:p-card-desktop"
        >
          {groupedTakeaways.map((group) => (
            <div
              key={group.topicLabel}
              className="rounded-card-compact border border-border bg-canvas/70 p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="type-h4 text-ink">{group.topicLabel}</h3>
                {group.hasRevisionFlag && (
                  <span className="inline-flex items-center gap-1 rounded-control border border-warning/30 bg-warning-bg px-2.5 py-0.5 type-caption font-semibold text-warning-text">
                    <RefreshCw
                      className="h-3 w-3 shrink-0"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                    <span>Priority Revision</span>
                  </span>
                )}
              </div>

              <ul className="mt-3 flex flex-col gap-2">
                {group.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 type-small text-ink-secondary"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-success"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
