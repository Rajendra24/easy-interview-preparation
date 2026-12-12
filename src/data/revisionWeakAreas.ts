import type {
  ImprovementPlanStep,
  WeakAreaTopicDetail,
  WeakPracticeQuestion,
} from '@/types/revision';

export const WEAK_AREA_TOPICS: WeakAreaTopicDetail[] = [
  {
    slug: 'async-javascript',
    legacyId: 'weak-async-js',
    badgeText: 'JS',
    title: 'Async JavaScript',
    subtitle: 'Promises, async/await, error handling',
    previousScorePercent: 42,
    severity: 'critical',
    tone: 'warning',
    linkedRevisionTopicSlug: 'async-javascript',
    estimatedMinutes: 14,
    questions: [
      {
        id: 'wa-async-1',
        weakTopicSlug: 'async-javascript',
        weakTopicTitle: 'Async JavaScript',
        question: 'What is a Promise in JavaScript?',
        options: [
          {id: 'a', label: 'A', text: 'A function that runs asynchronously in a separate thread'},
          {id: 'b', label: 'B', text: 'An object that represents the eventual completion or failure of an asynchronous operation'},
          {id: 'c', label: 'C', text: 'A method to handle multiple synchronous callbacks'},
          {id: 'd', label: 'D', text: 'A type of loop used for asynchronous code'},
        ],
        correctOptionId: 'b',
        explanation:
          'A Promise is an object representing the eventual result (fulfilled value or rejection reason) of an asynchronous operation, replacing deeply nested callbacks.',
      },
      {
        id: 'wa-async-2',
        weakTopicSlug: 'async-javascript',
        weakTopicTitle: 'Async JavaScript',
        question: 'What will be the console output order of this snippet?',
        codeSnippet: `console.log("A");\nsetTimeout(() => console.log("B"), 0);\nPromise.resolve().then(() => console.log("C"));\nconsole.log("D");`,
        options: [
          {id: 'a', label: 'A', text: 'A, B, C, D'},
          {id: 'b', label: 'B', text: 'A, D, B, C'},
          {id: 'c', label: 'C', text: 'A, D, C, B'},
          {id: 'd', label: 'D', text: 'C, A, D, B'},
        ],
        correctOptionId: 'c',
        explanation:
          'Synchronous statements ("A", "D") run first. Then the Event Loop drains the microtask queue ("C") before running the macrotask timer ("B").',
      },
      {
        id: 'wa-async-3',
        weakTopicSlug: 'async-javascript',
        weakTopicTitle: 'Async JavaScript',
        question: 'What does an async function always return?',
        options: [
          {id: 'a', label: 'A', text: 'Undefined unless await is used'},
          {id: 'b', label: 'B', text: 'A Promise'},
          {id: 'c', label: 'C', text: 'A synchronous primitive value'},
          {id: 'd', label: 'D', text: 'An EventEmitter instance'},
        ],
        correctOptionId: 'b',
        explanation:
          'Every function marked with async automatically wraps its return value in a resolved Promise (or a rejected Promise if an error is thrown).',
      },
      {
        id: 'wa-async-4',
        weakTopicSlug: 'async-javascript',
        weakTopicTitle: 'Async JavaScript',
        question: 'Which Promise combinator waits for all promises to finish even if some reject?',
        options: [
          {id: 'a', label: 'A', text: 'Promise.all()'},
          {id: 'b', label: 'B', text: 'Promise.race()'},
          {id: 'c', label: 'C', text: 'Promise.allSettled()'},
          {id: 'd', label: 'D', text: 'Promise.resolve()'},
        ],
        correctOptionId: 'c',
        explanation:
          'Promise.allSettled() never short-circuits; it waits for every promise to settle and returns an array of { status, value | reason } objects.',
      },
      {
        id: 'wa-async-5',
        weakTopicSlug: 'async-javascript',
        weakTopicTitle: 'Async JavaScript',
        question: 'How should rejected Promises be handled inside an async function using await?',
        options: [
          {id: 'a', label: 'A', text: 'Wrap the await expression inside a try...catch block'},
          {id: 'b', label: 'B', text: 'Use an if/else statement around await'},
          {id: 'c', label: 'C', text: 'Errors inside async functions are ignored automatically'},
          {id: 'd', label: 'D', text: 'Add a break keyword before await'},
        ],
        correctOptionId: 'a',
        explanation:
          'When an awaited Promise rejects, await throws the rejection reason, which can be caught cleanly using try...catch.',
      },
      {
        id: 'wa-async-6',
        weakTopicSlug: 'async-javascript',
        weakTopicTitle: 'Async JavaScript',
        question: 'How many times can a Promise transition from pending to settled?',
        options: [
          {id: 'a', label: 'A', text: 'Once — once fulfilled or rejected, its state is immutable'},
          {id: 'b', label: 'B', text: 'Twice — once fulfilled, then optionally rejected'},
          {id: 'c', label: 'C', text: 'Unlimited times via resolve()'},
          {id: 'd', label: 'D', text: 'It resets after each .then() call'},
        ],
        correctOptionId: 'a',
        explanation:
          'Promises settle only once. Subsequent calls to resolve() or reject() inside the executor are ignored.',
      },
      {
        id: 'wa-async-7',
        weakTopicSlug: 'async-javascript',
        weakTopicTitle: 'Async JavaScript',
        question: 'What happens if you call two independent async requests sequentially with two awaits instead of Promise.all?',
        options: [
          {id: 'a', label: 'A', text: 'It causes a syntax error'},
          {id: 'b', label: 'B', text: 'The second request waits for the first to finish, increasing total wait time'},
          {id: 'c', label: 'C', text: 'Both requests automatically merge into one network call'},
          {id: 'd', label: 'D', text: 'The first request gets cancelled'},
        ],
        correctOptionId: 'b',
        explanation:
          'Sequential awaits create a waterfall. Launching independent Promises concurrently with Promise.all([req1, req2]) reduces total latency.',
      },
      {
        id: 'wa-async-8',
        weakTopicSlug: 'async-javascript',
        weakTopicTitle: 'Async JavaScript',
        question: 'Which queue does Promise.prototype.then() schedule its callback into?',
        options: [
          {id: 'a', label: 'A', text: 'Call Stack directly'},
          {id: 'b', label: 'B', text: 'Microtask Queue'},
          {id: 'c', label: 'C', text: 'Timer / Macrotask Queue'},
          {id: 'd', label: 'D', text: 'Render Paint Queue'},
        ],
        correctOptionId: 'b',
        explanation:
          'Promise reactions (.then, .catch, .finally) are placed in the Microtask Queue, which runs right after the current call stack empties.',
      },
      {
        id: 'wa-async-9',
        weakTopicSlug: 'async-javascript',
        weakTopicTitle: 'Async JavaScript',
        question: 'What does Promise.prototype.finally() receive as an argument?',
        options: [
          {id: 'a', label: 'A', text: 'The resolved value'},
          {id: 'b', label: 'B', text: 'The error object'},
          {id: 'c', label: 'C', text: 'No arguments — it runs cleanup regardless of outcome'},
          {id: 'd', label: 'D', text: 'A boolean indicating success'},
        ],
        correctOptionId: 'c',
        explanation:
          '.finally() takes a callback with no arguments because it does not distinguish between fulfillment and rejection—ideal for hiding loading spinners.',
      },
      {
        id: 'wa-async-10',
        weakTopicSlug: 'async-javascript',
        weakTopicTitle: 'Async JavaScript',
        question: 'What does Promise.race() resolve or reject with?',
        options: [
          {id: 'a', label: 'A', text: 'Only the first fulfilled promise, ignoring rejections'},
          {id: 'b', label: 'B', text: 'The outcome of whichever promise settles first (fulfilled or rejected)'},
          {id: 'c', label: 'C', text: 'An array of all promise results sorted by speed'},
          {id: 'd', label: 'D', text: 'The slowest promise in the array'},
        ],
        correctOptionId: 'b',
        explanation:
          'Promise.race() settles as soon as the very first promise in the iterable fulfills OR rejects. (Promise.any() ignores rejections until one fulfills.)',
      },
    ],
  },
  {
    slug: 'closures',
    legacyId: 'weak-closures',
    badgeText: '{ }',
    title: 'Closures',
    subtitle: 'Scope, lexical environment, use cases',
    previousScorePercent: 50,
    severity: 'moderate',
    tone: 'accent',
    linkedRevisionTopicSlug: 'functions-scope',
    estimatedMinutes: 12,
    questions: [
      {
        id: 'wa-clo-1',
        weakTopicSlug: 'closures',
        weakTopicTitle: 'Closures',
        question: 'What is a closure in JavaScript?',
        options: [
          {id: 'a', label: 'A', text: 'A syntax rule for closing curly braces in blocks'},
          {id: 'b', label: 'B', text: 'A function bundled with references to its surrounding lexical environment'},
          {id: 'c', label: 'C', text: 'A method to destroy local variables after execution'},
          {id: 'd', label: 'D', text: 'A class constructor with private fields only'},
        ],
        correctOptionId: 'b',
        explanation:
          'A closure lets an inner function continue accessing variables from its outer lexical scope even after the outer function has returned.',
      },
      {
        id: 'wa-clo-2',
        weakTopicSlug: 'closures',
        weakTopicTitle: 'Closures',
        question: 'What will this code log?',
        codeSnippet: `function makeAdder(x) {\n  return function (y) { return x + y; };\n}\nconst add5 = makeAdder(5);\nconsole.log(add5(3));`,
        options: [
          {id: 'a', label: 'A', text: 'undefined'},
          {id: 'b', label: 'B', text: '5'},
          {id: 'c', label: 'C', text: '8'},
          {id: 'd', label: 'D', text: 'ReferenceError'},
        ],
        correctOptionId: 'c',
        explanation:
          'add5 closes over x = 5 from makeAdder. Calling add5(3) computes 5 + 3 = 8.',
      },
      {
        id: 'wa-clo-3',
        weakTopicSlug: 'closures',
        weakTopicTitle: 'Closures',
        question: 'Why does a for-loop using var with setTimeout log the final loop value repeatedly?',
        options: [
          {id: 'a', label: 'A', text: 'setTimeout cannot read numbers'},
          {id: 'b', label: 'B', text: 'var is function-scoped, so all callbacks share the same mutated variable binding'},
          {id: 'c', label: 'C', text: 'var variables are deleted before timers run'},
          {id: 'd', label: 'D', text: 'Closures do not work inside loops'},
        ],
        correctOptionId: 'b',
        explanation:
          'Because var creates a single binding for the whole loop, all callbacks see its final value. Switching to let creates a fresh block binding per iteration.',
      },
      {
        id: 'wa-clo-4',
        weakTopicSlug: 'closures',
        weakTopicTitle: 'Closures',
        question: 'Which of the following is a classic practical use case for closures?',
        options: [
          {id: 'a', label: 'A', text: 'Data encapsulation / private state and memoization caches'},
          {id: 'b', label: 'B', text: 'Styling HTML elements with CSS'},
          {id: 'c', label: 'C', text: 'Replacing JSON.parse()'},
          {id: 'd', label: 'D', text: 'Creating hardware CPU threads'},
        ],
        correctOptionId: 'a',
        explanation:
          'Closures naturally keep state (like counters, debounce timers, or memoized results) private from external mutation.',
      },
      {
        id: 'wa-clo-5',
        weakTopicSlug: 'closures',
        weakTopicTitle: 'Closures',
        question: 'Does a closure capture a snapshot copy of an outer variable or a live reference?',
        options: [
          {id: 'a', label: 'A', text: 'A static snapshot copy at creation time'},
          {id: 'b', label: 'B', text: 'A live reference to the variable binding'},
          {id: 'c', label: 'C', text: 'Only string values are captured'},
          {id: 'd', label: 'D', text: 'Only global variables are captured'},
        ],
        correctOptionId: 'b',
        explanation:
          'Closures capture live variable bindings in the lexical environment, so updates to the outer variable are visible inside the closure.',
      },
      {
        id: 'wa-clo-6',
        weakTopicSlug: 'closures',
        weakTopicTitle: 'Closures',
        question: 'What potential pitfall should developers watch for when using closures with large objects?',
        options: [
          {id: 'a', label: 'A', text: 'Syntax errors in strict mode'},
          {id: 'b', label: 'B', text: 'Unintentional memory retention if long-lived closures hold references to large data'},
          {id: 'c', label: 'C', text: 'Closures cannot be passed as callbacks'},
          {id: 'd', label: 'D', text: 'Closures disable garbage collection globally'},
        ],
        correctOptionId: 'b',
        explanation:
          'Variables referenced by an active closure (such as an unremoved event listener) stay in memory until the closure itself is garbage collected.',
      },
      {
        id: 'wa-clo-7',
        weakTopicSlug: 'closures',
        weakTopicTitle: 'Closures',
        question: 'How is lexical scope determined in JavaScript?',
        options: [
          {id: 'a', label: 'A', text: 'By where a function is invoked at runtime'},
          {id: 'b', label: 'B', text: 'By where functions and variables are written in the source code'},
          {id: 'c', label: 'C', text: 'By alphabetical variable order'},
          {id: 'd', label: 'D', text: 'By the order of script tags only'},
        ],
        correctOptionId: 'b',
        explanation:
          'Lexical (static) scope is fixed at author/parse time based on the nested structure of blocks and functions in code.',
      },
      {
        id: 'wa-clo-8',
        weakTopicSlug: 'closures',
        weakTopicTitle: 'Closures',
        question: 'If you call createCounter() twice to create c1 and c2, do c1 and c2 share the same internal count?',
        options: [
          {id: 'a', label: 'A', text: 'Yes, they always share one count'},
          {id: 'b', label: 'B', text: 'No, each call creates a brand-new independent lexical environment'},
          {id: 'c', label: 'C', text: 'Only in strict mode'},
          {id: 'd', label: 'D', text: 'Only when using arrow functions'},
        ],
        correctOptionId: 'b',
        explanation:
          'Each invocation of the outer factory function creates a separate execution context and lexical environment, so c1 and c2 maintain independent counts.',
      },
    ],
  },
  {
    slug: 'higher-order-functions',
    legacyId: 'weak-hof',
    badgeText: 'f()',
    title: 'Higher Order Functions',
    subtitle: 'map, filter, reduce, callbacks',
    previousScorePercent: 56,
    severity: 'moderate',
    tone: 'info',
    linkedRevisionTopicSlug: 'objects-arrays',
    estimatedMinutes: 10,
    questions: [
      {
        id: 'wa-hof-1',
        weakTopicSlug: 'higher-order-functions',
        weakTopicTitle: 'Higher Order Functions',
        question: 'What defines a Higher-Order Function in JavaScript?',
        options: [
          {id: 'a', label: 'A', text: 'A function declared at the top of a file'},
          {id: 'b', label: 'B', text: 'A function that takes another function as an argument and/or returns a function'},
          {id: 'c', label: 'C', text: 'A function with more than 3 parameters'},
          {id: 'd', label: 'D', text: 'A recursive function only'},
        ],
        correctOptionId: 'b',
        explanation:
          'Because functions are first-class values in JavaScript, higher-order functions accept callbacks (like map/filter) or return new functions (like factories/decorators).',
      },
      {
        id: 'wa-hof-2',
        weakTopicSlug: 'higher-order-functions',
        weakTopicTitle: 'Higher Order Functions',
        question: 'What does [1, 2, 3, 4].filter((n) => n % 2 === 0) return?',
        options: [
          {id: 'a', label: 'A', text: '[false, true, false, true]'},
          {id: 'b', label: 'B', text: '[2, 4]'},
          {id: 'c', label: 'C', text: '6'},
          {id: 'd', label: 'D', text: '[1, 3]'},
        ],
        correctOptionId: 'b',
        explanation:
          'filter() keeps only the elements for which the callback returns a truthy value, returning a new array [2, 4].',
      },
      {
        id: 'wa-hof-3',
        weakTopicSlug: 'higher-order-functions',
        weakTopicTitle: 'Higher Order Functions',
        question: 'What is the return value of Array.prototype.forEach()?',
        options: [
          {id: 'a', label: 'A', text: 'A new transformed array'},
          {id: 'b', label: 'B', text: 'The original mutated array'},
          {id: 'c', label: 'C', text: 'undefined'},
          {id: 'd', label: 'D', text: 'The last callback return value'},
        ],
        correctOptionId: 'c',
        explanation:
          'forEach() is strictly for side effects and always returns undefined. Use map() when you need a new transformed array.',
      },
      {
        id: 'wa-hof-4',
        weakTopicSlug: 'higher-order-functions',
        weakTopicTitle: 'Higher Order Functions',
        question: 'What will [10, 20, 30].reduce((acc, n) => acc + n, 5) return?',
        options: [
          {id: 'a', label: 'A', text: '60'},
          {id: 'b', label: 'B', text: '65'},
          {id: 'c', label: 'C', text: '35'},
          {id: 'd', label: 'D', text: '5'},
        ],
        correctOptionId: 'b',
        explanation:
          'The accumulator starts at initial value 5, then adds 10, 20, and 30 to produce 65.',
      },
      {
        id: 'wa-hof-5',
        weakTopicSlug: 'higher-order-functions',
        weakTopicTitle: 'Higher Order Functions',
        question: 'Which array method returns ONLY the first matching element rather than an array?',
        options: [
          {id: 'a', label: 'A', text: 'filter()'},
          {id: 'b', label: 'B', text: 'map()'},
          {id: 'c', label: 'C', text: 'find()'},
          {id: 'd', label: 'D', text: 'every()'},
        ],
        correctOptionId: 'c',
        explanation:
          'find() short-circuits and returns the first element matching the predicate (or undefined if none match).',
      },
      {
        id: 'wa-hof-6',
        weakTopicSlug: 'higher-order-functions',
        weakTopicTitle: 'Higher Order Functions',
        question: 'What does some() return when at least one array item passes the test?',
        options: [
          {id: 'a', label: 'A', text: 'true (and stops checking remaining items)'},
          {id: 'b', label: 'B', text: 'The matching item'},
          {id: 'c', label: 'C', text: 'The index of the item'},
          {id: 'd', label: 'D', text: 'An array of matching items'},
        ],
        correctOptionId: 'a',
        explanation:
          'Array.prototype.some() returns a boolean and short-circuits as soon as any callback returns a truthy result.',
      },
    ],
  },
  {
    slug: 'error-handling',
    legacyId: 'weak-error-handling',
    badgeText: 'try',
    title: 'Error Handling',
    subtitle: 'try-catch, finally, custom Error patterns',
    previousScorePercent: 58,
    severity: 'moderate',
    tone: 'secondary',
    linkedRevisionTopicSlug: 'error-handling',
    estimatedMinutes: 8,
    questions: [
      {
        id: 'wa-err-1',
        weakTopicSlug: 'error-handling',
        weakTopicTitle: 'Error Handling',
        question: 'When does the finally block execute in a try...catch...finally statement?',
        options: [
          {id: 'a', label: 'A', text: 'Only when no error occurs'},
          {id: 'b', label: 'B', text: 'Only when an error is caught'},
          {id: 'c', label: 'C', text: 'Always, whether an error occurred or not'},
          {id: 'd', label: 'D', text: 'Only if there is no return statement in try'},
        ],
        correctOptionId: 'c',
        explanation:
          'The finally block always runs after try (and catch, if triggered), making it ideal for cleanup logic.',
      },
      {
        id: 'wa-err-2',
        weakTopicSlug: 'error-handling',
        weakTopicTitle: 'Error Handling',
        question: 'Which error type is thrown when calling JSON.parse("invalid")?',
        options: [
          {id: 'a', label: 'A', text: 'TypeError'},
          {id: 'b', label: 'B', text: 'ReferenceError'},
          {id: 'c', label: 'C', text: 'SyntaxError'},
          {id: 'd', label: 'D', text: 'RangeError'},
        ],
        correctOptionId: 'c',
        explanation:
          'Malformed JSON fails parsing and throws a SyntaxError, which you should catch with try...catch.',
      },
      {
        id: 'wa-err-3',
        weakTopicSlug: 'error-handling',
        weakTopicTitle: 'Error Handling',
        question: 'Why does try { setTimeout(() => { throw new Error("Boom"); }, 0); } catch (e) {} NOT catch the error?',
        options: [
          {id: 'a', label: 'A', text: 'setTimeout runs later after the try...catch call stack has already exited'},
          {id: 'b', label: 'B', text: 'Error objects cannot be thrown inside timers'},
          {id: 'c', label: 'C', text: 'catch only handles SyntaxErrors'},
          {id: 'd', label: 'D', text: 'Timers suppress all exceptions'},
        ],
        correctOptionId: 'a',
        explanation:
          'try...catch only catches synchronous errors within the current call stack. Async callbacks execute in a future turn of the Event Loop.',
      },
      {
        id: 'wa-err-4',
        weakTopicSlug: 'error-handling',
        weakTopicTitle: 'Error Handling',
        question: 'What is the recommended way to raise a custom runtime error in JavaScript?',
        options: [
          {id: 'a', label: 'A', text: 'return "Error occurred"'},
          {id: 'b', label: 'B', text: 'throw new Error("Descriptive message")'},
          {id: 'c', label: 'C', text: 'console.log("Error")'},
          {id: 'd', label: 'D', text: 'throw null'},
        ],
        correctOptionId: 'b',
        explanation:
          'Throwing an Error (or custom subclass of Error) preserves message, name, and stack trace information.',
      },
      {
        id: 'wa-err-5',
        weakTopicSlug: 'error-handling',
        weakTopicTitle: 'Error Handling',
        question: 'Which built-in error occurs when reading an undeclared variable?',
        options: [
          {id: 'a', label: 'A', text: 'TypeError'},
          {id: 'b', label: 'B', text: 'ReferenceError'},
          {id: 'c', label: 'C', text: 'RangeError'},
          {id: 'd', label: 'D', text: 'URIError'},
        ],
        correctOptionId: 'b',
        explanation:
          'Accessing a variable that has not been declared (or is in the Temporal Dead Zone) throws a ReferenceError.',
      },
      {
        id: 'wa-err-6',
        weakTopicSlug: 'error-handling',
        weakTopicTitle: 'Error Handling',
        question: 'Which built-in error occurs when calling null.toString()?',
        options: [
          {id: 'a', label: 'A', text: 'ReferenceError'},
          {id: 'b', label: 'B', text: 'TypeError'},
          {id: 'c', label: 'C', text: 'SyntaxError'},
          {id: 'd', label: 'D', text: 'EvalError'},
        ],
        correctOptionId: 'b',
        explanation:
          'Attempting to read properties or invoke methods on null or undefined throws a TypeError.',
      },
    ],
  },
];

export const WEAK_AREA_IMPROVEMENT_PLAN: ImprovementPlanStep[] = [
  {
    id: 'plan-revise-concepts',
    label: 'Revise key concepts of weak topics',
    defaultDone: true,
  },
  {
    id: 'plan-practice-20',
    label: 'Practice at least 20–30 targeted questions',
    defaultDone: false,
  },
  {
    id: 'plan-reattempt',
    label: 'Reattempt missed questions after revision',
    defaultDone: false,
  },
  {
    id: 'plan-track-next-test',
    label: 'Track improvement in your next practice test',
    defaultDone: false,
  },
];

export const WEAK_AREA_MOCK_BASELINE = {
  strongTopicsCount: 6,
  strongTopicsAvgPercent: 78,
  averageTopicsCount: 2,
  averageTopicsAvgPercent: 64,
  estimatedPotentialGainPercent: 24,
} as const;

export function resolveWeakAreaSlug(idOrSlug: string | null | undefined): string | null {
  if (!idOrSlug) return null;
  const normalized = idOrSlug.trim().toLowerCase();
  if (normalized === 'all') return 'all';
  const match = WEAK_AREA_TOPICS.find(
    (topic) => topic.slug === normalized || topic.legacyId === normalized,
  );
  return match?.slug ?? null;
}

export function getAllWeakPracticeQuestions(): WeakPracticeQuestion[] {
  return WEAK_AREA_TOPICS.flatMap((topic) => topic.questions);
}
