'use client';

import {useRouter} from 'next/navigation';
import {useMemo, useState} from 'react';
import {Compass, Layers, X} from 'lucide-react';
import {useWorkspace} from '@/components/layout';
import {AlertBanner} from '@/components/ui/AlertBanner';
import {Button} from '@/components/ui/Button';
import {computeSubjectOverviewFromSections} from '@/data/learn';
import {useSharedLearningContext} from '@/lib/useSharedLearningContext';
import type {
  CurriculumSectionItem,
  LearnPageData,
  LearningJourneyStep,
  LearningLanguage,
  LearningLevelId,
  LearningLevelOption,
} from '@/types/learn';
import {CurriculumSectionList} from './CurriculumSectionList';
import {ExplorePathsModal} from './ExplorePathsModal';
import {LearnHeaderBar} from './LearnHeaderBar';
import {LearningContextCard} from './LearningContextCard';
import {LearningJourneyCard} from './LearningJourneyCard';
import {LevelSelectorCard} from './LevelSelectorCard';
import {SectionAiAssistantCard} from './SectionAiAssistantCard';
import {SubjectOverviewCard} from './SubjectOverviewCard';

interface LearnViewProps {
  data: LearnPageData;
}

export function LearnView({data}: LearnViewProps) {
  const router = useRouter();
  const {searchQuery, setSearchQuery, statusMessage, notify, clearNotice} =
    useWorkspace();

  const learningPaths = useMemo(
    () => data.learningPaths ?? [],
    [data.learningPaths],
  );
  const subjectCatalog = useMemo(
    () => data.subjectCatalog ?? {},
    [data.subjectCatalog],
  );
  const sectionsBySubject = useMemo(
    () => data.sectionsBySubject ?? {},
    [data.sectionsBySubject],
  );
  const userContext = data.userContext;

  const [language, setLanguage] = useState<LearningLanguage>('english');
  const [isExploreOpen, setIsExploreOpen] = useState(false);
  const [sectionBySubjectLevel, setSectionBySubjectLevel] = useState<
    Record<string, string>
  >({});

  const {
    enrolledPathIds,
    enrolledPaths,
    activePath,
    mappedSubjects,
    selectedSubjectAdminId,
    selectedSubject,
    levelBySubject,
    setLevelBySubject,
    displayCategoryName,
    displaySubcategoryName,
    selectPath,
    selectSubject,
    selectOrEnrollPath,
    unenrollPath,
  } = useSharedLearningContext({
    learningPaths,
    subjectCatalog,
    userContext,
  });

  const selectedLevel: LearningLevelId = useMemo(() => {
    if (!selectedSubjectAdminId) return 'beginner';
    return levelBySubject[selectedSubjectAdminId] ?? 'beginner';
  }, [selectedSubjectAdminId, levelBySubject]);

  const dynamicLevels: LearningLevelOption[] = useMemo(() => {
    if (data.levels.length === 0) return [];
    const subjectMap = sectionsBySubject[selectedSubjectAdminId];
    return data.levels.map((level) => {
      const levelSections = subjectMap?.[level.id];
      const hasContent =
        Boolean(levelSections && levelSections.length > 0) ||
        (level.id === 'beginner' && selectedSubjectAdminId === 'subject-002');
      return {
        ...level,
        available: hasContent,
        badgeText: hasContent ? undefined : level.badgeText ?? 'Coming Soon',
      };
    });
  }, [data.levels, sectionsBySubject, selectedSubjectAdminId]);

  const selectedLevelOption = useMemo(
    () =>
      dynamicLevels.find((lvl) => lvl.id === selectedLevel) ?? dynamicLevels[0],
    [dynamicLevels, selectedLevel],
  );

  // Sections reflect active Subject + available Level (falling back to Beginner sections when previewing a Coming Soon level, matching existing Learn behavior).
  const activeLevelSections = useMemo<CurriculumSectionItem[]>(() => {
    if (!selectedSubjectAdminId) return [];
    const subjectMap = sectionsBySubject[selectedSubjectAdminId];
    if (!subjectMap) return [];
    if (selectedLevelOption?.available) {
      return subjectMap[selectedLevel] ?? [];
    }
    return subjectMap.beginner ?? [];
  }, [sectionsBySubject, selectedSubjectAdminId, selectedLevel, selectedLevelOption]);

  const subjectOverview = useMemo(() => {
    if (!selectedSubject) return null;
    const effectiveLevelLabel = selectedLevelOption?.available
      ? selectedLevelOption.label
      : 'Beginner';
    return computeSubjectOverviewFromSections(
      selectedSubject,
      effectiveLevelLabel,
      activeLevelSections,
    );
  }, [selectedSubject, selectedLevelOption, activeLevelSections]);

  const sectionContextKey = `${selectedSubjectAdminId}:${selectedLevel}`;

  const activeSection = useMemo(() => {
    if (activeLevelSections.length === 0) return undefined;
    const savedSectionId = sectionBySubjectLevel[sectionContextKey];
    if (savedSectionId) {
      const matched = activeLevelSections.find(
        (sec) => sec.id === savedSectionId,
      );
      if (matched) return matched;
    }
    return (
      activeLevelSections.find((sec) => sec.status === 'in-progress') ??
      activeLevelSections[0]
    );
  }, [activeLevelSections, sectionBySubjectLevel, sectionContextKey]);

  const resumeSection = useMemo(
    () =>
      activeLevelSections.find((section) => section.status === 'in-progress') ??
      activeLevelSections.find((section) => section.status === 'not-started') ??
      activeLevelSections[0],
    [activeLevelSections],
  );

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredSections = useMemo(
    () =>
      normalizedQuery
        ? activeLevelSections.filter(
            (section) =>
              section.title.toLowerCase().includes(normalizedQuery) ||
              section.description.toLowerCase().includes(normalizedQuery) ||
              section.hinglishDescription
                .toLowerCase()
                .includes(normalizedQuery) ||
              `section ${section.order}`.includes(normalizedQuery),
          )
        : activeLevelSections,
    [activeLevelSections, normalizedQuery],
  );

  function handleLanguageChange(nextLanguage: LearningLanguage) {
    setLanguage(nextLanguage);
    notify(
      nextLanguage === 'hinglish'
        ? 'Switched learning language preview to Hinglish (EN + Hindi).'
        : 'Switched learning language preview to English.',
    );
  }

  function handleSelectPath(nextPathId: string) {
    selectPath(nextPathId);
    clearNotice();
  }

  function handleSelectSubject(nextSubjectAdminId: string) {
    selectSubject(nextSubjectAdminId);
    clearNotice();
  }

  function handleSelectOrEnrollPath(pathId: string) {
    const {enrolledNow, path: targetPath} = selectOrEnrollPath(pathId);
    if (!targetPath) return;

    if (enrolledNow) {
      notify(
        `Enrolled in ${targetPath.name} (${targetPath.categoryName} › ${targetPath.subcategoryName}).`,
      );
    } else {
      notify(`Switched active Learning Path to ${targetPath.name}.`);
    }
  }

  function handleUnenrollPath(pathId: string) {
    const targetPath = unenrollPath(pathId);
    if (targetPath) {
      notify(
        `Removed ${targetPath.name} from enrolled paths. Your subject progress remains preserved.`,
      );
    }
  }

  function handleSelectLevel(level: LearningLevelOption) {
    if (selectedSubjectAdminId) {
      setLevelBySubject((prev) => ({
        ...prev,
        [selectedSubjectAdminId]: level.id,
      }));
    }

    if (!level.available) {
      notify(
        `${selectedSubject?.name ?? 'Subject'} ${level.label} track is Coming Soon. Beginner level is currently available with no experience restrictions.`,
      );
      return;
    }

    notify(
      `Selected ${level.label} level for ${selectedSubject?.name ?? 'Subject'} — showing ${activeLevelSections.length} sections.`,
    );
  }

  function handleSelectSection(section: CurriculumSectionItem) {
    setSectionBySubjectLevel((prev) => ({
      ...prev,
      [sectionContextKey]: section.id,
    }));
    clearNotice();
  }

  function navigateToSectionLesson(section: CurriculumSectionItem) {
    if (selectedSubject?.hasInteractiveLessons) {
      const targetSubjectSlug = selectedSubject.slug ?? 'javascript';
      const targetLevelSlug = selectedLevelOption?.available
        ? selectedLevelOption.id
        : 'beginner';
      router.push(
        `/learn/${targetSubjectSlug}/${targetLevelSlug}/${section.id}`,
      );
      return;
    }

    notify(
      `Interactive lessons for ${selectedSubject?.name ?? 'this subject'} (${section.title}) are scheduled for the next content release. Select JavaScript to open interactive lessons now.`,
    );
  }

  function handleActionSection(section: CurriculumSectionItem) {
    setSectionBySubjectLevel((prev) => ({
      ...prev,
      [sectionContextKey]: section.id,
    }));
    clearNotice();
    navigateToSectionLesson(section);
  }

  function handleContinueLearning() {
    clearNotice();
    const targetSection = activeSection ?? resumeSection;
    if (!targetSection) {
      notify('No curriculum sections are loaded yet.');
      return;
    }
    navigateToSectionLesson(targetSection);
  }

  function handleSelectJourneyStep(step: LearningJourneyStep) {
    if (step.id === 'step-learn') {
      const curriculumEl = document.getElementById('curriculum-heading');
      curriculumEl?.scrollIntoView({behavior: 'smooth', block: 'start'});
      clearNotice();
      return;
    }
    if (step.id === 'step-ask-ai') {
      const assistantEl = document.getElementById('section-ai-assistant');
      assistantEl?.scrollIntoView({behavior: 'smooth', block: 'center'});
      clearNotice();
      return;
    }
    if (step.id === 'step-practice') {
      router.push('/practice');
      return;
    }
    if (step.id === 'step-review') {
      router.push('/revision');
      return;
    }
    notify(`${step.title}: ${step.description}`);
  }

  function handleQuestionSubmit(
    question: string,
    section: CurriculumSectionItem,
  ) {
    notify(
      `Question saved for ${selectedSubject?.name ?? 'Subject'} — Section ${section.order} (${section.title}): "${question}".`,
    );
  }

  const hasEnrolledPaths = enrolledPaths.length > 0;

  return (
    <div className="flex flex-col gap-5 lg:gap-6">
      {/* Section 1: Breadcrumbs, Page Heading & Language Toggle */}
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

      {/* Section 2: Learning Context Bar */}
      <LearningContextCard
        categoryName={displayCategoryName}
        subcategoryName={displaySubcategoryName}
        enrolledPaths={enrolledPaths}
        activePathId={activePath?.id ?? ''}
        mappedSubjects={mappedSubjects}
        selectedSubjectAdminId={selectedSubjectAdminId}
        language={language}
        onSelectPath={handleSelectPath}
        onSelectSubject={handleSelectSubject}
        onOpenExplorePaths={() => setIsExploreOpen(true)}
      />

      {/* Empty State for Unenrolled / New Learners */}
      {!hasEnrolledPaths ? (
        <section
          aria-labelledby="empty-learning-journey-title"
          className="rounded-card border border-border bg-surface p-8 text-center shadow-card sm:p-10"
        >
          <span
            aria-hidden="true"
            className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-card-compact bg-brand-soft text-brand"
          >
            <Compass className="h-6 w-6" strokeWidth={1.85} />
          </span>
          <h2
            id="empty-learning-journey-title"
            className="mt-4 type-h3 font-bold text-ink"
          >
            Start Your Learning Journey
          </h2>
          <p className="mx-auto mt-1.5 max-w-md type-small text-ink-secondary">
            Explore learning paths recommended for you, or discover something new.
          </p>
          <div className="mt-5 flex justify-center">
            <Button
              type="button"
              variant="primary"
              size="md"
              leftIcon={<Compass className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />}
              onClick={() => setIsExploreOpen(true)}
            >
              Explore Learning Paths
            </Button>
          </div>
        </section>
      ) : mappedSubjects.length === 0 ? (
        <section className="rounded-card border border-border bg-surface p-8 text-center shadow-card">
          <span
            aria-hidden="true"
            className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-card-compact bg-brand-soft text-brand"
          >
            <Layers className="h-6 w-6" strokeWidth={1.85} />
          </span>
          <h2 className="mt-4 type-h3 font-bold text-ink">
            No Subjects Mapped to {activePath?.name}
          </h2>
          <p className="mx-auto mt-1.5 max-w-md type-small text-ink-secondary">
            Subjects are not currently available for this Learning Path. Switch to another enrolled path or explore other paths.
          </p>
          <div className="mt-5 flex justify-center">
            <Button
              type="button"
              variant="primary"
              size="md"
              onClick={() => setIsExploreOpen(true)}
            >
              Explore Learning Paths
            </Button>
          </div>
        </section>
      ) : (
        <>
          {/* Section 3: Dynamic Subject Overview Banner + Overall Progress + Continue CTA */}
          <SubjectOverviewCard
            subject={subjectOverview}
            language={language}
            onContinueLearning={handleContinueLearning}
          />

          {/* Main Workspace Grid: Left (Level + Curriculum) | Right (Journey + Ask AI) */}
          <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12 lg:gap-6">
            {/* Left Primary Column */}
            <div className="flex flex-col gap-5 lg:col-span-8 lg:gap-6">
              {/* Section 4: Learning Level Selection */}
              <LevelSelectorCard
                levels={dynamicLevels}
                selectedLevel={selectedLevel}
                onSelectLevel={handleSelectLevel}
              />

              {selectedLevelOption && !selectedLevelOption.available && (
                <div className="flex flex-col gap-3 rounded-card border border-warning/30 bg-warning-bg p-card-mobile sm:flex-row sm:items-center sm:justify-between sm:p-card-tablet">
                  <div className="min-w-0">
                    <p className="type-small font-semibold text-warning-text">
                      {selectedSubject?.name ?? 'Subject'}{' '}
                      {selectedLevelOption.label} Track — Coming Soon
                    </p>
                    <p className="mt-0.5 type-caption text-ink-secondary">
                      This level is currently in preparation. The Beginner curriculum remains available below with no level restrictions.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      if (selectedSubjectAdminId) {
                        setLevelBySubject((prev) => ({
                          ...prev,
                          [selectedSubjectAdminId]: 'beginner',
                        }));
                      }
                    }}
                    className="inline-flex min-h-control w-full shrink-0 items-center justify-center rounded-control border border-border bg-surface px-4 type-small font-semibold text-brand hover:bg-subtle whitespace-nowrap transition-colors duration-200 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus sm:w-fit"
                  >
                    Switch to Beginner
                  </button>
                </div>
              )}

              {/* Section 5: Dynamic Curriculum */}
              <CurriculumSectionList
                subjectName={selectedSubject?.name ?? 'JavaScript'}
                levelLabel={
                  selectedLevelOption?.available
                    ? selectedLevelOption.label
                    : 'Beginner'
                }
                sections={filteredSections}
                totalSectionCount={
                  subjectOverview?.totalSections ?? activeLevelSections.length
                }
                language={language}
                selectedSectionId={activeSection?.id ?? ''}
                searchQuery={searchQuery}
                onSelectSection={handleSelectSection}
                onActionSection={handleActionSection}
                onContinueWhereLeftOff={handleContinueLearning}
                onClearSearch={() => setSearchQuery('')}
              />
            </div>

            {/* Right Supporting Column */}
            <aside
              aria-label="Learning journey and section doubt assistant"
              className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:col-span-4 lg:grid-cols-1 lg:gap-6"
            >
              {/* Section 6: Your Learning Journey */}
              <LearningJourneyCard
                steps={data.journeySteps}
                language={language}
                onSelectStep={handleSelectJourneyStep}
              />

              {/* Section 7: Ask AI Panel */}
              <SectionAiAssistantCard
                subjectName={selectedSubject?.name ?? 'JavaScript'}
                selectedSection={activeSection ?? null}
                language={language}
                onQuestionSubmit={handleQuestionSubmit}
              />
            </aside>
          </div>
        </>
      )}

      {/* Cross-Category Explore Learning Paths Modal */}
      <ExplorePathsModal
        isOpen={isExploreOpen}
        onClose={() => setIsExploreOpen(false)}
        signupCategoryId={userContext?.signupCategoryId ?? 'cat-003'}
        categories={data.categories ?? []}
        subcategories={data.subcategories ?? []}
        learningPaths={learningPaths}
        subjectCatalog={subjectCatalog}
        enrolledPathIds={enrolledPathIds}
        activePathId={activePath?.id ?? ''}
        onSelectOrEnrollPath={handleSelectOrEnrollPath}
        onUnenrollPath={handleUnenrollPath}
      />
    </div>
  );
}
