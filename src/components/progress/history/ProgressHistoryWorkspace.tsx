'use client';

import {useEffect, useMemo, useState} from 'react';
import {
  CheckCircle2,
  ClipboardList,
  TrendingUp,
  Trophy,
} from 'lucide-react';
import {useWorkspace} from '@/components/layout';
import {
  computeHistoryPerformanceMetrics,
  computeHistoryTopicBreakdown,
  computeHistoryTrendPoints,
  filterHistoryByDateRange,
  filterHistoryByType,
  HISTORY_DATE_RANGES,
} from '@/data/progressHistory';
import type {
  HistoryDateRangeId,
  HistoryTabId,
  TestHistoryFilterType,
  TestHistoryRecord,
} from '@/types/progress';
import {AccuracySummary} from './AccuracySummary';
import {HistoryTopicPerformanceCard} from './HistoryTopicPerformanceCard';
import {ImprovementSummary} from './ImprovementSummary';
import {PerformanceMetricCard} from './PerformanceMetricCard';
import {PerformanceTrendChart} from './PerformanceTrendChart';
import {ProgressHistoryHeader} from './ProgressHistoryHeader';
import {ProgressQuickActions} from './ProgressQuickActions';
import {TestHistoryTable} from './TestHistoryTable';

const PAGE_SIZE = 5;
const FILTERS_STORAGE_KEY = 'eip-progress-history-filters-v1';

interface StoredFilters {
  dateRange: HistoryDateRangeId;
  typeFilter: TestHistoryFilterType;
}

interface ProgressHistoryWorkspaceProps {
  records: TestHistoryRecord[];
}

export function ProgressHistoryWorkspace({
  records,
}: ProgressHistoryWorkspaceProps) {
  const {searchQuery} = useWorkspace();

  const [activeTab, setActiveTab] = useState<HistoryTabId>('overview');
  const [dateRange, setDateRange] = useState<HistoryDateRangeId>('30d');
  const [typeFilter, setTypeFilter] = useState<TestHistoryFilterType>('all');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [showAllTopics, setShowAllTopics] = useState<boolean>(false);

  // Restore saved filter preferences cleanly
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(FILTERS_STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as Partial<StoredFilters>;
      if (
        parsed.dateRange === '7d' ||
        parsed.dateRange === '30d' ||
        parsed.dateRange === '90d' ||
        parsed.dateRange === 'all'
      ) {
        setDateRange(parsed.dateRange);
      }
      if (
        parsed.typeFilter === 'all' ||
        parsed.typeFilter === 'mock' ||
        parsed.typeFilter === 'topic' ||
        parsed.typeFilter === 'interview'
      ) {
        setTypeFilter(parsed.typeFilter);
      }
    } catch {
      // Ignore storage access failures cleanly
    }
  }, []);

  function persistFilters(nextRange: HistoryDateRangeId, nextType: TestHistoryFilterType) {
    try {
      window.localStorage.setItem(
        FILTERS_STORAGE_KEY,
        JSON.stringify({dateRange: nextRange, typeFilter: nextType}),
      );
    } catch {
      // Ignore storage errors
    }
  }

  function handleDateRangeChange(nextRange: HistoryDateRangeId) {
    setDateRange(nextRange);
    setCurrentPage(1);
    persistFilters(nextRange, typeFilter);
  }

  function handleTypeFilterChange(nextType: TestHistoryFilterType) {
    setTypeFilter(nextType);
    setCurrentPage(1);
    persistFilters(dateRange, nextType);
  }

  function handleResetFilters() {
    setDateRange('all');
    setTypeFilter('all');
    setCurrentPage(1);
    persistFilters('all', 'all');
  }

  function handleSelectTab(tab: HistoryTabId) {
    setActiveTab(tab);

    if (tab === 'overview') {
      window.scrollTo({top: 0, behavior: 'smooth'});
      return;
    }

    if (tab === 'topics') {
      setShowAllTopics(true);
      window.setTimeout(() => {
        document
          .getElementById('section-topic-performance')
          ?.scrollIntoView({behavior: 'smooth', block: 'start'});
      }, 40);
      return;
    }

    const sectionId =
      tab === 'history' ? 'section-test-history' : 'section-improvement';
    document
      .getElementById(sectionId)
      ?.scrollIntoView({behavior: 'smooth', block: 'start'});
  }

  // Date-scoped records drive Overview Metrics, Trend Chart, Accuracy, Topic Breakdown & Improvement
  const dateScopedRecords = useMemo(
    () => filterHistoryByDateRange(records, dateRange),
    [records, dateRange],
  );

  // Table records additionally apply Test Type filter and global header search query
  const filteredTableRecords = useMemo(() => {
    const byType = filterHistoryByType(dateScopedRecords, typeFilter);
    const q = searchQuery.trim().toLowerCase();
    if (!q) return byType;
    return byType.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.topic.toLowerCase().includes(q),
    );
  }, [dateScopedRecords, searchQuery, typeFilter]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredTableRecords.length / PAGE_SIZE),
  );
  const safePage = Math.max(1, Math.min(currentPage, totalPages));

  const paginatedRecords = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filteredTableRecords.slice(start, start + PAGE_SIZE);
  }, [filteredTableRecords, safePage]);

  const metrics = useMemo(
    () => computeHistoryPerformanceMetrics(dateScopedRecords),
    [dateScopedRecords],
  );

  const trendPoints = useMemo(
    () => computeHistoryTrendPoints(dateScopedRecords),
    [dateScopedRecords],
  );

  const topicBreakdown = useMemo(
    () => computeHistoryTopicBreakdown(dateScopedRecords),
    [dateScopedRecords],
  );

  const activeRangeMeta =
    HISTORY_DATE_RANGES.find((item) => item.id === dateRange) ??
    HISTORY_DATE_RANGES[1];

  const improvementValue = `${metrics.improvementDelta >= 0 ? '+' : ''}${metrics.improvementDelta}%`;

  return (
    <div className="flex flex-col gap-field-gap">
      {/* Page Header + Breadcrumb + Section Tabs */}
      <ProgressHistoryHeader
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
      />

      {/* Main Two-Column Responsive Layout */}
      <div className="flex flex-col gap-field-gap lg:flex-row lg:items-start">
        {/* Left Primary Column */}
        <div className="flex min-w-0 flex-1 flex-col gap-field-gap">
          {/* 4 Overview Metric Cards */}
          <section
            id="section-overview"
            aria-label="Performance overview metrics"
            className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-4"
          >
            <PerformanceMetricCard
              value={String(metrics.testsAttempted)}
              label="Tests Attempted"
              tone="brand"
              icon={<ClipboardList className="h-icon-md w-icon-md" strokeWidth={2} />}
            />

            <PerformanceMetricCard
              value={String(metrics.testsCompleted)}
              label="Tests Completed"
              tone="success"
              icon={<CheckCircle2 className="h-icon-md w-icon-md" strokeWidth={2} />}
            />

            <PerformanceMetricCard
              value={`${metrics.averageScore}%`}
              label="Average Score"
              tone="warning"
              icon={<Trophy className="h-icon-md w-icon-md" strokeWidth={2} />}
            />

            <PerformanceMetricCard
              value={improvementValue}
              label="Improvement"
              subLabel={`(${activeRangeMeta.shortWindowLabel})`}
              tone="info"
              valueTone={metrics.improvementDelta >= 0 ? 'success' : 'warning'}
              icon={<TrendingUp className="h-icon-md w-icon-md" strokeWidth={2} />}
            />
          </section>

          {/* Performance Trend Line Chart */}
          <PerformanceTrendChart
            points={trendPoints}
            dateRange={dateRange}
            onDateRangeChange={handleDateRangeChange}
          />

          {/* Test History Table + Filters + Pagination */}
          <TestHistoryTable
            records={paginatedRecords}
            hasAnyRecords={records.length > 0}
            totalFilteredCount={filteredTableRecords.length}
            typeFilter={typeFilter}
            dateRange={dateRange}
            currentPage={safePage}
            totalPages={totalPages}
            pageSize={PAGE_SIZE}
            onTypeFilterChange={handleTypeFilterChange}
            onDateRangeChange={handleDateRangeChange}
            onPageChange={setCurrentPage}
            onResetFilters={handleResetFilters}
          />
        </div>

        {/* Right Sidebar Column */}
        <aside
          aria-label="Performance summary, topic breakdown, recent improvement, and quick actions"
          className="flex w-full flex-col gap-field-gap lg:w-80 lg:shrink-0"
        >
          <AccuracySummary metrics={metrics} />

          <HistoryTopicPerformanceCard
            topics={topicBreakdown}
            showAll={showAllTopics}
            onToggleShowAll={() => setShowAllTopics((prev) => !prev)}
          />

          <ImprovementSummary
            metrics={metrics}
            windowLabel={activeRangeMeta.label}
          />

          <ProgressQuickActions />
        </aside>
      </div>
    </div>
  );
}
