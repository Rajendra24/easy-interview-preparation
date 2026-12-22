'use client';

import {useEffect, useState, type FormEvent} from 'react';
import {MessageSquareCode, Send} from 'lucide-react';
import {AlertBanner} from '@/components/ui/AlertBanner';
import {DashboardCard} from '@/components/ui/DashboardCard';
import {EmptyStateCard} from '@/components/ui/EmptyStateCard';
import type {CurriculumSectionItem, LearningLanguage} from '@/types/learn';

interface SectionAiAssistantCardProps {
  subjectName?: string;
  selectedSection: CurriculumSectionItem | null;
  language: LearningLanguage;
  onQuestionSubmit: (question: string, section: CurriculumSectionItem) => void;
}

export function SectionAiAssistantCard({
  subjectName = 'JavaScript',
  selectedSection,
  language,
  onQuestionSubmit,
}: SectionAiAssistantCardProps) {
  const [question, setQuestion] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState<string | null>(null);

  useEffect(() => {
    setSubmittedNotice(null);
  }, [subjectName, selectedSection?.id]);

  if (!selectedSection) {
    return (
      <DashboardCard
        id="section-ai-assistant"
        title="Ask AI about this section"
        icon={<MessageSquareCode className="h-icon-md w-icon-md" strokeWidth={1.75} />}
      >
        <EmptyStateCard
          icon={<MessageSquareCode className="h-icon-md w-icon-md" strokeWidth={1.75} />}
          title="No section selected yet"
          description="Once curriculum sections are loaded, select any section to ask topic-specific doubts."
        />
      </DashboardCard>
    );
  }

  const prompts =
    language === 'hinglish'
      ? selectedSection.hinglishPrompts
      : selectedSection.suggestedPrompts;

  const helperCopy =
    language === 'hinglish'
      ? `${subjectName} me koi doubt hai? Yahan apna sawal poochein — simple Hinglish explanation ke liye.`
      : `Have a doubt in ${subjectName}? Ask here and get a quick, simple explanation.`;

  const placeholderText =
    language === 'hinglish' ? 'Apna sawal likhein...' : 'Ask your question...';

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = question.trim();
    if (!trimmed || !selectedSection) {
      return;
    }

    const modeLabel = language === 'hinglish' ? 'Hinglish' : 'English';
    setSubmittedNotice(
      `Captured your ${modeLabel} question for ${subjectName} — Section ${selectedSection.order} (${selectedSection.title}). Live AI doubt responses will be enabled in the backend integration phase.`,
    );
    onQuestionSubmit(trimmed, selectedSection);
    setQuestion('');
  }

  function handlePromptClick(prompt: string) {
    setQuestion(prompt);
    setSubmittedNotice(null);
  }

  return (
    <DashboardCard
      id="section-ai-assistant"
      title="Ask AI about this section"
      icon={<MessageSquareCode className="h-icon-md w-icon-md" strokeWidth={1.75} />}
    >
      <div className="flex flex-col gap-3.5">
        {/* Contextual Section Indicator */}
        <div className="flex items-center justify-between gap-2 rounded-control border border-border bg-canvas px-3 py-2">
          <span className="type-caption font-semibold text-ink truncate">
            Section {selectedSection.order}: {selectedSection.title}
          </span>
          <span className="shrink-0 type-caption font-medium text-brand">
            {language === 'hinglish' ? 'Hinglish' : 'English'}
          </span>
        </div>

        <p className="type-small text-ink-secondary">{helperCopy}</p>

        {/* Question Input Form */}
        <form onSubmit={handleSubmit} className="flex items-center gap-2">
          <label htmlFor="section-ai-question" className="sr-only">
            Ask a question about {subjectName}: {selectedSection.title}
          </label>
          <input
            id="section-ai-question"
            type="text"
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
            placeholder={placeholderText}
            className="min-h-control min-w-0 flex-1 rounded-control border border-border bg-canvas px-3.5 type-small text-ink placeholder:text-ink-muted transition-colors duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:border-brand"
          />
          <button
            type="submit"
            disabled={!question.trim()}
            aria-label="Submit question for this section"
            className="inline-flex h-control w-control shrink-0 items-center justify-center rounded-control bg-brand text-brand-foreground hover:bg-brand-hover disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
          >
            <Send className="h-icon-sm w-icon-sm" strokeWidth={1.75} aria-hidden="true" />
          </button>
        </form>

        {/* Quick Contextual Prompt Buttons */}
        <div className="flex flex-wrap gap-2" aria-label="Suggested section questions">
          {prompts.map((prompt) => (
            <button
              key={prompt}
              type="button"
              onClick={() => handlePromptClick(prompt)}
              className="rounded-control border border-brand/20 bg-brand-soft px-3 py-1.5 text-left type-caption font-medium text-brand hover:border-brand/50 hover:bg-subtle transition-colors duration-200 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Honest Placeholder Feedback (No Simulated AI Output) */}
        {submittedNotice && <AlertBanner tone="info" message={submittedNotice} />}
      </div>
    </DashboardCard>
  );
}
