'use client';

import {useRouter} from 'next/navigation';
import {useState} from 'react';
import {X} from 'lucide-react';
import {useWorkspace} from '@/components/layout';
import {AlertBanner} from '@/components/ui/AlertBanner';
import type {
  CurriculumSectionItem,
  LearnPageData,
  LearnSubjectId,
  LearnSubjectOption,
  LearningJourneyStep,
  LearningLanguage,
  LearningLevelId,
  LearningLevelOption,
} from '@/types/learn';
import {CurriculumSectionList} from './CurriculumSectionList';
import {LearnHeaderBar} from './LearnHeaderBar';
import {LearningJourneyCard} from './LearningJourneyCard';
import {LevelSelectorCard} from './LevelSelectorCard';
import {SectionAiAssistantCard} from './SectionAiAssistantCard';
import {SubjectOverviewCard} from './SubjectOverviewCard';
import {SubjectSelectorCard} from './SubjectSelectorCard';

interface LearnViewProps {
  data: LearnPageData;
}

export function LearnView({data}: LearnViewProps) {
  const router = useRouter();
  const {searchQuery, setSearchQuery, statusMessage, notify, clearNotice} =
    useWorkspace();
  const [language, setLanguage] = useState<LearningLanguage>('english');
  const [selectedSubjectId, setSelectedSubjectId] =
    useState<LearnSubjectId>('javascript');
  const [selectedLevel, setSelectedLevel] =
    useState<LearningLevelId>('beginner');
  const [selectedSectionId, setSelectedSectionId] = useState<string>(
    data.defaultSelectedSectionId,
  );

  const selectedSubject =
    data.subjects.find((item) => item.id === selectedSubjectId) ??
    data.subjects[0];

  const activeSection =
    data.sections.find((section) => section.id === selectedSectionId) ??
    data.sections[0];

  const resumeSection =
    data.sections.find((section) => section.status === 'in-progress') ??
    data.sections.find((section) => section.status === 'not-started') ??
    data.sections[0];

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredSections = normalizedQuery
    ? data.sections.filter(
        (section) =>
          section.title.toLowerCase().includes(normalizedQuery) ||
          section.description.toLowerCase().includes(normalizedQuery) ||
          section.hinglishDescription.toLowerCase().includes(normalizedQuery) ||
          `section ${section.order}`.includes(normalizedQuery),
      )
    : data.sections;

  function handleLanguageChange(nextLanguage: LearningLanguage) {
    setLanguage(nextLanguage);
    notify(
      nextLanguage === 'hinglish'
        ? 'Switched learning language preview to Hinglish (EN + Hindi).'
        : 'Switched learning language preview to English.',
    );
  }

  function handleSelectSubject(subject: LearnSubjectOption) {
    setSelectedSubjectId(subject.id);

    if (!subject.available) {
      notify(
        `${subject.name} learning track is Coming Soon. JavaScript Beginner is currently active in MVP v1.`,
      );
      return;
    }

    clearNotice();
  }

  function handleSelectLevel(level: LearningLevelOption) {
    setSelectedLevel(level.id);

    if (!level.available) {
      notify(
        `${level.label} track is Coming Soon. JavaScript Beginner is currently available for MVP v1 — with no experience restrictions.`,
      );
      return;
    }

    notify(
      `Selected ${level.label} level — showing all ${data.subject.totalSections} JavaScript Beginner sections.`,
    );
  }

  function handleSelectSection(section: CurriculumSectionItem) {
    setSelectedSectionId(section.id);
    clearNotice();
  }

  function handleActionSection(section: CurriculumSectionItem) {
    setSelectedSectionId(section.id);
    clearNotice();
    const targetSubject = selectedSubject?.available
      ? selectedSubject.id
      : 'javascript';
    const targetLevel = selectedLevelOption?.available
      ? selectedLevelOption.id
      : 'beginner';
    router.push(`/learn/${targetSubject}/${targetLevel}/${section.id}`);
  }

  function handleContinueLearning() {
    clearNotice();
    const targetSubject = selectedSubject?.available
      ? selectedSubject.id
      : 'javascript';
    const targetLevel = selectedLevelOption?.available
      ? selectedLevelOption.id
      : 'beginner';
    const targetSection = activeSection ?? resumeSection;
    router.push(`/learn/${targetSubject}/${targetLevel}/${targetSection.id}`);
  }

  function handleSelectJourneyStep(step: LearningJourneyStep) {
    if (step.id === 'step-ask-ai') {
      const assistantEl = document.getElementById('section-ai-assistant');
      assistantEl?.scrollIntoView({behavior: 'smooth', block: 'center'});
    }
    notify(`${step.title}: ${step.description}`);
  }

  function handleQuestionSubmit(
    question: string,
    section: CurriculumSectionItem,
  ) {
    notify(
      `Question saved for Section ${section.order} (${section.title}): "${question}".`,
    );
  }

  const selectedLevelOption = data.levels.find(
    (lvl) => lvl.id === selectedLevel,
  );

  return (
    <div className="flex flex-col gap-5 lg:gap-6">
      {/* Row 1: Breadcrumbs, Page Heading & Language Toggle */}
      <LearnHeaderBar
        language={language}
        onLanguageChange={handleLanguageChange}
      />

      {/* Dismissible Status Notice */}
      {statusMessage && (
        <div className="relative">
          <AlertBanner tone="info" message={statusMessage} />
          <button
            type="button"
            onClick={clearNotice}
            aria-label="Dismiss notification"
            className="absolute top-1.5 right-2 inline-flex h-8 w-8 items-center justify-center rounded-control text-info-text hover:bg-surface/60 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
          >
            <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </button>
        </div>
      )}

      {/* Row 2: Choose a Subject Selector */}
      <SubjectSelectorCard
        subjects={data.subjects}
        selectedSubjectId={selectedSubjectId}
        language={language}
        onSelectSubject={handleSelectSubject}
      />

      {/* Coming Soon Banner when an upcoming subject is selected */}
      {selectedSubject && !selectedSubject.available && (
        <div className="flex flex-col gap-3 rounded-card border border-warning/30 bg-warning-bg p-card-mobile sm:flex-row sm:items-center sm:justify-between sm:p-card-tablet">
          <div className="min-w-0">
            <p className="type-small font-semibold text-warning-text">
              {selectedSubject.name} Curriculum — Coming Soon
            </p>
            <p className="mt-0.5 type-caption text-ink-secondary">
              {language === 'hinglish'
                ? `Abhi MVP v1 me JavaScript Beginner curriculum available hai. ${selectedSubject.name} track jald hi add hoga.`
                : `MVP v1 launches with the complete JavaScript Beginner track below. ${selectedSubject.name} lessons will be added in an upcoming release.`}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setSelectedSubjectId('javascript');
              clearNotice();
            }}
            className="inline-flex min-h-control w-full shrink-0 items-center justify-center rounded-control border border-border bg-surface px-4 type-small font-semibold text-brand hover:bg-subtle whitespace-nowrap transition-colors duration-200 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus sm:w-fit"
          >
            Switch to JavaScript
          </button>
        </div>
      )}

      {/* Row 3: JavaScript Subject Overview + Overall Progress + Continue CTA */}
      <SubjectOverviewCard
        subject={data.subject}
        language={language}
        onContinueLearning={handleContinueLearning}
      />

      {/* Row 4: Two-Column Workspace Split (Left: Level + Curriculum | Right: Journey + AI Assistant) */}
      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12 lg:gap-6">
        {/* Left Primary Column */}
        <div className="flex flex-col gap-5 lg:col-span-8 lg:gap-6">
          <LevelSelectorCard
            levels={data.levels}
            selectedLevel={selectedLevel}
            onSelectLevel={handleSelectLevel}
          />

          {selectedLevelOption && !selectedLevelOption.available && (
            <div className="flex flex-col gap-3 rounded-card border border-warning/30 bg-warning-bg p-card-mobile sm:flex-row sm:items-center sm:justify-between sm:p-card-tablet">
              <div className="min-w-0">
                <p className="type-small font-semibold text-warning-text">
                  JavaScript {selectedLevelOption.label} Track — Coming Soon
                </p>
                <p className="mt-0.5 type-caption text-ink-secondary">
                  MVP v1 starts with the complete 10-section JavaScript Beginner
                  curriculum below. You can switch back anytime with no level
                  restrictions.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedLevel('beginner')}
                className="inline-flex min-h-control w-full shrink-0 items-center justify-center rounded-control border border-border bg-surface px-4 type-small font-semibold text-brand hover:bg-subtle whitespace-nowrap transition-colors duration-200 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus sm:w-fit"
              >
                Switch to Beginner
              </button>
            </div>
          )}

          <CurriculumSectionList
            sections={filteredSections}
            totalSectionCount={data.subject.totalSections}
            language={language}
            selectedSectionId={activeSection.id}
            searchQuery={searchQuery}
            onSelectSection={handleSelectSection}
            onActionSection={handleActionSection}
            onContinueWhereLeftOff={handleContinueLearning}
            onClearSearch={() => setSearchQuery('')}
          />
        </div>

        {/* Right Supporting Column (2-col on tablet, stacked on mobile & desktop sidebar) */}
        <aside
          aria-label="Learning journey and section doubt assistant"
          className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:col-span-4 lg:grid-cols-1 lg:gap-6"
        >
          <LearningJourneyCard
            steps={data.journeySteps}
            language={language}
            onSelectStep={handleSelectJourneyStep}
          />

          <SectionAiAssistantCard
            selectedSection={activeSection}
            language={language}
            onQuestionSubmit={handleQuestionSubmit}
          />
        </aside>
      </div>
    </div>
  );
}
