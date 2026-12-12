'use client';

import {useState, type FormEvent} from 'react';
import {
  AlertCircle,
  Bot,
  Check,
  CheckCircle2,
  Circle,
  PlayCircle,
  Send,
} from 'lucide-react';
import {ProgressBar} from '@/components/ui/ProgressBar';
import {SectionHeader} from '@/components/ui/SectionHeader';
import {
  WORKSPACE_SECTIONS,
  type LandingLanguage,
} from '@/data/landing';

export function WorkspacePreviewSection() {
  const [activeId, setActiveId] = useState<string>('functions-scope');
  const [language, setLanguage] = useState<LandingLanguage>('en');
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({
    'functions-scope': 'b',
  });
  const [draftDoubt, setDraftDoubt] = useState('');
  const [customDoubts, setCustomDoubts] = useState<
    Record<string, Array<{question: string; answer: string}>>
  >({});

  const activeSection =
    WORKSPACE_SECTIONS.find((section) => section.id === activeId) ?? WORKSPACE_SECTIONS[1];
  const selectedOptionId = selectedAnswers[activeSection.id];
  const selectedOption = activeSection.quizOptions.find((o) => o.id === selectedOptionId);
  const extraMessages = customDoubts[activeSection.id] ?? [];

  function handleAskDoubt(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = draftDoubt.trim();
    if (!trimmed) return;

    const simulatedReply =
      language === 'en'
        ? `Great question about ${activeSection.lessonTitle}! In the full workspace, the section helper explains this step-by-step with an extra code example.`
        : `${activeSection.lessonTitle} par badhiya sawal hai! Full workspace me section helper ise ek extra code example ke saath step-by-step explain karta hai.`;

    setCustomDoubts((prev) => ({
      ...prev,
      [activeSection.id]: [
        ...(prev[activeSection.id] ?? []),
        {question: trimmed, answer: simulatedReply},
      ],
    }));
    setDraftDoubt('');
  }

  return (
    <section className="landing-section border-y border-border/70 bg-subtle/40 transition-colors duration-200 ease-out dark:bg-surface/35">
      <div className="app-container">
        <SectionHeader
          title="Inside the Learning Workspace"
          description="Preview how structured lessons, code examples, practice checks, and section-scoped AI doubt support work together."
          aside={
            <p className="type-caption font-medium text-ink-muted">
              Interactive Preview · Simulated AI &amp; Sample Quiz
            </p>
          }
        />

        {/* Workspace Window Container */}
        <div className="mt-8 overflow-hidden rounded-hero border border-border bg-surface shadow-card transition-colors duration-200 ease-out">
          {/* Workspace Top Bar */}
          <div className="flex flex-col gap-4 border-b border-border bg-surface px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div className="flex items-center gap-3">
              <span className="type-small font-bold text-ink">JavaScript</span>
              <span className="type-caption font-semibold text-brand">Beginner</span>
            </div>

            <div className="flex flex-wrap items-center gap-4 sm:gap-6">
              <div className="flex items-center gap-3">
                <span className="type-caption text-ink-muted">Progress:</span>
                <div className="w-28 sm:w-32">
                  <ProgressBar value={60} tone="secondary" showValue={false} />
                </div>
                <span className="font-mono type-caption font-semibold tabular-nums text-ink">
                  60%
                </span>
              </div>

              <div
                role="group"
                aria-label="Lesson language preview"
                className="inline-flex items-center rounded-control border border-border bg-canvas p-0.5"
              >
                <button
                  type="button"
                  onClick={() => setLanguage('en')}
                  aria-pressed={language === 'en'}
                  className={`rounded-control px-3 py-1.5 type-caption font-semibold whitespace-nowrap transition-colors duration-200 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus ${
                    language === 'en'
                      ? 'bg-brand text-brand-foreground'
                      : 'text-ink-secondary hover:text-ink'
                  }`}
                >
                  English
                </button>
                <button
                  type="button"
                  onClick={() => setLanguage('hinglish')}
                  aria-pressed={language === 'hinglish'}
                  className={`rounded-control px-3 py-1.5 type-caption font-semibold whitespace-nowrap transition-colors duration-200 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus ${
                    language === 'hinglish'
                      ? 'bg-brand text-brand-foreground'
                      : 'text-ink-secondary hover:text-ink'
                  }`}
                >
                  Hinglish
                </button>
              </div>
            </div>
          </div>

          {/* 3-Column Workspace Grid */}
          <div className="grid grid-cols-1 divide-y divide-border lg:grid-cols-12 lg:divide-x lg:divide-y-0">
            {/* Left Curriculum Rail */}
            <aside
              aria-label="Curriculum sections preview"
              className="bg-canvas/50 p-4 sm:p-5 lg:col-span-3"
            >
              <p className="type-caption font-semibold text-ink-muted">
                Curriculum Sections
              </p>
              <ul className="mt-3 flex flex-col gap-1.5">
                {WORKSPACE_SECTIONS.map((section) => {
                  const isActive = section.id === activeSection.id;
                  return (
                    <li key={section.id}>
                      <button
                        type="button"
                        onClick={() => setActiveId(section.id)}
                        aria-current={isActive ? 'step' : undefined}
                        className={`flex min-h-control w-full items-center justify-between gap-2 rounded-control px-3 py-2 text-left type-small transition-colors duration-200 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus ${
                          isActive
                            ? 'border border-brand/40 bg-brand-soft font-semibold text-brand'
                            : 'border border-transparent text-ink-secondary hover:bg-subtle/60 hover:text-ink'
                        }`}
                      >
                        <span className="truncate">
                          {section.number}. {section.title}
                        </span>
                        {section.status === 'completed' ? (
                          <CheckCircle2
                            className="h-icon-sm w-icon-sm shrink-0 text-success"
                            strokeWidth={2}
                            aria-label="Completed"
                          />
                        ) : isActive ? (
                          <PlayCircle
                            className="h-icon-sm w-icon-sm shrink-0 text-brand"
                            strokeWidth={2}
                            aria-label="In progress"
                          />
                        ) : (
                          <Circle
                            className="h-icon-sm w-icon-sm shrink-0 text-ink-muted/60"
                            strokeWidth={1.75}
                            aria-label="Not started"
                          />
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </aside>

            {/* Center Lesson Reader + Code Block + Quick Check */}
            <div className="flex flex-col gap-5 p-card-mobile sm:p-card-tablet lg:col-span-5 lg:p-card-desktop">
              <div>
                <h3 className="type-h3 text-ink">{activeSection.lessonTitle}</h3>
                <p className="mt-2 type-small text-ink-secondary">
                  {activeSection.explanation[language]}
                </p>
              </div>

              {/* Code Example Block */}
              <div className="overflow-hidden rounded-card-compact border border-border bg-code-bg">
                <div className="flex items-center justify-between border-b border-border/30 px-4 py-2 type-caption text-code-muted">
                  <span className="font-mono">{activeSection.filename}</span>
                  <span>Read-only snippet</span>
                </div>
                <pre className="overflow-x-auto p-4 type-code text-code-ink">
                  <code>{activeSection.code}</code>
                </pre>
              </div>

              {/* Output Prediction Sample Check */}
              <div className="rounded-card-compact border border-border bg-canvas/70 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="type-caption font-semibold text-brand">
                    Practice Test · Output Prediction
                  </p>
                  <span className="type-caption text-ink-muted">Sample check</span>
                </div>
                <p className="mt-2 type-small font-medium text-ink">
                  {activeSection.quizPrompt}
                </p>

                <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {activeSection.quizOptions.map((option) => {
                    const isSelected = selectedOptionId === option.id;
                    const showCorrect = isSelected && option.isCorrect;
                    const showWrong = isSelected && !option.isCorrect;

                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() =>
                          setSelectedAnswers((prev) => ({
                            ...prev,
                            [activeSection.id]: option.id,
                          }))
                        }
                        aria-pressed={isSelected}
                        className={`flex min-h-control items-center justify-between rounded-control border px-3 py-2 font-mono type-caption font-semibold transition-colors duration-200 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus ${
                          showCorrect
                            ? 'border-brand-secondary bg-secondary-soft text-brand-secondary-text'
                            : showWrong
                              ? 'border-error bg-error-bg text-error-text'
                              : 'border-border bg-surface text-ink hover:border-brand/50 hover:bg-subtle/40'
                        }`}
                      >
                        <span>{option.label}</span>
                        {showCorrect && (
                          <Check className="h-4 w-4 shrink-0" strokeWidth={2.25} aria-hidden="true" />
                        )}
                        {showWrong && (
                          <AlertCircle className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {selectedOption && (
                  <p
                    role="status"
                    className={`mt-2.5 inline-flex items-center gap-1.5 type-caption font-medium ${
                      selectedOption.isCorrect ? 'text-success-text' : 'text-error-text'
                    }`}
                  >
                    {selectedOption.isCorrect ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
                        <span>Correct! Closure / scope behavior matched.</span>
                      </>
                    ) : (
                      <>
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
                        <span>Not quite — check the AI Doubt Assistant hint and try again.</span>
                      </>
                    )}
                  </p>
                )}
              </div>
            </div>

            {/* Right AI Doubt Assistant Panel */}
            <div className="flex flex-col justify-between bg-canvas/40 p-4 sm:p-5 lg:col-span-4">
              <div>
                <div className="flex items-center justify-between border-b border-border pb-3">
                  <div className="flex items-center gap-2">
                    <Bot
                      className="h-icon-sm w-icon-sm text-brand-secondary-text"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="type-small font-semibold text-ink">
                      AI Doubt Assistant
                    </span>
                  </div>
                  <span className="type-caption text-ink-muted">Simulated</span>
                </div>

                <div className="mt-4 flex flex-col gap-3">
                  {/* Simulated User Question */}
                  <div className="ml-auto max-w-[90%] rounded-card-compact bg-brand px-3.5 py-2.5 type-caption text-brand-foreground">
                    {activeSection.doubtQuestion[language]}
                  </div>

                  {/* Simulated Section Helper Reply */}
                  <div className="max-w-[95%] rounded-card-compact border border-border bg-surface p-3.5">
                    <p className="type-caption font-semibold text-brand-secondary-text">
                      Section {activeSection.number} Helper
                    </p>
                    <p className="mt-1 type-caption text-ink-secondary">
                      {activeSection.doubtAnswer[language]}
                    </p>
                  </div>

                  {extraMessages.map((entry, idx) => (
                    <div key={idx} className="flex flex-col gap-2">
                      <div className="ml-auto max-w-[90%] rounded-card-compact bg-brand px-3.5 py-2 type-caption text-brand-foreground">
                        {entry.question}
                      </div>
                      <div className="max-w-[95%] rounded-card-compact border border-border bg-surface p-3">
                        <p className="type-caption font-semibold text-brand-secondary-text">
                          Section {activeSection.number} Helper
                        </p>
                        <p className="mt-1 type-caption text-ink-secondary">
                          {entry.answer}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Simulated Doubt Prompt Input */}
              <form
                onSubmit={handleAskDoubt}
                className="mt-4 flex items-center gap-2 border-t border-border pt-3"
              >
                <label htmlFor="workspace-doubt-input" className="sr-only">
                  Ask a doubt about this section
                </label>
                <input
                  id="workspace-doubt-input"
                  type="text"
                  value={draftDoubt}
                  onChange={(e) => setDraftDoubt(e.target.value)}
                  placeholder="Ask a doubt about this section..."
                  className="min-h-control w-full rounded-control border border-border bg-surface px-3 type-caption text-ink placeholder:text-ink-muted transition-colors duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                />
                <button
                  type="submit"
                  aria-label="Send sample doubt"
                  className="inline-flex h-control w-control shrink-0 items-center justify-center rounded-control bg-brand-soft text-brand hover:bg-brand hover:text-brand-foreground transition-colors duration-200 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                >
                  <Send className="h-icon-sm w-icon-sm" strokeWidth={1.75} aria-hidden="true" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
