import {getInterviewQuestionByIdUniversal} from '@/lib/interviewQuestionBank';
import type {
  InterviewPerformanceTone,
  InterviewQuestion,
  InterviewQuestionReviewItem,
  InterviewResultAnalytics,
  InterviewRevisionTopic,
  InterviewSession,
  InterviewTopicPerformance,
} from '@/types/interview';

const TOPIC_REVISION_GUIDANCE: Record<string, string> = {
  functions: 'Review lexical scope, call/apply/bind, and arrow function context',
  closures: 'Practice lexical environment diagrams and common loop pitfalls',
  promises: 'Practice promise chaining, combinators, and rejection propagation',
  'async-await': 'Practice with real async error-handling and parallel execution',
  'error-handling': 'Review try/catch boundaries and custom error patterns',
  'event-loop': 'Review execution flow, microtasks vs macrotasks, and examples',
  hoisting: 'Review temporal dead zone and function vs variable hoisting',
  others: 'Revisit prototypes, equality coercion, and immutability concepts',
  'arrays-strings': 'Practice two-pointer and frequency-map coding patterns',
  'objects-recursion': 'Review deep cloning and base-case recursion traces',
  'async-coding': 'Implement debounce, throttle, and concurrency limiters',
  'dom-events': 'Review event delegation, bubbling, and cleanup patterns',
  'frontend-architecture': 'Review state boundaries, modularity, and data flow',
  'caching-performance': 'Practice memoization, caching layers, and rendering budgets',
  'api-design': 'Review pagination, idempotency, and retry strategies',
  'scalability-basics': 'Review load distribution, queues, and fault tolerance',
  'core-js': 'Practice explaining fundamentals clearly with concise examples',
  'problem-solving': 'Walk through edge cases and time/space trade-offs aloud',
  'scenario-based': 'Structure debugging and trade-off answers step by step',
  'behavioral-tech': 'Prepare concise STAR-format project stories',
};

function getTopicRevisionSuggestion(topicId: string): string {
  return (
    TOPIC_REVISION_GUIDANCE[topicId] ??
    'Review core concepts and practice explaining with real examples'
  );
}

/**
 * Computes complete Interview Review / Result analytics from a completed
 * (or saved) InterviewSession and its resolved question bank entries.
 */
export function buildInterviewResultAnalytics(
  session: InterviewSession,
): InterviewResultAnalytics {
  const resolvedQuestions: InterviewQuestion[] = session.questionIds
    .map((id) => getInterviewQuestionByIdUniversal(id))
    .filter((item): item is InterviewQuestion => Boolean(item));

  const questionItems: InterviewQuestionReviewItem[] = resolvedQuestions.map(
    (question, index) => {
      const userAnswer = session.answers[question.id]?.text ?? '';
      const assessment = session.assessments[question.id];
      const confidence = assessment?.confidence ?? null;
      const markedForRevision = Boolean(assessment?.markedForRevision);
      const isReviewed =
        userAnswer.trim().length > 0 ||
        confidence !== null ||
        markedForRevision;

      return {
        index: index + 1,
        question,
        userAnswer,
        confidence,
        markedForRevision,
        isReviewed,
      };
    },
  );

  const totalQuestions = questionItems.length;
  const reviewedCount = questionItems.filter((item) => item.isReviewed).length;
  const answeredCount = questionItems.filter(
    (item) => item.userAnswer.trim().length > 0,
  ).length;
  const confidentCount = questionItems.filter(
    (item) => item.confidence === 'confident',
  ).length;
  const needRevisionCount = questionItems.filter(
    (item) => item.confidence === 'need-revision',
  ).length;
  const markedForRevisionCount = questionItems.filter(
    (item) => item.markedForRevision,
  ).length;

  const reviewedPercentage =
    totalQuestions > 0 ? Math.round((reviewedCount / totalQuestions) * 100) : 0;

  // Group questions by topic in session order
  const topicBuckets = new Map<
    string,
    {
      topicId: string;
      topicLabel: string;
      items: InterviewQuestionReviewItem[];
    }
  >();

  for (const item of questionItems) {
    const existing = topicBuckets.get(item.question.topicId);
    if (existing) {
      existing.items.push(item);
    } else {
      topicBuckets.set(item.question.topicId, {
        topicId: item.question.topicId,
        topicLabel: item.question.topicLabel,
        items: [item],
      });
    }
  }

  const topicPerformance: InterviewTopicPerformance[] = Array.from(
    topicBuckets.values(),
  ).map((bucket) => {
    const topicTotal = bucket.items.length;
    const topicConfident = bucket.items.filter(
      (item) => item.confidence === 'confident',
    ).length;
    const topicNeedRevision = bucket.items.filter(
      (item) => item.confidence === 'need-revision',
    ).length;
    const topicMarked = bucket.items.filter(
      (item) => item.markedForRevision,
    ).length;
    const topicAnsweredUnrated = bucket.items.filter(
      (item) => item.confidence === null && item.userAnswer.trim().length > 0,
    ).length;

    const weightedScore = topicConfident + topicAnsweredUnrated * 0.5;
    const percentage =
      topicTotal > 0 ? Math.round((weightedScore / topicTotal) * 100) : 0;

    return {
      topicId: bucket.topicId,
      topicLabel: bucket.topicLabel,
      totalQuestions: topicTotal,
      confidentCount: topicConfident,
      needRevisionCount: topicNeedRevision,
      markedForRevisionCount: topicMarked,
      percentage,
    };
  });

  const topicsToRevise: InterviewRevisionTopic[] = topicPerformance
    .filter(
      (topic) =>
        topic.needRevisionCount > 0 ||
        topic.markedForRevisionCount > 0 ||
        topic.percentage < 75,
    )
    .map((topic) => ({
      topicId: topic.topicId,
      topicLabel: topic.topicLabel,
      suggestion: getTopicRevisionSuggestion(topic.topicId),
    }));

  const confidenceRatio =
    totalQuestions > 0 ? confidentCount / totalQuestions : 0;

  let performanceTitle = 'Good Performance!';
  let performanceSubtitle =
    'You have a solid understanding of the topic. Keep practicing the weak areas to improve further.';
  let performanceTone: InterviewPerformanceTone = 'success';

  if (confidenceRatio >= 0.8 && needRevisionCount === 0) {
    performanceTitle = 'Excellent Performance!';
    performanceSubtitle =
      'You showed strong command across the session. Review any bookmarked notes to stay interview-ready.';
    performanceTone = 'success';
  } else if (confidenceRatio >= 0.5 || reviewedPercentage >= 70) {
    performanceTitle = 'Good Performance!';
    performanceSubtitle =
      'You have a solid understanding of the topic. Keep practicing the weak areas to improve further.';
    performanceTone = 'success';
  } else {
    performanceTitle = 'Keep Practicing!';
    performanceSubtitle =
      'You made a good start. Review the model answers below and focus on the revision topics to build confidence.';
    performanceTone = 'warning';
  }

  const totalEstimatedSeconds = Math.max(60, session.config.estimatedMinutes * 60);
  const timeTakenSeconds = Math.max(
    0,
    Math.min(totalEstimatedSeconds, totalEstimatedSeconds - session.remainingSeconds),
  );

  return {
    totalQuestions,
    reviewedCount,
    reviewedPercentage,
    answeredCount,
    confidentCount,
    needRevisionCount,
    markedForRevisionCount,
    timeTakenSeconds,
    totalEstimatedSeconds,
    performanceTitle,
    performanceSubtitle,
    performanceTone,
    questionItems,
    topicPerformance,
    topicsToRevise,
  };
}
