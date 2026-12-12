'use client';

import {useState} from 'react';
import {ChevronDown, MessageSquare} from 'lucide-react';
import type {LessonQaItem} from '@/types/lesson';

interface LessonQaTabProps {
  sectionTitle: string;
  items: LessonQaItem[];
}

export function LessonQaTab({sectionTitle, items}: LessonQaTabProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h2 className="type-h3 text-ink">{sectionTitle} — Interview Q&amp;A</h2>
        <p className="mt-0.5 type-small text-ink-secondary">
          Frequently asked interview questions with crisp, structured answers.
        </p>
      </div>

      <div className="flex flex-col gap-3">
        {items.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div
              key={item.id}
              className="overflow-hidden rounded-card-compact border border-border bg-canvas/50"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className="flex min-h-control w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors duration-200 hover:bg-subtle/60 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
              >
                <span className="flex items-start gap-2.5">
                  <MessageSquare
                    className="mt-0.5 h-4 w-4 shrink-0 text-brand"
                    strokeWidth={1.85}
                    aria-hidden="true"
                  />
                  <span className="type-small font-semibold text-ink">
                    {item.question}
                  </span>
                </span>
                <ChevronDown
                  className={[
                    'h-4 w-4 shrink-0 text-ink-muted transition-transform duration-200',
                    isOpen ? 'rotate-180 text-brand' : '',
                  ].join(' ')}
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </button>

              {isOpen && (
                <div className="border-t border-border bg-surface px-4 py-3.5">
                  <p className="type-small text-ink-secondary">{item.answer}</p>
                  {item.codeSnippet && (
                    <pre className="mt-3 overflow-x-auto rounded-control bg-code-bg px-3.5 py-2.5 type-code text-code-ink">
                      <code>{item.codeSnippet}</code>
                    </pre>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
