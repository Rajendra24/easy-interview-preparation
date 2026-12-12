import type {
  InterviewQuestion,
  SessionConfiguration,
} from '@/types/interview';

export const INTERVIEW_QUESTIONS_BANK: InterviewQuestion[] = [
  // Functions
  {
    id: 'iq-fn-1',
    topicId: 'functions',
    topicLabel: 'Functions',
    areaId: 'interview-questions',
    difficulty: 'beginner',
    typeLabel: 'Interview Q&A',
    question:
      'What is the difference between a function declaration and a function expression in JavaScript?',
    modelAnswer: {
      simpleAnswer:
        'A function declaration defines a named function that is fully hoisted, so you can call it before it appears in code. A function expression assigns a function to a variable and can only be called after that assignment runs.',
      detailedExplanation:
        'During the creation phase of an execution context, JavaScript hoists function declarations with their entire body. Function expressions follow the hoisting rules of the variable keyword used (var, let, or const), meaning calling them before initialization causes a TypeError or ReferenceError.',
      codeExample:
        '// Works because declarations are hoisted\nsayHi();\nfunction sayHi() {\n  console.log("Hi!");\n}\n\n// Function expression (call only after definition)\nconst sayBye = () => console.log("Bye!");\nsayBye();',
      codeLanguage: 'javascript',
      keyPoints: [
        'Function declarations are hoisted with their body.',
        'Function expressions respect let/const Temporal Dead Zone rules.',
        'Arrow functions are always function expressions and bind this lexically.',
      ],
    },
  },
  {
    id: 'iq-fn-2',
    topicId: 'functions',
    topicLabel: 'Functions',
    areaId: 'interview-questions',
    difficulty: 'intermediate',
    typeLabel: 'Interview Q&A',
    question:
      'How do higher-order functions work in JavaScript, and where do we use them daily?',
    modelAnswer: {
      simpleAnswer:
        'A higher-order function is a function that takes another function as an argument, returns a function, or both.',
      detailedExplanation:
        'Because functions are first-class citizens in JavaScript, they can be stored in variables, passed as callbacks, and returned from factories. Built-in array utilities like map, filter, and reduce as well as event listeners and middleware all rely on higher-order functions.',
      codeExample:
        'function createMultiplier(factor) {\n  return (value) => value * factor;\n}\n\nconst double = createMultiplier(2);\nconsole.log([1, 2, 3].map(double)); // [2, 4, 6]',
      codeLanguage: 'javascript',
      keyPoints: [
        'Functions are first-class values in JavaScript.',
        'Common examples include map(), filter(), reduce(), and addEventListener().',
        'Higher-order functions encourage reusable, composable logic.',
      ],
    },
  },
  {
    id: 'iq-fn-3',
    topicId: 'functions',
    topicLabel: 'Functions',
    areaId: 'interview-questions',
    difficulty: 'intermediate',
    typeLabel: 'Interview Q&A',
    question:
      'Explain call(), apply(), and bind() in JavaScript with a practical use case.',
    modelAnswer: {
      simpleAnswer:
        'call(), apply(), and bind() let you explicitly set the value of this for a function. call and apply invoke the function immediately, whereas bind returns a new function with this permanently bound.',
      detailedExplanation:
        'call accepts arguments individually, while apply accepts arguments as an array. bind does not invoke the function right away — it returns a new bound function, which is especially useful for callbacks and event handlers.',
      codeExample:
        'function introduce(city, role) {\n  return `${this.name} is a ${role} from ${city}`;\n}\nconst user = { name: "Riya" };\n\nconsole.log(introduce.call(user, "Bengaluru", "Frontend Dev"));\nconsole.log(introduce.apply(user, ["Pune", "JS Dev"]));\nconst boundIntro = introduce.bind(user, "Delhi");\nconsole.log(boundIntro("Engineer"));',
      codeLanguage: 'javascript',
      keyPoints: [
        'call(ctx, a, b) invokes immediately with comma-separated args.',
        'apply(ctx, [a, b]) invokes immediately with an array of args.',
        'bind(ctx, a) returns a new function for later invocation.',
      ],
    },
  },
  {
    id: 'iq-fn-4',
    topicId: 'functions',
    topicLabel: 'Functions',
    areaId: 'interview-questions',
    difficulty: 'advanced',
    typeLabel: 'Interview Q&A',
    question:
      'What is function currying, and how can it help write cleaner reusable utilities?',
    modelAnswer: {
      simpleAnswer:
        'Currying transforms a function that takes multiple arguments into a sequence of functions that each take one argument at a time.',
      detailedExplanation:
        'Currying relies on closures so each intermediate call remembers previously supplied arguments. It makes partial application easy — for example, pre-configuring a logger prefix or tax rate once and reusing the specialized function across your app.',
      codeExample:
        'const logWithLevel = (level) => (message) => {\n  console.log(`[${level}] ${message}`);\n};\n\nconst logError = logWithLevel("ERROR");\nlogError("Request timed out");',
      codeLanguage: 'javascript',
      keyPoints: [
        'Converts f(a, b, c) into f(a)(b)(c).',
        'Uses closures to retain arguments across calls.',
        'Great for creating pre-configured helper functions.',
      ],
    },
  },

  // Closures
  {
    id: 'iq-cl-1',
    topicId: 'closures',
    topicLabel: 'Closures',
    areaId: 'interview-questions',
    difficulty: 'intermediate',
    typeLabel: 'Interview Q&A',
    question: 'What is a closure in JavaScript? Explain with an example.',
    modelAnswer: {
      simpleAnswer:
        'A closure is created when an inner function remembers and continues to access variables from its outer lexical scope, even after the outer function has finished executing.',
      detailedExplanation:
        'Whenever a function is defined inside another function, JavaScript attaches a reference to the outer lexical environment. Because that reference stays alive as long as the inner function is reachable, closures allow state persistence and data encapsulation without polluting the global scope.',
      codeExample:
        'function createCounter() {\n  let count = 0;\n  return function increment() {\n    count += 1;\n    return count;\n  };\n}\n\nconst counter = createCounter();\nconsole.log(counter()); // 1\nconsole.log(counter()); // 2',
      codeLanguage: 'javascript',
      keyPoints: [
        'Formed automatically whenever a function accesses outer variables.',
        'Preserves private state (e.g., counters, caches, module patterns).',
        'Be mindful of holding references to large DOM nodes to avoid memory leaks.',
      ],
    },
  },
  {
    id: 'iq-cl-2',
    topicId: 'closures',
    topicLabel: 'Closures',
    areaId: 'interview-questions',
    difficulty: 'intermediate',
    typeLabel: 'Interview Q&A',
    question:
      'Why does a for loop with var and setTimeout print the final counter value, and how does let fix it?',
    modelAnswer: {
      simpleAnswer:
        'var is function-scoped, so every setTimeout callback closes over the same shared loop variable. Using let creates a fresh block-scoped binding for each iteration.',
      detailedExplanation:
        'By the time the timer callbacks run after the synchronous loop finishes, a var counter has already reached the loop exit value. Switching to let gives each iteration its own lexical environment so every callback captures its own value.',
      codeExample:
        '// Prints 0, 1, 2 because let creates a new binding per iteration\nfor (let i = 0; i < 3; i++) {\n  setTimeout(() => console.log(i), 100);\n}',
      codeLanguage: 'javascript',
      keyPoints: [
        'var shares one binding across all iterations.',
        'let creates a new block-scoped variable on every loop step.',
        'Before ES6, an IIFE was used to capture the loop index.',
      ],
    },
  },
  {
    id: 'iq-cl-3',
    topicId: 'closures',
    topicLabel: 'Closures',
    areaId: 'interview-questions',
    difficulty: 'advanced',
    typeLabel: 'Interview Q&A',
    question:
      'How are closures used to implement debounce or memoization in frontend apps?',
    modelAnswer: {
      simpleAnswer:
        'Both debounce and memoization use closures to keep private state — a timer ID for debounce or a results cache map for memoization — across repeated calls to the returned wrapper function.',
      detailedExplanation:
        'When you wrap a search handler in debounce, the outer function holds timeoutId inside its closure. Each keystroke clears the previous timeout and schedules a new one, ensuring the API call only fires once the user pauses typing.',
      codeExample:
        'function debounce(fn, delay) {\n  let timerId;\n  return (...args) => {\n    clearTimeout(timerId);\n    timerId = setTimeout(() => fn(...args), delay);\n  };\n}',
      codeLanguage: 'javascript',
      keyPoints: [
        'Closure keeps timerId or cache private to each wrapped function.',
        'Debounce delays execution until rapid calls stop.',
        'Memoization caches expensive pure function results by input key.',
      ],
    },
  },

  // Promises
  {
    id: 'iq-pr-1',
    topicId: 'promises',
    topicLabel: 'Promises',
    areaId: 'interview-questions',
    difficulty: 'beginner',
    typeLabel: 'Interview Q&A',
    question:
      'What is a JavaScript Promise, and what are its three lifecycle states?',
    modelAnswer: {
      simpleAnswer:
        'A Promise is an object representing the eventual completion or failure of an asynchronous operation. Its three states are pending, fulfilled, and rejected.',
      detailedExplanation:
        'A Promise begins in the pending state and transitions once to either fulfilled (with a resolved value) or rejected (with an error reason). Once settled, its state and value are immutable.',
      codeExample:
        'const fetchUser = new Promise((resolve, reject) => {\n  const ok = true;\n  if (ok) resolve({ id: 1, name: "Riya" });\n  else reject(new Error("User not found"));\n});\n\nfetchUser.then((user) => console.log(user.name));',
      codeLanguage: 'javascript',
      keyPoints: [
        'Three states: pending, fulfilled, rejected.',
        'A settled Promise never changes state again.',
        'Avoids deeply nested callback hell through .then() chaining.',
      ],
    },
  },
  {
    id: 'iq-pr-2',
    topicId: 'promises',
    topicLabel: 'Promises',
    areaId: 'interview-questions',
    difficulty: 'intermediate',
    typeLabel: 'Interview Q&A',
    question:
      'Compare Promise.all(), Promise.allSettled(), Promise.race(), and Promise.any().',
    modelAnswer: {
      simpleAnswer:
        'Promise.all waits for all promises to succeed and fails fast on any rejection; Promise.allSettled waits for all outcomes; Promise.race settles with the first settled promise; Promise.any resolves with the first fulfilled promise.',
      detailedExplanation:
        'Choosing the right combinator depends on failure tolerance. Use Promise.all when every result is required, Promise.allSettled for independent dashboard widgets, Promise.race for request timeouts, and Promise.any when querying redundant fallback endpoints.',
      codeExample:
        'const results = await Promise.allSettled([\n  Promise.resolve("Profile OK"),\n  Promise.reject(new Error("Feed failed")),\n]);\nconsole.log(results.map((r) => r.status)); // ["fulfilled", "rejected"]',
      codeLanguage: 'javascript',
      keyPoints: [
        'Promise.all rejects immediately on the first failure.',
        'Promise.allSettled never rejects and returns status + value/reason.',
        'Promise.any only rejects with AggregateError if every input rejects.',
      ],
    },
  },
  {
    id: 'iq-pr-3',
    topicId: 'promises',
    topicLabel: 'Promises',
    areaId: 'interview-questions',
    difficulty: 'intermediate',
    typeLabel: 'Interview Q&A',
    question:
      'Why is returning a value or nested Promise inside .then() important for Promise chaining?',
    modelAnswer: {
      simpleAnswer:
        'Returning a value or Promise from .then() passes its resolved result to the next .then() in the chain and ensures errors propagate down to a single .catch() handler.',
      detailedExplanation:
        'Every .then() call returns a brand-new Promise. If you forget to return an inner Promise inside .then(), the next step receives undefined immediately instead of waiting for the asynchronous work to finish.',
      codeExample:
        'fetch("/api/user")\n  .then((res) => res.json())\n  .then((user) => fetch(`/api/orders/${user.id}`))\n  .then((res) => res.json())\n  .catch((err) => console.error(err));',
      codeLanguage: 'javascript',
      keyPoints: [
        'Always return the next value or Promise inside .then().',
        'A trailing .catch() catches rejections from any earlier link.',
        'Returning a rejected Promise jumps straight to the nearest .catch().',
      ],
    },
  },

  // Async / Await
  {
    id: 'iq-aw-1',
    topicId: 'async-await',
    topicLabel: 'Async / Await',
    areaId: 'interview-questions',
    difficulty: 'beginner',
    typeLabel: 'Interview Q&A',
    question:
      'How does async/await work under the hood, and how do you handle errors safely?',
    modelAnswer: {
      simpleAnswer:
        'async/await is cleaner syntax built on top of Promises. Marking a function async makes it always return a Promise, await pauses execution until a Promise settles, and try/catch handles rejections.',
      detailedExplanation:
        'When JavaScript hits await, it suspends only that async function and yields control back to the event loop so the UI stays responsive. Wrapping awaited calls in try/catch catches both synchronous throws and rejected Promises.',
      codeExample:
        'async function loadProfile(id) {\n  try {\n    const res = await fetch(`/api/users/${id}`);\n    if (!res.ok) throw new Error("Failed to load");\n    return await res.json();\n  } catch (error) {\n    console.error(error.message);\n    return null;\n  }\n}',
      codeLanguage: 'javascript',
      keyPoints: [
        'async functions always return a Promise.',
        'await does not block the main thread — it schedules a microtask continuation.',
        'Use Promise.all() with await to run independent requests in parallel.',
      ],
    },
  },
  {
    id: 'iq-aw-2',
    topicId: 'async-await',
    topicLabel: 'Async / Await',
    areaId: 'interview-questions',
    difficulty: 'intermediate',
    typeLabel: 'Interview Q&A',
    question:
      'What is the performance difference between awaiting two independent API calls sequentially vs. with Promise.all()?',
    modelAnswer: {
      simpleAnswer:
        'Sequential awaits run one request after the other, adding their latencies together. Promise.all() starts both requests concurrently so total time equals the slower request.',
      detailedExplanation:
        'Only await sequentially when the second request depends on data from the first. Whenever two network requests are independent, kick them off together with Promise.all() to cut load times significantly.',
      codeExample:
        '// Concurrent — much faster for independent calls\nconst [user, notifications] = await Promise.all([\n  fetchUser(),\n  fetchNotifications(),\n]);',
      codeLanguage: 'javascript',
      keyPoints: [
        'Sequential awaits create avoidable waterfalls.',
        'Use Promise.all() when requests do not depend on each other.',
        'Use Promise.allSettled() if partial success is acceptable.',
      ],
    },
  },

  // Error Handling
  {
    id: 'iq-eh-1',
    topicId: 'error-handling',
    topicLabel: 'Error Handling',
    areaId: 'interview-questions',
    difficulty: 'beginner',
    typeLabel: 'Interview Q&A',
    question:
      'What is the purpose of the finally block in try...catch...finally?',
    modelAnswer: {
      simpleAnswer:
        'The finally block always runs after try and catch complete, whether an error occurred or not — making it ideal for cleanup tasks like turning off a loading spinner.',
      detailedExplanation:
        'Even if a return statement executes inside try or catch, JavaScript still executes finally before exiting the function, ensuring resources, timers, or UI loading flags are reliably cleaned up.',
      codeExample:
        'let isLoading = true;\ntry {\n  await submitForm();\n} catch (err) {\n  showError(err.message);\n} finally {\n  isLoading = false;\n}',
      codeLanguage: 'javascript',
      keyPoints: [
        'Executes on both success and failure paths.',
        'Ideal for releasing locks, closing streams, or resetting loading states.',
        'Avoid returning inside finally because it overrides earlier returns or errors.',
      ],
    },
  },

  // Event Loop
  {
    id: 'iq-el-1',
    topicId: 'event-loop',
    topicLabel: 'Event Loop',
    areaId: 'interview-questions',
    difficulty: 'intermediate',
    typeLabel: 'Interview Q&A',
    question:
      'Explain how the JavaScript Event Loop prioritizes the Call Stack, Microtask Queue, and Macrotask Queue.',
    modelAnswer: {
      simpleAnswer:
        'JavaScript finishes all synchronous code on the Call Stack first, then drains the entire Microtask Queue (like Promise callbacks) before running the next Macrotask (like setTimeout).',
      detailedExplanation:
        'Because JavaScript is single-threaded, Web APIs handle timers and network calls off-thread and enqueue callbacks when ready. The Event Loop checks if the Call Stack is empty, executes all queued microtasks to completion, and then picks one macrotask per tick.',
      codeExample:
        'console.log("1: Sync");\nsetTimeout(() => console.log("4: Macrotask"), 0);\nPromise.resolve().then(() => console.log("3: Microtask"));\nconsole.log("2: Sync");',
      codeLanguage: 'javascript',
      keyPoints: [
        'Synchronous Call Stack code always runs first.',
        'Microtasks (Promise.then, queueMicrotask) drain completely before macrotasks.',
        'Macrotasks include setTimeout, setInterval, and DOM events.',
      ],
    },
  },

  // Hoisting
  {
    id: 'iq-ho-1',
    topicId: 'hoisting',
    topicLabel: 'Hoisting',
    areaId: 'interview-questions',
    difficulty: 'beginner',
    typeLabel: 'Interview Q&A',
    question:
      'How does hoisting behave differently for var, let, const, and function declarations?',
    modelAnswer: {
      simpleAnswer:
        'Function declarations are hoisted with their body, var is hoisted and initialized to undefined, and let/const are hoisted but stay uninitialized in the Temporal Dead Zone until their declaration line.',
      detailedExplanation:
        'Hoisting happens during the memory creation phase before execution begins. Accessing a let or const variable inside its Temporal Dead Zone throws a ReferenceError, which helps catch accidental ordering bugs early.',
      codeExample:
        'console.log(a); // undefined\nvar a = 10;\n\n// console.log(b); // ReferenceError (TDZ)\nlet b = 20;',
      codeLanguage: 'javascript',
      keyPoints: [
        'var initializes to undefined during hoisting.',
        'let and const enter the Temporal Dead Zone until declared.',
        'Function declarations are callable anywhere in their enclosing scope.',
      ],
    },
  },

  // Others
  {
    id: 'iq-ot-1',
    topicId: 'others',
    topicLabel: 'Others',
    areaId: 'interview-questions',
    difficulty: 'beginner',
    typeLabel: 'Interview Q&A',
    question:
      'What is the difference between shallow copy and deep copy in JavaScript?',
    modelAnswer: {
      simpleAnswer:
        'A shallow copy duplicates only top-level properties (nested objects still share references), whereas a deep copy recursively duplicates every nested level so mutations never affect the original.',
      detailedExplanation:
        'Spread syntax ({ ...obj }) and Object.assign() create shallow copies. For nested data structures, structuredClone(obj) provides a modern, built-in deep copy that handles Dates, Maps, Sets, and nested arrays cleanly.',
      codeExample:
        'const original = { name: "Riya", skills: ["JS"] };\nconst deep = structuredClone(original);\ndeep.skills.push("React");\nconsole.log(original.skills); // ["JS"]',
      codeLanguage: 'javascript',
      keyPoints: [
        'Spread (...) and Object.assign perform shallow copies.',
        'structuredClone() performs a true deep copy in modern JS.',
        'JSON.parse(JSON.stringify()) drops functions, undefined, and Dates.',
      ],
    },
  },

  // Coding Practice Questions (with interactive in-browser runner & test cases)
  {
    id: 'cp-arr-1',
    topicId: 'arrays-strings',
    topicLabel: 'Arrays & Strings',
    areaId: 'coding-practice',
    difficulty: 'beginner',
    typeLabel: 'Coding Challenge',
    question:
      'Write a JavaScript function uniqueItems(items) to remove duplicate values from an array while preserving original order.',
    codeChallenge: {
      starterCode:
        'function uniqueItems(items) {\n  // Return a new array without duplicates\n  \n}\n\nconsole.log(uniqueItems([1, 2, 2, 3, 1]));',
      hint: 'Keep function name uniqueItems(items). Tip: [...new Set(items)] preserves order.',
      testCases: [
        {
          id: 'cp-arr-1-tc1',
          label: 'Removes duplicate numbers preserving order',
          inputDisplay: 'uniqueItems([1, 2, 2, 3, 1])',
          expectedDisplay: '[1, 2, 3]',
          mode: 'function',
          functionName: 'uniqueItems',
          args: [[1, 2, 2, 3, 1]],
          expectedValue: [1, 2, 3],
        },
        {
          id: 'cp-arr-1-tc2',
          label: 'Handles string arrays',
          inputDisplay: 'uniqueItems(["js", "react", "js", "node"])',
          expectedDisplay: '["js", "react", "node"]',
          mode: 'function',
          functionName: 'uniqueItems',
          args: [['js', 'react', 'js', 'node']],
          expectedValue: ['js', 'react', 'node'],
        },
        {
          id: 'cp-arr-1-tc3',
          label: 'Handles empty array',
          inputDisplay: 'uniqueItems([])',
          expectedDisplay: '[]',
          mode: 'function',
          functionName: 'uniqueItems',
          args: [[]],
          expectedValue: [],
        },
      ],
    },
    modelAnswer: {
      simpleAnswer:
        'Convert the array into a Set and spread it back into an array, or filter using a seen Set for O(n) time complexity.',
      detailedExplanation:
        'JavaScript Set preserves insertion order and guarantees uniqueness in average O(1) lookup time, making [...new Set(arr)] both concise and optimal at O(n) time and space.',
      codeExample:
        'function uniqueItems(items) {\n  return [...new Set(items)];\n}\n\nconsole.log(uniqueItems([1, 2, 2, 3, 1])); // [1, 2, 3]',
      codeLanguage: 'javascript',
      keyPoints: [
        'Set maintains insertion order in JavaScript.',
        'Runs in O(n) time vs O(n²) for nested indexOf checks.',
        'For arrays of objects, key deduplication by a unique ID using a Map.',
      ],
    },
  },
  {
    id: 'cp-obj-1',
    topicId: 'objects-maps',
    topicLabel: 'Objects & Maps',
    areaId: 'coding-practice',
    difficulty: 'intermediate',
    typeLabel: 'Coding Challenge',
    question:
      'Write a function countFrequency(words) that takes an array of strings and returns an object mapping each word to its count.',
    codeChallenge: {
      starterCode:
        'function countFrequency(words) {\n  // Return an object like { js: 2, react: 1 }\n  const counts = {};\n  \n  return counts;\n}\n\nconsole.log(countFrequency(["js", "react", "js"]));',
      hint: 'Keep function name countFrequency(words). Use (counts[word] ?? 0) + 1.',
      testCases: [
        {
          id: 'cp-obj-1-tc1',
          label: 'Counts repeated strings accurately',
          inputDisplay: 'countFrequency(["js", "react", "js"])',
          expectedDisplay: '{ js: 2, react: 1 }',
          mode: 'function',
          functionName: 'countFrequency',
          args: [['js', 'react', 'js']],
          expectedValue: {js: 2, react: 1},
        },
        {
          id: 'cp-obj-1-tc2',
          label: 'Handles single repeated word',
          inputDisplay: 'countFrequency(["a", "a", "a"])',
          expectedDisplay: '{ a: 3 }',
          mode: 'function',
          functionName: 'countFrequency',
          args: [['a', 'a', 'a']],
          expectedValue: {a: 3},
        },
        {
          id: 'cp-obj-1-tc3',
          label: 'Returns empty object for empty array',
          inputDisplay: 'countFrequency([])',
          expectedDisplay: '{}',
          mode: 'function',
          functionName: 'countFrequency',
          args: [[]],
          expectedValue: {},
        },
      ],
    },
    modelAnswer: {
      simpleAnswer:
        'Iterate through the array once and increment each word count in a plain object or Map in O(n) time.',
      detailedExplanation:
        'Using reduce or a simple for...of loop with nullish coalescing ((counts[word] ?? 0) + 1) handles missing keys safely and runs in linear time.',
      codeExample:
        'function countFrequency(words) {\n  const counts = {};\n  for (const word of words) {\n    counts[word] = (counts[word] ?? 0) + 1;\n  }\n  return counts;\n}',
      codeLanguage: 'javascript',
      keyPoints: [
        'Single pass O(n) time complexity.',
        'Use Map if keys can collide with Object.prototype names.',
        'Nullish coalescing (?? 0) avoids NaN on first occurrence.',
      ],
    },
  },
  {
    id: 'cp-ho-1',
    topicId: 'higher-order',
    topicLabel: 'Array Methods',
    areaId: 'coding-practice',
    difficulty: 'intermediate',
    typeLabel: 'Coding Challenge',
    question:
      'Implement a custom myMap(arr, callback) polyfill function without calling Array.prototype.map.',
    codeChallenge: {
      starterCode:
        'function myMap(arr, callback) {\n  const output = [];\n  // Loop through arr and push callback(arr[i], i, arr)\n  \n  return output;\n}\n\nconsole.log(myMap([1, 2, 3], (n) => n * 2));',
      hint: 'Pass (arr[i], i, arr) to callback and return a fresh array.',
      testCases: [
        {
          id: 'cp-ho-1-tc1',
          label: 'Doubles every element in the array',
          inputDisplay: 'myMap([1, 2, 3], (n) => n * 2)',
          expectedDisplay: '[2, 4, 6]',
          mode: 'expression',
          assertExpression: 'myMap([1, 2, 3], (n) => n * 2)',
          expectedValue: [2, 4, 6],
        },
        {
          id: 'cp-ho-1-tc2',
          label: 'Passes index as second callback argument',
          inputDisplay: 'myMap(["a", "b"], (v, i) => v + i)',
          expectedDisplay: '["a0", "b1"]',
          mode: 'expression',
          assertExpression: 'myMap(["a", "b"], (v, i) => v + i)',
          expectedValue: ['a0', 'b1'],
        },
        {
          id: 'cp-ho-1-tc3',
          label: 'Does not mutate original array',
          inputDisplay: 'source remains [10, 20] after myMap',
          expectedDisplay: 'true',
          mode: 'expression',
          assertExpression:
            '(() => { const src = [10, 20]; const res = myMap(src, (x) => x + 1); return src[0] === 10 && src[1] === 20 && res[0] === 11 && res[1] === 21; })()',
          expectedValue: true,
        },
      ],
    },
    modelAnswer: {
      simpleAnswer:
        'Create a new result array, loop over each index, invoke the callback with (element, index, array), push the returned value, and return the new array.',
      detailedExplanation:
        'Interviewers ask for polyfills to check whether you understand callback signatures and immutability. Always return a fresh array without mutating the source array.',
      codeExample:
        'function myMap(arr, callback) {\n  const output = [];\n  for (let i = 0; i < arr.length; i++) {\n    output.push(callback(arr[i], i, arr));\n  }\n  return output;\n}',
      codeLanguage: 'javascript',
      keyPoints: [
        'Pass (value, index, array) to the callback.',
        'Never mutate the original input array.',
        'Return a new array of equal length.',
      ],
    },
  },
  {
    id: 'cp-str-2',
    topicId: 'arrays-strings',
    topicLabel: 'Arrays & Strings',
    areaId: 'coding-practice',
    difficulty: 'beginner',
    typeLabel: 'Coding Challenge',
    question:
      'Write a function isPalindrome(str) that returns true if a string reads the same forwards and backwards (ignore case and spaces).',
    codeChallenge: {
      starterCode:
        'function isPalindrome(str) {\n  // Normalize case & spaces, then compare with reversed\n  \n}\n\nconsole.log(isPalindrome("Race car"));',
      hint: 'Normalize with str.toLowerCase().replace(/\\s+/g, "").',
      testCases: [
        {
          id: 'cp-str-2-tc1',
          label: 'Detects mixed-case palindrome with space',
          inputDisplay: 'isPalindrome("Race car")',
          expectedDisplay: 'true',
          mode: 'function',
          functionName: 'isPalindrome',
          args: ['Race car'],
          expectedValue: true,
        },
        {
          id: 'cp-str-2-tc2',
          label: 'Returns false for non-palindrome',
          inputDisplay: 'isPalindrome("JavaScript")',
          expectedDisplay: 'false',
          mode: 'function',
          functionName: 'isPalindrome',
          args: ['JavaScript'],
          expectedValue: false,
        },
        {
          id: 'cp-str-2-tc3',
          label: 'Detects simple lowercase palindrome',
          inputDisplay: 'isPalindrome("level")',
          expectedDisplay: 'true',
          mode: 'function',
          functionName: 'isPalindrome',
          args: ['level'],
          expectedValue: true,
        },
      ],
    },
    modelAnswer: {
      simpleAnswer:
        'Normalize the string by lowercasing and stripping spaces, then compare characters from both ends using two pointers or compare with its reversed string.',
      detailedExplanation:
        'Two-pointer comparison runs in O(n) time and O(1) extra space after normalization, while split/reverse/join is concise and clear for interviews.',
      codeExample:
        'function isPalindrome(str) {\n  const clean = str.toLowerCase().replace(/\\s+/g, "");\n  return clean === clean.split("").reverse().join("");\n}',
      codeLanguage: 'javascript',
      keyPoints: [
        'Clarify case sensitivity and whitespace handling with the interviewer.',
        'Two-pointer loop avoids allocating an extra reversed array.',
        'Empty or single-character strings are valid palindromes.',
      ],
    },
  },
  {
    id: 'cp-rec-1',
    topicId: 'recursion',
    topicLabel: 'Recursion',
    areaId: 'coding-practice',
    difficulty: 'intermediate',
    typeLabel: 'Coding Challenge',
    question:
      'Write a recursive function flattenArray(arr) that flattens an arbitrarily nested array into a single flat array without using Array.prototype.flat.',
    codeChallenge: {
      starterCode:
        'function flattenArray(arr) {\n  const result = [];\n  // Recursively flatten nested arrays\n  \n  return result;\n}\n\nconsole.log(flattenArray([1, [2, [3, 4]], 5]));',
      hint: 'Check Array.isArray(item) and recursively push flattened items.',
      testCases: [
        {
          id: 'cp-rec-1-tc1',
          label: 'Flattens deeply nested numbers',
          inputDisplay: 'flattenArray([1, [2, [3, 4]], 5])',
          expectedDisplay: '[1, 2, 3, 4, 5]',
          mode: 'function',
          functionName: 'flattenArray',
          args: [[1, [2, [3, 4]], 5]],
          expectedValue: [1, 2, 3, 4, 5],
        },
        {
          id: 'cp-rec-1-tc2',
          label: 'Handles already flat array',
          inputDisplay: 'flattenArray([10, 20, 30])',
          expectedDisplay: '[10, 20, 30]',
          mode: 'function',
          functionName: 'flattenArray',
          args: [[10, 20, 30]],
          expectedValue: [10, 20, 30],
        },
        {
          id: 'cp-rec-1-tc3',
          label: 'Handles nested empty arrays',
          inputDisplay: 'flattenArray([[], [1, []], 2])',
          expectedDisplay: '[1, 2]',
          mode: 'function',
          functionName: 'flattenArray',
          args: [[[], [1, []], 2]],
          expectedValue: [1, 2],
        },
      ],
    },
    modelAnswer: {
      simpleAnswer:
        'Iterate through the array; whenever an element is an array (Array.isArray), recursively flatten it and push its values, otherwise push the element directly.',
      detailedExplanation:
        'Using Array.isArray handles any depth cleanly. For very deep nesting that risks stack overflow, an explicit stack iterative approach can replace recursion.',
      codeExample:
        'function flattenArray(arr) {\n  const result = [];\n  for (const item of arr) {\n    if (Array.isArray(item)) {\n      result.push(...flattenArray(item));\n    } else {\n      result.push(item);\n    }\n  }\n  return result;\n}',
      codeLanguage: 'javascript',
      keyPoints: [
        'Base case: non-array values are appended directly.',
        'Recursive step: flatten nested arrays with Array.isArray.',
        'Discuss iterative stack alternative for huge nesting depths.',
      ],
    },
  },
  {
    id: 'cp-poly-1',
    topicId: 'polyfills',
    topicLabel: 'Polyfills',
    areaId: 'coding-practice',
    difficulty: 'intermediate',
    typeLabel: 'Coding Challenge',
    question:
      'Implement a custom myFilter(arr, predicate) function that returns a new array containing only elements for which predicate(item, index, arr) returns truthy.',
    codeChallenge: {
      starterCode:
        'function myFilter(arr, predicate) {\n  const filtered = [];\n  // Push items where predicate(arr[i], i, arr) is truthy\n  \n  return filtered;\n}\n\nconsole.log(myFilter([1, 2, 3, 4], (n) => n % 2 === 0));',
      hint: 'Check if (predicate(arr[i], i, arr)) before pushing arr[i].',
      testCases: [
        {
          id: 'cp-poly-1-tc1',
          label: 'Keeps only even numbers',
          inputDisplay: 'myFilter([1, 2, 3, 4, 5], (n) => n % 2 === 0)',
          expectedDisplay: '[2, 4]',
          mode: 'expression',
          assertExpression: 'myFilter([1, 2, 3, 4, 5], (n) => n % 2 === 0)',
          expectedValue: [2, 4],
        },
        {
          id: 'cp-poly-1-tc2',
          label: 'Uses index argument inside predicate',
          inputDisplay: 'myFilter(["a", "b", "c"], (_, i) => i > 0)',
          expectedDisplay: '["b", "c"]',
          mode: 'expression',
          assertExpression: 'myFilter(["a", "b", "c"], (_, i) => i > 0)',
          expectedValue: ['b', 'c'],
        },
        {
          id: 'cp-poly-1-tc3',
          label: 'Returns empty array when nothing matches',
          inputDisplay: 'myFilter([1, 3, 5], (n) => n > 10)',
          expectedDisplay: '[]',
          mode: 'expression',
          assertExpression: 'myFilter([1, 3, 5], (n) => n > 10)',
          expectedValue: [],
        },
      ],
    },
    modelAnswer: {
      simpleAnswer:
        'Loop through the array, call predicate(arr[i], i, arr), and push arr[i] into a fresh array whenever the predicate returns a truthy value.',
      detailedExplanation:
        'Like native Array.prototype.filter, myFilter preserves original values (not predicate return values) and never mutates the source array.',
      codeExample:
        'function myFilter(arr, predicate) {\n  const filtered = [];\n  for (let i = 0; i < arr.length; i++) {\n    if (predicate(arr[i], i, arr)) {\n      filtered.push(arr[i]);\n    }\n  }\n  return filtered;\n}',
      codeLanguage: 'javascript',
      keyPoints: [
        'Push original element arr[i], not the boolean result.',
        'Pass (item, index, array) to match native filter.',
        'Always return a new array without mutating input.',
      ],
    },
  },
  {
    id: 'cp-async-1',
    topicId: 'async-patterns',
    topicLabel: 'Async Patterns',
    areaId: 'coding-practice',
    difficulty: 'intermediate',
    typeLabel: 'Coding Challenge',
    question:
      'Write an async function sumResolved(promises) that takes an array of Promises resolving to numbers and returns their total sum.',
    codeChallenge: {
      starterCode:
        'async function sumResolved(promises) {\n  // Await all promises and return their sum\n  \n}\n\nsumResolved([Promise.resolve(10), Promise.resolve(20)]).then(console.log);',
      hint: 'Use const values = await Promise.all(promises); then sum with reduce.',
      testCases: [
        {
          id: 'cp-async-1-tc1',
          label: 'Sums multiple resolved promises',
          inputDisplay: 'await sumResolved([Promise.resolve(10), Promise.resolve(20), Promise.resolve(5)])',
          expectedDisplay: '35',
          mode: 'expression',
          assertExpression:
            'sumResolved([Promise.resolve(10), Promise.resolve(20), Promise.resolve(5)])',
          expectedValue: 35,
        },
        {
          id: 'cp-async-1-tc2',
          label: 'Returns 0 for empty promise array',
          inputDisplay: 'await sumResolved([])',
          expectedDisplay: '0',
          mode: 'expression',
          assertExpression: 'sumResolved([])',
          expectedValue: 0,
        },
        {
          id: 'cp-async-1-tc3',
          label: 'Handles negative and positive values',
          inputDisplay: 'await sumResolved([Promise.resolve(-4), Promise.resolve(14)])',
          expectedDisplay: '10',
          mode: 'expression',
          assertExpression: 'sumResolved([Promise.resolve(-4), Promise.resolve(14)])',
          expectedValue: 10,
        },
      ],
    },
    modelAnswer: {
      simpleAnswer:
        'Use await Promise.all(promises) to resolve all promises concurrently, then sum the resulting numbers using reduce.',
      detailedExplanation:
        'Promise.all resolves inputs in parallel and returns an array of values in order. Summing with reduce((acc, n) => acc + n, 0) also handles empty arrays cleanly.',
      codeExample:
        'async function sumResolved(promises) {\n  const values = await Promise.all(promises);\n  return values.reduce((total, num) => total + num, 0);\n}',
      codeLanguage: 'javascript',
      keyPoints: [
        'Promise.all executes promises concurrently rather than sequentially.',
        'Provide initial value 0 to reduce so empty arrays return 0.',
        'async functions always return a Promise.',
      ],
    },
  },
  {
    id: 'cp-dbg-1',
    topicId: 'debugging',
    topicLabel: 'Debugging',
    areaId: 'coding-practice',
    difficulty: 'beginner',
    typeLabel: 'Coding Challenge',
    question:
      'Fix the closure bug in createCounters(n) so calling each returned function produces [0, 1, 2] instead of [3, 3, 3].',
    codeChallenge: {
      starterCode:
        'function createCounters(n) {\n  const fns = [];\n  for (var i = 0; i < n; i++) {\n    fns.push(() => i);\n  }\n  return fns;\n}\n\nconsole.log(createCounters(3).map((fn) => fn()));',
      hint: 'Change var to let in the for loop so each iteration gets its own block-scoped binding.',
      testCases: [
        {
          id: 'cp-dbg-1-tc1',
          label: 'Returns [0, 1, 2] for createCounters(3)',
          inputDisplay: 'createCounters(3).map((fn) => fn())',
          expectedDisplay: '[0, 1, 2]',
          mode: 'expression',
          assertExpression: 'createCounters(3).map((fn) => fn())',
          expectedValue: [0, 1, 2],
        },
        {
          id: 'cp-dbg-1-tc2',
          label: 'Returns [0, 1, 2, 3, 4] for createCounters(5)',
          inputDisplay: 'createCounters(5).map((fn) => fn())',
          expectedDisplay: '[0, 1, 2, 3, 4]',
          mode: 'expression',
          assertExpression: 'createCounters(5).map((fn) => fn())',
          expectedValue: [0, 1, 2, 3, 4],
        },
        {
          id: 'cp-dbg-1-tc3',
          label: 'Returns [] for createCounters(0)',
          inputDisplay: 'createCounters(0).map((fn) => fn())',
          expectedDisplay: '[]',
          mode: 'expression',
          assertExpression: 'createCounters(0).map((fn) => fn())',
          expectedValue: [],
        },
      ],
    },
    modelAnswer: {
      simpleAnswer:
        'Replace var with let in the for loop so each iteration creates a fresh block-scoped variable captured by each closure.',
      detailedExplanation:
        'With var, all closures share the same function-scoped variable i, which equals n when the loop finishes. Block-scoped let creates a distinct binding per iteration.',
      codeExample:
        'function createCounters(n) {\n  const fns = [];\n  for (let i = 0; i < n; i++) {\n    fns.push(() => i);\n  }\n  return fns;\n}',
      codeLanguage: 'javascript',
      keyPoints: [
        'var is function-scoped, so every closure captures the same final value.',
        'let creates a new lexical environment binding on every loop iteration.',
        'Classic JavaScript closure interview debugging question.',
      ],
    },
  },

  // System Design Questions
  {
    id: 'sd-comp-1',
    topicId: 'component-arch',
    topicLabel: 'Component Architecture',
    areaId: 'system-design',
    difficulty: 'intermediate',
    typeLabel: 'Design Walkthrough',
    question:
      'How would you design a reusable, accessible autocomplete search component for a web app?',
    modelAnswer: {
      simpleAnswer:
        'Debounce user input, cancel stale in-flight requests with AbortController, cache recent query results, and support full keyboard navigation with ARIA combobox attributes.',
      detailedExplanation:
        'A production autocomplete separates UI presentation from data fetching. Debouncing cuts redundant API calls, AbortController prevents out-of-order race conditions, and keyboard support (ArrowUp, ArrowDown, Enter, Escape) ensures accessibility.',
      keyPoints: [
        'Debounce input (250–300ms) and ignore empty whitespace queries.',
        'Prevent race conditions with AbortController or request sequence IDs.',
        'Cache query responses in memory and handle loading, empty, and error states.',
      ],
    },
  },
  {
    id: 'sd-perf-1',
    topicId: 'performance',
    topicLabel: 'Performance',
    areaId: 'system-design',
    difficulty: 'intermediate',
    typeLabel: 'Design Walkthrough',
    question:
      'What techniques would you use to optimize rendering performance for a dashboard showing 10,000 rows?',
    modelAnswer: {
      simpleAnswer:
        'Use server-side pagination or list virtualization (windowing) so only visible rows mount in the DOM, and memoize expensive row computations.',
      detailedExplanation:
        'Rendering 10,000 DOM nodes causes heavy layout and paint costs. Virtualization renders only ~20–30 rows in the viewport plus a small overscan buffer, keeping scroll at a smooth 60fps.',
      keyPoints: [
        'Prefer server-side pagination and filtering whenever possible.',
        'Use list windowing/virtualization for long scrollable feeds.',
        'Debounce search/sort controls and avoid creating new inline objects per row.',
      ],
    },
  },

  // Mock Interview Questions
  {
    id: 'mi-core-1',
    topicId: 'core-js',
    topicLabel: 'Core Fundamentals',
    areaId: 'mock-interview',
    difficulty: 'intermediate',
    typeLabel: 'Mock Interview',
    question:
      'Walk me through what happens when a user clicks a button on a web page — from event dispatch to DOM update.',
    modelAnswer: {
      simpleAnswer:
        'The browser dispatches a click event through capturing, target, and bubbling phases; listeners execute on the Call Stack, state/DOM changes are scheduled, and the browser runs style, layout, and paint before the next frame.',
      detailedExplanation:
        'Understanding the full browser lifecycle — event propagation, microtask flushing, and the rendering pipeline — demonstrates strong practical frontend mastery in technical interviews.',
      keyPoints: [
        'Events travel down (capture), hit target, then bubble up.',
        'Synchronous handler code and microtasks complete before repaint.',
        'Batch DOM writes to avoid forced synchronous layouts (reflows).',
      ],
    },
  },
];

const QUESTION_LOOKUP = new Map<string, InterviewQuestion>(
  INTERVIEW_QUESTIONS_BANK.map((q) => [q.id, q]),
);

export function getInterviewQuestionById(
  questionId: string,
): InterviewQuestion | undefined {
  return QUESTION_LOOKUP.get(questionId);
}

/**
 * Selects a deterministic set of static interview questions tailored to the user's
 * configured preparation area, selected topics, and requested question count.
 */
export function selectQuestionsForSession(
  config: SessionConfiguration,
): InterviewQuestion[] {
  const targetCount = Math.max(1, config.totalQuestions);
  const selectedTopics = new Set(config.selectedTopicIds);

  // Priority 1: Exact area + selected topics
  const exactMatches = INTERVIEW_QUESTIONS_BANK.filter(
    (q) => q.areaId === config.areaId && selectedTopics.has(q.topicId),
  );

  // Priority 2: Same area, other topics
  const sameAreaMatches = INTERVIEW_QUESTIONS_BANK.filter(
    (q) => q.areaId === config.areaId && !selectedTopics.has(q.topicId),
  );

  // Priority 3: General JavaScript interview questions to fill up to targetCount cleanly
  const fallbackMatches = INTERVIEW_QUESTIONS_BANK.filter(
    (q) => q.areaId !== config.areaId,
  );

  const combined = [...exactMatches, ...sameAreaMatches, ...fallbackMatches];
  const uniqueById: InterviewQuestion[] = [];
  const seen = new Set<string>();

  for (const question of combined) {
    if (!seen.has(question.id)) {
      seen.add(question.id);
      uniqueById.push(question);
    }
    if (uniqueById.length >= targetCount) {
      break;
    }
  }

  return uniqueById;
}
