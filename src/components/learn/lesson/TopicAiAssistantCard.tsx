'use client';

import {useState, type FormEvent} from 'react';
import {Bot, Send} from 'lucide-react';
import type {LearningLanguage} from '@/types/learn';
import type {LessonTopicItem} from '@/types/lesson';

interface TopicAiAssistantCardProps {
  topic: LessonTopicItem;
  language: LearningLanguage;
  embedded?: boolean;
}

export function TopicAiAssistantCard({
  topic,
  language,
  embedded = false,
}: TopicAiAssistantCardProps) {
  const [question, setQuestion] = useState('');
  const [lastPrompt, setLastPrompt] = useState<string | null>(null);

  function submitQuestion(rawText: string) {
    const trimmed = rawText.trim();
    if (!trimmed) return;
    setLastPrompt(trimmed);
    setQuestion('');
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    submitQuestion(question);
  }

  return (
    <section
      aria-labelledby="topic-ai-heading"
      className={
        embedded
          ? 'flex flex-col'
          : 'rounded-card border border-border bg-surface p-card-mobile shadow-card sm:p-card-tablet lg:p-card-desktop'
      }
    >
      <div className="flex items-center gap-2">
        <span
          aria-hidden="true"
          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-control bg-brand-soft text-brand"
        >
          <Bot className="h-4 w-4" strokeWidth={2} />
        </span>
        <h2 id="topic-ai-heading" className="type-small font-bold text-ink">
          Ask AI (Doubt Support)
        </h2>
      </div>

      <p className="mt-2 type-caption text-ink-secondary">
        {language === 'hinglish'
          ? `"${topic.title}" me koi doubt hai? Simple explanation ke liye yahan puchhein.`
          : 'Have any doubt about this topic? Ask AI and get a simple explanation.'}
      </p>

      <form onSubmit={handleSubmit} className="mt-3 flex items-center gap-2">
        <label htmlFor="topic-ai-input" className="sr-only">
          Ask a question about {topic.title}
        </label>
        <input
          id="topic-ai-input"
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Ask your question..."
          className="min-h-control min-w-0 flex-1 rounded-control border border-border bg-canvas px-3 type-caption text-ink placeholder:text-ink-muted transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
        />
        <button
          type="submit"
          aria-label="Send doubt question"
          className="inline-flex h-control w-control shrink-0 items-center justify-center rounded-control bg-brand text-brand-foreground hover:bg-brand-hover transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
        >
          <Send className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
        </button>
      </form>

      {/* Suggestion Chips */}
      <div className="mt-3 flex flex-wrap gap-1.5">
        {topic.aiSuggestions.map((chip) => (
          <button
            key={chip}
            type="button"
            onClick={() => submitQuestion(chip)}
            className="rounded-pill border border-brand/25 bg-brand-soft/70 px-2.5 py-1 type-caption font-medium text-brand hover:bg-brand hover:text-brand-foreground transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
          >
            {chip}
          </button>
        ))}
      </div>

      {/* Preview Note when a doubt is submitted */}
      {lastPrompt && (
        <div
          role="status"
          className="mt-3 rounded-control border border-info/25 bg-info-bg p-3 type-caption text-info-text"
        >
          <p className="font-semibold text-ink">Topic Preview: &ldquo;{lastPrompt}&rdquo;</p>
          <p className="mt-1 text-ink-secondary">
            Contextual AI doubt answers for <span className="font-semibold">{topic.title}</span> will connect when the AI tutor service is enabled.
          </p>
        </div>
      )}
    </section>
  );
}
