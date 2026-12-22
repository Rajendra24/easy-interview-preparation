'use client';

import {Fragment, useId, useState, type ReactNode} from 'react';
import {
  Calendar,
  Check,
  ChevronDown,
  CircleDot,
  ClipboardCheck,
  Eye,
  Info,
  MessageSquareText,
  Star,
} from 'lucide-react';
import {AdminLearningPathStatusBadge} from '@/components/admin/learning-paths/AdminLearningPathBadges';
import {PracticeQuestionDifficultyBadge} from '@/components/admin/questions/AdminPracticeQuestionBadges';
import {DashboardCard} from '@/components/ui/DashboardCard';
import {ADMIN_INTERVIEW_EDIT_QUICK_NOTES} from '@/data/adminInterviewQuestions';
import {isValidHttpUrl} from '@/data/adminLessons';
import type {
  AddInterviewQuestionFormData,
  ResolvedInterviewQuestion,
} from '@/types/adminInterviewQuestions';

interface AdminEditInterviewQuestionInfoPanelsProps {
  savedRecord: ResolvedInterviewQuestion;
  formData: AddInterviewQuestionFormData;
}

/**
 * Pure-React safe inline formatter (bold, italic, underline, inline code,
 * validated http/https links). Raw HTML/scripts remain safely escaped.
 */
function renderSafeInline(text: string, keyPrefix: string): ReactNode[] {
  const tokenRegex =
    /(\*\*[^*]+\*\*|__[^_]+__|`[^`]+`|\*[^*\n]+\*|\[[^\]]+\]\([^)]+\))/g;
  const nodes: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let partIdx = 0;

  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(
        <Fragment key={`${keyPrefix}-t-${partIdx++}`}>
          {text.slice(lastIndex, match.index)}
        </Fragment>,
      );
    }

    const token = match[0];
    if (token.startsWith('**') && token.endsWith('**')) {
      nodes.push(
        <strong
          key={`${keyPrefix}-b-${partIdx++}`}
          className="font-semibold text-ink"
        >
          {token.slice(2, -2)}
        </strong>,
      );
    } else if (token.startsWith('__') && token.endsWith('__')) {
      nodes.push(
        <span
          key={`${keyPrefix}-u-${partIdx++}`}
          className="underline decoration-ink/60 underline-offset-2"
        >
          {token.slice(2, -2)}
        </span>,
      );
    } else if (token.startsWith('`') && token.endsWith('`')) {
      nodes.push(
        <code
          key={`${keyPrefix}-c-${partIdx++}`}
          className="rounded-sm border border-border bg-canvas px-1.5 py-0.5 font-mono text-ink"
        >
          {token.slice(1, -1)}
        </code>,
      );
    } else if (token.startsWith('*') && token.endsWith('*')) {
      nodes.push(
        <em key={`${keyPrefix}-i-${partIdx++}`} className="italic">
          {token.slice(1, -1)}
        </em>,
      );
    } else if (token.startsWith('[')) {
      const linkMatch = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(token);
      if (linkMatch && isValidHttpUrl(linkMatch[2])) {
        nodes.push(
          <a
            key={`${keyPrefix}-a-${partIdx++}`}
            href={linkMatch[2]}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-brand underline underline-offset-2 hover:text-brand-hover"
          >
            {linkMatch[1]}
          </a>,
        );
      } else {
        nodes.push(
          <Fragment key={`${keyPrefix}-raw-${partIdx++}`}>{token}</Fragment>,
        );
      }
    }

    lastIndex = match.index + token.length;
  }

  if (lastIndex < text.length) {
    nodes.push(
      <Fragment key={`${keyPrefix}-tail-${partIdx}`}>
        {text.slice(lastIndex)}
      </Fragment>,
    );
  }

  return nodes;
}

function renderSafeAnswerBlocks(rawAnswer: string): ReactNode {
  const normalized = rawAnswer.replace(/\r\n/g, '\n');
  const lines = normalized.split('\n');
  const blocks: ReactNode[] = [];
  let i = 0;
  let blockKey = 0;

  while (i < lines.length) {
    const line = lines[i];

    if (line.trim().startsWith('```')) {
      const codeLines: string[] = [];
      i += 1;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(lines[i]);
        i += 1;
      }
      if (i < lines.length) i += 1;
      blocks.push(
        <pre
          key={`block-${blockKey++}`}
          className="overflow-x-auto rounded-control border border-border bg-canvas/85 p-2.5 font-mono type-caption leading-relaxed text-ink"
        >
          <code>{codeLines.join('\n') || '// code example'}</code>
        </pre>,
      );
      continue;
    }

    if (!line.trim()) {
      i += 1;
      continue;
    }

    if (/^#{2,3}\s+/.test(line)) {
      const headingText = line.replace(/^#{2,3}\s+/, '');
      blocks.push(
        <p
          key={`block-${blockKey++}`}
          className="type-small font-bold text-ink"
        >
          {renderSafeInline(headingText, `h-${blockKey}`)}
        </p>,
      );
      i += 1;
      continue;
    }

    if (line.trim().startsWith('> ')) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('> ')) {
        quoteLines.push(lines[i].trim().replace(/^>\s+/, ''));
        i += 1;
      }
      blocks.push(
        <blockquote
          key={`block-${blockKey++}`}
          className="border-l-2 border-brand/50 pl-3 type-caption italic leading-relaxed text-ink-secondary"
        >
          {quoteLines.map((qLine, idx) => (
            <p key={idx}>{renderSafeInline(qLine, `q-${blockKey}-${idx}`)}</p>
          ))}
        </blockquote>,
      );
      continue;
    }

    if (/^\s*-\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\s*-\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^\s*-\s+/, ''));
        i += 1;
      }
      blocks.push(
        <ul
          key={`block-${blockKey++}`}
          className="list-disc space-y-1 pl-4 type-caption leading-relaxed text-ink"
        >
          {items.map((item, idx) => (
            <li key={idx}>{renderSafeInline(item, `ul-${blockKey}-${idx}`)}</li>
          ))}
        </ul>,
      );
      continue;
    }

    if (/^\s*\d+\.\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^\s*\d+\.\s+/, ''));
        i += 1;
      }
      blocks.push(
        <ol
          key={`block-${blockKey++}`}
          className="list-decimal space-y-1 pl-4 type-caption leading-relaxed text-ink"
        >
          {items.map((item, idx) => (
            <li key={idx}>{renderSafeInline(item, `ol-${blockKey}-${idx}`)}</li>
          ))}
        </ol>,
      );
      continue;
    }

    const paragraphLines: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() !== '' &&
      !lines[i].trim().startsWith('```') &&
      !/^#{2,3}\s+/.test(lines[i]) &&
      !lines[i].trim().startsWith('> ') &&
      !/^\s*-\s+/.test(lines[i]) &&
      !/^\s*\d+\.\s+/.test(lines[i])
    ) {
      paragraphLines.push(lines[i]);
      i += 1;
    }
    blocks.push(
      <p
        key={`block-${blockKey++}`}
        className="whitespace-pre-wrap type-caption leading-relaxed text-ink"
      >
        {paragraphLines.map((pLine, idx) => (
          <Fragment key={idx}>
            {idx > 0 && <br />}
            {renderSafeInline(pLine, `p-${blockKey}-${idx}`)}
          </Fragment>
        ))}
      </p>,
    );
  }

  return <div className="flex flex-col gap-2.5">{blocks}</div>;
}

export function AdminEditInterviewQuestionInfoPanels({
  savedRecord,
  formData,
}: AdminEditInterviewQuestionInfoPanelsProps) {
  const [answerExpanded, setAnswerExpanded] = useState(true);
  const answerRegionId = useId();

  const trimmedQuestion = formData.questionText.trim();
  const trimmedAnswer = formData.answer.trim();
  const displayQuestionText =
    trimmedQuestion || 'Your interview question will appear here...';

  return (
    <div className="flex flex-col gap-5">
      {/* 1. Question Information (Saved Record Metadata — only updates after explicit valid Update) */}
      <DashboardCard>
        <div className="flex items-center gap-2.5">
          <span aria-hidden="true" className="inline-flex shrink-0 text-brand">
            <Info className="h-icon-md w-icon-md" strokeWidth={1.85} />
          </span>
          <h2 className="type-h4 text-ink">Question Information</h2>
        </div>

        <dl className="mt-4 flex flex-col gap-3 border-t border-border pt-4">
          <div className="flex items-center justify-between gap-3">
            <dt className="type-caption font-medium text-ink-secondary">
              Status
            </dt>
            <dd className="shrink-0">
              <AdminLearningPathStatusBadge status={savedRecord.status} />
            </dd>
          </div>

          <div className="flex items-center justify-between gap-3">
            <dt className="type-caption font-medium text-ink-secondary">
              Difficulty
            </dt>
            <dd className="shrink-0">
              <PracticeQuestionDifficultyBadge
                difficulty={savedRecord.difficulty}
              />
            </dd>
          </div>

          <div className="flex items-center justify-between gap-3 border-t border-border pt-3">
            <dt className="type-caption font-medium text-ink-secondary">
              Created
            </dt>
            <dd className="inline-flex items-center gap-1.5 text-right font-mono type-caption font-semibold tabular-nums text-ink">
              <Calendar
                className="h-3.5 w-3.5 shrink-0 text-ink-muted"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span>{savedRecord.createdAt ?? '—'}</span>
            </dd>
          </div>

          <div className="flex items-center justify-between gap-3">
            <dt className="type-caption font-medium text-ink-secondary">
              Last Updated
            </dt>
            <dd className="inline-flex items-center gap-1.5 text-right font-mono type-caption font-semibold tabular-nums text-ink">
              <Calendar
                className="h-3.5 w-3.5 shrink-0 text-ink-muted"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span>{savedRecord.updatedAt}</span>
            </dd>
          </div>
        </dl>
      </DashboardCard>

      {/* 2. Live Preview (Reflects current editable form state immediately) */}
      <DashboardCard>
        <div className="flex items-center gap-2">
          <span aria-hidden="true" className="inline-flex shrink-0 text-brand">
            <Eye className="h-icon-md w-icon-md" strokeWidth={1.85} />
          </span>
          <h2 className="type-h4 text-ink">Live Preview</h2>
        </div>

        <div className="mt-4 rounded-card-compact border border-brand/15 bg-brand-soft/35 p-4 dark:bg-subtle/30">
          {/* Dynamic Badges */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-pill border border-brand/20 bg-brand-soft px-2.5 py-0.5 type-caption font-semibold text-brand">
              <CircleDot
                className="h-3 w-3 shrink-0"
                strokeWidth={2.25}
                aria-hidden="true"
              />
              <span>Interview</span>
            </span>

            <PracticeQuestionDifficultyBadge difficulty={formData.difficulty} />
            <AdminLearningPathStatusBadge status={formData.status} />

            {formData.isFeatured && (
              <span className="inline-flex items-center gap-1 rounded-pill border border-warning/30 bg-warning-soft px-2 py-0.5 type-caption font-semibold text-warning-text">
                <Star
                  className="h-3 w-3 shrink-0"
                  strokeWidth={2}
                  aria-hidden="true"
                />
                <span>Featured</span>
              </span>
            )}
          </div>

          {/* Interview Question Text */}
          <p
            className={[
              'mt-3.5 whitespace-pre-wrap break-words type-small leading-relaxed font-semibold',
              trimmedQuestion ? 'text-ink' : 'text-ink-secondary',
            ].join(' ')}
          >
            Q. {displayQuestionText}
          </p>

          {/* Expandable / Collapsible Answer Accordion */}
          <div className="mt-3.5 overflow-hidden rounded-control border border-border bg-surface/90 dark:bg-surface/75">
            <button
              type="button"
              onClick={() => setAnswerExpanded((prev) => !prev)}
              aria-expanded={answerExpanded}
              aria-controls={answerRegionId}
              className="flex w-full items-center justify-between gap-2 px-3.5 py-2.5 text-left type-small font-semibold text-ink transition-colors hover:bg-subtle/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-focus cursor-pointer"
            >
              <span>Answer</span>
              <ChevronDown
                className={[
                  'h-4 w-4 shrink-0 text-ink-secondary transition-transform duration-200 ease-out',
                  answerExpanded ? 'rotate-180' : '',
                ].join(' ')}
                strokeWidth={2}
                aria-hidden="true"
              />
            </button>

            {answerExpanded && (
              <div
                id={answerRegionId}
                className="border-t border-border px-3.5 py-3"
              >
                {trimmedAnswer ? (
                  renderSafeAnswerBlocks(formData.answer)
                ) : (
                  <p className="type-caption text-ink-muted">
                    Your detailed answer will be shown here...
                  </p>
                )}
              </div>
            )}
          </div>

          {formData.tags.length > 0 && (
            <div className="mt-3 flex flex-wrap items-center gap-1.5">
              {formData.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center rounded-pill border border-border bg-surface px-2 py-0.5 type-caption font-medium text-ink-secondary"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </DashboardCard>

      {/* 3. Question Type Info */}
      <DashboardCard>
        <div className="flex items-center gap-2.5">
          <span aria-hidden="true" className="inline-flex shrink-0 text-brand">
            <MessageSquareText className="h-icon-md w-icon-md" strokeWidth={1.85} />
          </span>
          <h2 className="type-h4 text-ink">Question Type Info</h2>
        </div>

        <div className="mt-4 flex items-start gap-3">
          <span
            aria-hidden="true"
            className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-card-compact border border-brand-secondary/20 bg-secondary-soft text-brand-secondary-text"
          >
            <MessageSquareText className="h-5 w-5" strokeWidth={1.9} />
          </span>

          <div className="min-w-0">
            <p className="type-small font-bold text-ink">Interview Question</p>
            <p className="mt-1 type-caption leading-relaxed text-ink-secondary">
              Conceptual or experience-based questions used in real interviews.
              Provide a clear, detailed and practical answer with examples, best
              practices and key points.
            </p>
          </div>
        </div>
      </DashboardCard>

      {/* 4. Quick Notes */}
      <DashboardCard>
        <div className="flex items-center gap-2.5">
          <span aria-hidden="true" className="inline-flex shrink-0 text-brand">
            <ClipboardCheck className="h-icon-md w-icon-md" strokeWidth={1.85} />
          </span>
          <h2 className="type-h4 text-ink">Quick Notes</h2>
        </div>

        <ul className="mt-3.5 flex flex-col gap-2.5">
          {ADMIN_INTERVIEW_EDIT_QUICK_NOTES.map((note) => (
            <li
              key={note}
              className="flex items-start gap-2 type-caption leading-relaxed text-ink-secondary"
            >
              <Check
                className="mt-0.5 h-4 w-4 shrink-0 text-success-text"
                strokeWidth={2.25}
                aria-hidden="true"
              />
              <span>{note}</span>
            </li>
          ))}
        </ul>
      </DashboardCard>
    </div>
  );
}
