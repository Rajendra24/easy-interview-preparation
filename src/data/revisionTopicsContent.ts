import type {RevisionTopicDetail} from '@/types/revision';

export const REVISION_TOPICS_DETAILS: RevisionTopicDetail[] = [
  {
    slug: 'javascript-basics',
    legacyId: 'rev-js-basics',
    order: 1,
    subjectName: 'JavaScript',
    subjectCode: 'JS',
    title: 'JavaScript Basics',
    subtitle: 'Core concepts, key points, examples and interview questions for quick recall.',
    defaultStatus: 'revised',
    icon: 'js',
    tone: 'warning',
    estimatedMinutes: 6,
    overview:
      'JavaScript is a high-level, dynamic, and interpreted programming language used to add interactivity, logic, and dynamic behavior to web applications.',
    keyPoints: [
      'It is a single-threaded, non-blocking language powered by an event loop.',
      'Runs in the browser and also on the server using runtimes like Node.js.',
      'Supports dynamic typing, first-class functions, and closures.',
      'Used for building interactive, modern full-stack web applications.',
    ],
    inShort:
      'JavaScript helps to make web pages dynamic and interactive. It is flexible, easy to learn, and widely used in modern web development.',
    keyConcepts: [
      {
        id: 'jsb-c1',
        title: 'Single-Threaded Execution & Call Stack',
        explanation:
          'JavaScript executes one statement at a time on a single main thread using a Last-In, First-Out (LIFO) call stack.',
        interviewNote:
          'Explain that non-blocking I/O is achieved via Web APIs and the Event Loop, not by spawning multiple JS threads by default.',
        commonMistake:
          'Confusing single-threaded with synchronous-only. Asynchronous callbacks are offloaded to host APIs.',
      },
      {
        id: 'jsb-c2',
        title: 'Dynamic & Weak Typing',
        explanation:
          'Variables do not have fixed types; types belong to values at runtime and can change when reassigned.',
        interviewNote:
          'Mention typeof quirks such as typeof null === "object" as a classic interview question.',
      },
      {
        id: 'jsb-c3',
        title: 'Strict Mode ("use strict")',
        explanation:
          'Strict mode catches silent errors like accidental global variables and disallows unsafe syntax. ES modules enable strict mode automatically.',
        interviewNote:
          'Always mention that ES6 modules and class bodies run in strict mode by default.',
      },
    ],
    examples: [
      {
        id: 'jsb-e1',
        title: 'Basic Function & Template Literal',
        code: `let name = "Ayaan";\nfunction greet() {\n  return \`Hello, \${name}!\`;\n}\nconsole.log(greet()); // Hello, Ayaan!`,
        language: 'javascript',
        output: 'Hello, Ayaan!',
        explanation:
          'Template literals use backticks (`) to embed expressions directly with ${...}, producing cleaner strings than + concatenation.',
      },
      {
        id: 'jsb-e2',
        title: 'Dynamic Typing & typeof Check',
        code: `let score = 95;\nconsole.log(typeof score);\nscore = "Ninety Five";\nconsole.log(typeof score);`,
        language: 'javascript',
        output: 'number\nstring',
        explanation:
          'Because JavaScript is dynamically typed, the same variable can hold a number first and a string later.',
      },
    ],
    interviewQAs: [
      {
        id: 'jsb-q1',
        question: 'Is JavaScript synchronous or asynchronous?',
        answer:
          'JavaScript itself is single-threaded and synchronous by default, meaning it runs one line at a time. However, browser Web APIs and Node.js libuv let it handle asynchronous tasks like timers, fetch requests, and events without blocking the main thread.',
        difficultyLabel: 'Beginner',
      },
      {
        id: 'jsb-q2',
        question: 'What is the difference between null and undefined?',
        answer:
          'undefined means a variable has been declared but not assigned a value yet. null is an intentional assignment representing "no value" or an empty object reference.',
        codeExample: `let a;\nlet b = null;\nconsole.log(a, b); // undefined null`,
        difficultyLabel: 'Beginner',
      },
      {
        id: 'jsb-q3',
        question: 'What does "use strict" do in JavaScript?',
        answer:
          'It enforces stricter parsing and error handling—for example, throwing a ReferenceError if you assign to an undeclared variable, and making "this" undefined inside plain function calls instead of defaulting to the global object.',
        difficultyLabel: 'Beginner',
      },
    ],
    flashcards: [
      {
        id: 'jsb-f1',
        front: 'What does typeof null return in JavaScript?',
        back: '"object" — a long-standing historical quirk from JavaScript\'s original implementation.',
        hint: 'It is NOT "null".',
      },
      {
        id: 'jsb-f2',
        front: 'How does single-threaded JavaScript stay non-blocking?',
        back: 'Async tasks (timers, network, DOM events) are delegated to browser/Node APIs and queued back via the Event Loop.',
      },
      {
        id: 'jsb-f3',
        front: 'Where is strict mode enabled automatically?',
        back: 'Inside ES Modules (import/export files) and inside JavaScript class bodies.',
      },
    ],
    relatedTopicSlugs: [
      'variables-data-types',
      'operators-conditions',
      'functions-scope',
    ],
  },
  {
    slug: 'variables-data-types',
    legacyId: 'rev-variables-types',
    order: 2,
    subjectName: 'JavaScript',
    subjectCode: 'JS',
    title: 'Variables & Data Types',
    subtitle: 'var vs let vs const, primitive vs reference types, and memory behavior.',
    defaultStatus: 'revised',
    icon: 'code',
    tone: 'brand',
    estimatedMinutes: 6,
    overview:
      'Understanding variable declarations (var, let, const) and the difference between primitive and reference data types prevents subtle mutation and scoping bugs.',
    keyPoints: [
      'Use const by default, let when reassignment is required, and avoid var in modern code.',
      'JavaScript has 7 primitive types: string, number, boolean, undefined, null, symbol, and bigint.',
      'Objects, arrays, and functions are reference types stored by memory address.',
      'let and const are block-scoped and live in the Temporal Dead Zone before declaration.',
    ],
    inShort:
      'Primitives are copied by value and immutable; objects are copied by reference. Prefer const and let for predictable block scoping.',
    keyConcepts: [
      {
        id: 'vdt-c1',
        title: 'var vs let vs const',
        explanation:
          'var is function-scoped and hoisted with undefined. let and const are block-scoped and cannot be accessed before their declaration line (TDZ).',
        interviewNote:
          'Clarify that const prevents variable reassignment, NOT mutation of properties inside a const object or array.',
      },
      {
        id: 'vdt-c2',
        title: 'Primitive vs Reference Values',
        explanation:
          'Assigning a primitive creates an independent copy. Assigning an object copies only the reference pointer, so both variables affect the same object.',
        interviewNote:
          'Mention shallow copy options like spread ({...obj}) and structuredClone() for deep copies.',
      },
    ],
    examples: [
      {
        id: 'vdt-e1',
        title: 'const Object Mutation vs Reassignment',
        code: `const user = { name: "Riya" };\nuser.name = "Aarav"; // Allowed\nconsole.log(user.name);`,
        language: 'javascript',
        output: 'Aarav',
        explanation:
          'const locks the binding to the object reference, not the internal properties of the object.',
      },
      {
        id: 'vdt-e2',
        title: 'Value Copy vs Reference Copy',
        code: `let a = 10; let b = a; b = 20;\nconst arr1 = [1, 2]; const arr2 = arr1; arr2.push(3);\nconsole.log(a, arr1.length);`,
        language: 'javascript',
        output: '10 3',
        explanation:
          'Changing b leaves primitive a unchanged, while pushing to arr2 mutates the shared array referenced by arr1.',
      },
    ],
    interviewQAs: [
      {
        id: 'vdt-q1',
        question: 'What is the Temporal Dead Zone (TDZ)?',
        answer:
          'The TDZ is the period from the start of a block until a let or const variable is initialized. Accessing the variable during the TDZ throws a ReferenceError.',
        difficultyLabel: 'Beginner',
      },
      {
        id: 'vdt-q2',
        question: 'Can you change a property inside a const object?',
        answer:
          'Yes. const prevents reassigning the variable identifier itself, not modifying properties on the object it points to. Use Object.freeze() for shallow immutability.',
        difficultyLabel: 'Beginner',
      },
    ],
    flashcards: [
      {
        id: 'vdt-f1',
        front: 'Name all 7 primitive data types in JavaScript.',
        back: 'string, number, boolean, undefined, null, symbol, bigint.',
      },
      {
        id: 'vdt-f2',
        front: 'What scope does var have vs let/const?',
        back: 'var is function-scoped (or global); let and const are block-scoped ({ ... }).',
      },
    ],
    relatedTopicSlugs: [
      'javascript-basics',
      'operators-conditions',
      'objects-arrays',
    ],
  },
  {
    slug: 'operators-conditions',
    legacyId: 'rev-operators-conditions',
    order: 3,
    subjectName: 'JavaScript',
    subjectCode: 'JS',
    title: 'Operators & Conditions',
    subtitle: 'Strict equality (===), truthy/falsy values, nullish coalescing, and control flow.',
    defaultStatus: 'revised',
    icon: 'code',
    tone: 'secondary',
    estimatedMinutes: 5,
    overview:
      'Operators and conditional logic control program flow. Knowing how JavaScript handles type coercion, short-circuit evaluation, and truthiness prevents classic bugs.',
    keyPoints: [
      'Always prefer === (strict equality) over == to avoid surprising type coercion.',
      'Only 7 values are falsy: false, 0, -0, 0n, "", null, undefined, and NaN.',
      'Nullish coalescing (??) falls back only for null or undefined, preserving 0 and "".',
      'Optional chaining (?.) safely accesses deeply nested properties without throwing.',
    ],
    inShort:
      'Use === for safe comparisons, ?? for defaults that keep 0/false, and ?. to safely read optional nested properties.',
    keyConcepts: [
      {
        id: 'oc-c1',
        title: '== vs === Equality',
        explanation:
          '== converts operands to a common type before comparing (e.g., 5 == "5" is true). === checks both value and type with no coercion.',
        interviewNote:
          'Highlight that NaN === NaN is false; use Number.isNaN(x) to test for NaN.',
      },
      {
        id: 'oc-c2',
        title: 'Logical OR (||) vs Nullish Coalescing (??)',
        explanation:
          '|| returns the right-hand value for ANY falsy left value (including 0 or ""). ?? only falls back when the left side is null or undefined.',
        interviewNote:
          'A favorite interview example: 0 || 10 returns 10, whereas 0 ?? 10 returns 0.',
      },
    ],
    examples: [
      {
        id: 'oc-e1',
        title: 'Nullish Coalescing vs Logical OR',
        code: `const count = 0;\nconsole.log(count || 10);\nconsole.log(count ?? 10);`,
        language: 'javascript',
        output: '10\n0',
        explanation:
          '|| treats 0 as falsy and falls back to 10, while ?? preserves 0 because 0 is neither null nor undefined.',
      },
    ],
    interviewQAs: [
      {
        id: 'oc-q1',
        question: 'When should you use ?? instead of ||?',
        answer:
          'Use ?? when 0, false, or an empty string "" are valid values and you only want a fallback when the value is null or undefined.',
        difficultyLabel: 'Beginner',
      },
      {
        id: 'oc-q2',
        question: 'Why does [] == ![] evaluate to true?',
        answer:
          'With loose equality (==), ![] becomes false, both sides coerce to numbers (0 == 0), which evaluates to true. Always use === in production code.',
        difficultyLabel: 'Intermediate',
      },
    ],
    flashcards: [
      {
        id: 'oc-f1',
        front: 'What is the output of 0 ?? 42?',
        back: '0 — because ?? only triggers for null or undefined.',
      },
      {
        id: 'oc-f2',
        front: 'How do you reliably check if a value is NaN?',
        back: 'Use Number.isNaN(value), because NaN === NaN is always false.',
      },
    ],
    relatedTopicSlugs: [
      'variables-data-types',
      'functions-scope',
      'es6-features',
    ],
  },
  {
    slug: 'functions-scope',
    legacyId: 'rev-functions-scope',
    order: 4,
    subjectName: 'JavaScript',
    subjectCode: 'JS',
    title: 'Functions & Scope',
    subtitle: 'Declarations, hoisting, lexical scope, closures, and this binding.',
    defaultStatus: 'revised',
    icon: 'function',
    tone: 'info',
    estimatedMinutes: 8,
    overview:
      'Functions are first-class citizens in JavaScript. Mastering lexical scope, hoisting, and closures is essential for both frontend interviews and clean architecture.',
    keyPoints: [
      'Function declarations are hoisted with their body; function expressions are not.',
      'Lexical scope means inner functions resolve variables based on where they were written.',
      'A closure is a function bundled together with references to its surrounding lexical state.',
      'Arrow functions inherit "this" lexically from their enclosing scope.',
    ],
    inShort:
      'Functions remember the scope where they were created (closures), and arrow functions inherit "this" instead of binding their own.',
    keyConcepts: [
      {
        id: 'fs-c1',
        title: 'Closures & Data Encapsulation',
        explanation:
          'When an inner function is returned or passed out of an outer function, it retains live access to the outer function\'s local variables.',
        interviewNote:
          'Give a real-world use case: private counters, memoization caches, debounce/throttle utilities, and React hooks.',
        commonMistake:
          'Using var in a for-loop with setTimeout creates one shared binding; let creates a fresh binding per iteration.',
      },
      {
        id: 'fs-c2',
        title: 'Arrow Functions vs Regular Functions',
        explanation:
          'Arrow functions have shorter syntax, no own "this", no "arguments" object, and cannot be called with "new" as constructors.',
        interviewNote:
          'Avoid arrow functions as object methods if you rely on dynamic "this" pointing to the object.',
      },
    ],
    examples: [
      {
        id: 'fs-e1',
        title: 'Closure Counter Example',
        code: `function createCounter() {\n  let count = 0;\n  return () => ++count;\n}\nconst next = createCounter();\nconsole.log(next(), next());`,
        language: 'javascript',
        output: '1 2',
        explanation:
          'The returned arrow function closes over count, preserving private state between calls without exposing count globally.',
      },
      {
        id: 'fs-e2',
        title: 'let vs var in Async Loop',
        code: `for (let i = 1; i <= 3; i++) {\n  setTimeout(() => console.log(i), 0);\n}`,
        language: 'javascript',
        output: '1\n2\n3',
        explanation:
          'let creates a new block-scoped variable for each iteration so every callback remembers its own value of i.',
      },
    ],
    interviewQAs: [
      {
        id: 'fs-q1',
        question: 'What is a closure in JavaScript? Give a practical use case.',
        answer:
          'A closure occurs when an inner function remembers and accesses variables from its outer lexical scope even after the outer function has finished executing. Practical uses include data privacy, memoization, currying, and debounce functions.',
        difficultyLabel: 'Beginner',
      },
      {
        id: 'fs-q2',
        question: 'How do call, apply, and bind differ?',
        answer:
          'call and apply invoke a function immediately with a specified "this" context (call takes comma-separated arguments, apply takes an array). bind returns a new function with "this" permanently bound without invoking it right away.',
        difficultyLabel: 'Intermediate',
      },
    ],
    flashcards: [
      {
        id: 'fs-f1',
        front: 'What is lexical scoping?',
        back: 'Scope is determined by where variables and functions are physically written in source code, not where they are called.',
      },
      {
        id: 'fs-f2',
        front: 'Do arrow functions have their own "this"?',
        back: 'No. Arrow functions capture "this" lexically from the nearest enclosing non-arrow scope.',
      },
      {
        id: 'fs-f3',
        front: 'What does Function.prototype.bind() return?',
        back: 'A new function with a fixed "this" value (and optional pre-filled arguments), without executing it immediately.',
      },
    ],
    relatedTopicSlugs: [
      'objects-arrays',
      'es6-features',
      'async-javascript',
    ],
    linkedWeakAreaSlug: 'closures',
  },
  {
    slug: 'objects-arrays',
    legacyId: 'rev-objects-arrays',
    order: 5,
    subjectName: 'JavaScript',
    subjectCode: 'JS',
    title: 'Objects & Arrays',
    subtitle: 'Higher-order array methods (map, filter, reduce), immutability, and object helpers.',
    defaultStatus: 'in-progress',
    icon: 'braces',
    tone: 'accent',
    estimatedMinutes: 7,
    overview:
      'Objects and arrays store structured application data. Mastering non-mutating array transformations (map, filter, reduce) and object iteration is tested in almost every JS interview.',
    keyPoints: [
      'map transforms each element and returns a new array of the same length.',
      'filter keeps elements matching a boolean predicate without mutating the original array.',
      'reduce accumulates an array into a single value, object, or summary.',
      'Use Object.keys, Object.values, and Object.entries to iterate cleanly over objects.',
    ],
    inShort:
      'Prefer immutable array methods (map, filter, reduce) over manual mutation so UI state stays predictable and bug-free.',
    keyConcepts: [
      {
        id: 'oa-c1',
        title: 'map vs forEach',
        explanation:
          'map returns a brand-new transformed array and supports chaining. forEach executes a side effect per item and always returns undefined.',
        interviewNote:
          'Never use map when you ignore the return value, and never expect forEach to return a new array.',
      },
      {
        id: 'oa-c2',
        title: 'Shallow Copy vs Deep Copy',
        explanation:
          'Spread ({...obj} or [...arr]) only copies top-level properties; nested objects still share references. Use structuredClone() for deep clones.',
        interviewNote:
          'Note that JSON.parse(JSON.stringify(obj)) drops undefined values, Dates, and functions.',
      },
    ],
    examples: [
      {
        id: 'oa-e1',
        title: 'Chaining filter and reduce',
        code: `const prices = [120, 45, 200, 30];\nconst total = prices\n  .filter((p) => p >= 100)\n  .reduce((sum, p) => sum + p, 0);\nconsole.log(total);`,
        language: 'javascript',
        output: '320',
        explanation:
          'filter selects items >= 100 ([120, 200]) and reduce sums them starting from initial value 0.',
      },
    ],
    interviewQAs: [
      {
        id: 'oa-q1',
        question: 'What is the difference between slice() and splice()?',
        answer:
          'slice(start, end) returns a shallow copy of a portion of an array without mutating the original. splice(start, deleteCount, ...items) mutates the original array in place by removing or inserting items.',
        difficultyLabel: 'Beginner',
      },
      {
        id: 'oa-q2',
        question: 'Why is an initial value recommended in Array.prototype.reduce()?',
        answer:
          'Providing an initial value (like 0 or {}) prevents a TypeError on empty arrays and ensures the accumulator starts with the exact type you expect.',
        difficultyLabel: 'Intermediate',
      },
    ],
    flashcards: [
      {
        id: 'oa-f1',
        front: 'Does Array.prototype.map() mutate the original array?',
        back: 'No, map() creates and returns a new array of the same length.',
      },
      {
        id: 'oa-f2',
        front: 'Which method mutates in place: slice or splice?',
        back: 'splice() mutates the original array; slice() does not.',
      },
    ],
    relatedTopicSlugs: [
      'functions-scope',
      'es6-features',
      'variables-data-types',
    ],
    linkedWeakAreaSlug: 'higher-order-functions',
  },
  {
    slug: 'es6-features',
    legacyId: 'rev-es6-features',
    order: 6,
    subjectName: 'JavaScript',
    subjectCode: 'JS',
    title: 'ES6+ Features',
    subtitle: 'Destructuring, spread/rest operators, modules, default parameters, and Set/Map.',
    defaultStatus: 'not-started',
    icon: 'layers',
    tone: 'brand',
    estimatedMinutes: 6,
    overview:
      'Modern ES6+ syntax makes JavaScript concise, expressive, and safer. Destructuring, spread/rest, and ES Modules are used daily in React and Next.js codebases.',
    keyPoints: [
      'Destructuring extracts object properties or array items cleanly in a single line.',
      'Spread (...) expands iterables/objects; Rest (...) gathers remaining items into an array.',
      'ES Modules (import/export) are statically analyzable, enabling tree-shaking.',
      'Set stores unique values; Map allows any data type as a key with guaranteed insertion order.',
    ],
    inShort:
      'ES6+ features reduce boilerplate while improving readability, immutability, and modular code organization.',
    keyConcepts: [
      {
        id: 'es6-c1',
        title: 'Spread vs Rest Syntax',
        explanation:
          'Both use "...". Rest collects remaining function arguments or destructured properties; Spread unpacks elements into arrays, objects, or function calls.',
        interviewNote:
          'Rest parameters must always be the last parameter in a function signature.',
      },
      {
        id: 'es6-c2',
        title: 'Default Parameters & Destructuring Defaults',
        explanation:
          'Default values apply only when the argument or property is strictly undefined (not null or 0).',
        interviewNote:
          'Combining object destructuring with default parameters makes component props clean and resilient.',
      },
    ],
    examples: [
      {
        id: 'es6-e1',
        title: 'Destructuring, Rest & Spread',
        code: `const user = { name: "Kiran", role: "Frontend", level: "Mid" };\nconst { name, ...meta } = user;\nconst updated = { ...user, level: "Senior" };\nconsole.log(name, updated.level, Object.keys(meta).length);`,
        language: 'javascript',
        output: 'Kiran Senior 2',
        explanation:
          'Rest gathers remaining properties into meta, while spread builds a new updated object without mutating user.',
      },
    ],
    interviewQAs: [
      {
        id: 'es6-q1',
        question: 'What is the difference between named exports and default exports?',
        answer:
          'A module can have multiple named exports (imported with matching curly-brace names) and at most one default export (imported with any local identifier name).',
        difficultyLabel: 'Beginner',
      },
    ],
    flashcards: [
      {
        id: 'es6-f1',
        front: 'How do you quickly remove duplicate primitives from an array?',
        back: '[...new Set(array)] — Set keeps only unique values.',
      },
      {
        id: 'es6-f2',
        front: 'When does a default parameter value get used?',
        back: 'Only when the argument is omitted or explicitly undefined.',
      },
    ],
    relatedTopicSlugs: [
      'objects-arrays',
      'functions-scope',
      'async-javascript',
    ],
  },
  {
    slug: 'async-javascript',
    legacyId: 'rev-async-js',
    order: 7,
    subjectName: 'JavaScript',
    subjectCode: 'JS',
    title: 'Async JavaScript',
    subtitle: 'Promises, async/await, event loop microtasks, and concurrent error handling.',
    defaultStatus: 'need-focus',
    icon: 'async',
    tone: 'secondary',
    estimatedMinutes: 8,
    overview:
      'Asynchronous JavaScript powers API calls, timers, and responsive UIs. Understanding Promises, async/await, and the Event Loop microtask queue is one of the highest-frequency interview topics.',
    keyPoints: [
      'A Promise has three states: pending, fulfilled, or rejected (and settles only once).',
      'async functions always return a Promise; await pauses only inside that async function.',
      'Microtasks (Promise .then callbacks) always run before macrotasks (setTimeout).',
      'Use Promise.all() for parallel independent requests and try/catch with async/await.',
    ],
    inShort:
      'Master Promise states, microtask vs macrotask order, and parallel execution with Promise.all to ace async JavaScript questions.',
    keyConcepts: [
      {
        id: 'aj-c1',
        title: 'Event Loop: Microtasks vs Macrotasks',
        explanation:
          'After synchronous call-stack code finishes, the Event Loop drains the entire Microtask Queue (Promises, queueMicrotask) before picking the next Macrotask (setTimeout, UI events).',
        interviewNote:
          'This explains why Promise.resolve().then(...) always logs BEFORE setTimeout(..., 0).',
        commonMistake:
          'Assuming setTimeout(..., 0) runs immediately after synchronous code before Promises.',
      },
      {
        id: 'aj-c2',
        title: 'Promise Combinators (all, allSettled, race, any)',
        explanation:
          'Promise.all fails fast on the first rejection; Promise.allSettled waits for every promise to finish and reports each status.',
        interviewNote:
          'Mention Promise.allSettled when you want partial dashboard results even if one endpoint fails.',
      },
    ],
    examples: [
      {
        id: 'aj-e1',
        title: 'Event Loop Execution Order',
        code: `console.log("1");\nsetTimeout(() => console.log("2"), 0);\nPromise.resolve().then(() => console.log("3"));\nconsole.log("4");`,
        language: 'javascript',
        output: '1\n4\n3\n2',
        explanation:
          'Synchronous logs (1, 4) run first, then the microtask Promise callback (3), and finally the macrotask timer (2).',
      },
      {
        id: 'aj-e2',
        title: 'async / await with try-catch',
        code: `async function loadUser() {\n  try {\n    const data = await Promise.resolve({ name: "Meera" });\n    console.log(data.name);\n  } catch (err) {\n    console.error("Failed:", err.message);\n  }\n}\nloadUser();`,
        language: 'javascript',
        output: 'Meera',
        explanation:
          'await unwraps the resolved value cleanly while try/catch handles rejected Promises just like synchronous errors.',
      },
    ],
    interviewQAs: [
      {
        id: 'aj-q1',
        question: 'What is a Promise and what are its states?',
        answer:
          'A Promise is an object representing the eventual completion or failure of an asynchronous operation. Its three states are pending, fulfilled (resolved with a value), and rejected (failed with a reason).',
        difficultyLabel: 'Beginner',
      },
      {
        id: 'aj-q2',
        question: 'What is the difference between Promise.all and Promise.allSettled?',
        answer:
          'Promise.all resolves when all promises succeed and rejects immediately if any single promise rejects. Promise.allSettled waits for all promises to finish and returns an array describing each outcome ({status: "fulfilled" | "rejected"}).',
        difficultyLabel: 'Intermediate',
      },
    ],
    flashcards: [
      {
        id: 'aj-f1',
        front: 'Which runs first: Promise.then() or setTimeout(fn, 0)?',
        back: 'Promise.then() runs first because microtasks are drained before macrotasks.',
      },
      {
        id: 'aj-f2',
        front: 'What does an async function always return?',
        back: 'A Promise (wrapping any returned value or thrown error).',
      },
      {
        id: 'aj-f3',
        front: 'What happens if one promise rejects inside Promise.all()?',
        back: 'Promise.all() rejects immediately (fail-fast) with that first rejection reason.',
      },
    ],
    relatedTopicSlugs: [
      'error-handling',
      'functions-scope',
      'es6-features',
    ],
    linkedWeakAreaSlug: 'async-javascript',
  },
  {
    slug: 'dom-events',
    legacyId: 'rev-dom-events',
    order: 8,
    subjectName: 'JavaScript',
    subjectCode: 'JS',
    title: 'DOM & Events',
    subtitle: 'DOM selection, event bubbling/capturing, delegation, and preventDefault.',
    defaultStatus: 'not-started',
    icon: 'dom',
    tone: 'info',
    estimatedMinutes: 6,
    overview:
      'The Document Object Model (DOM) connects JavaScript to HTML elements. Understanding event propagation and event delegation helps build fast, interactive interfaces.',
    keyPoints: [
      'Event propagation has 3 phases: Capturing (down), Target, and Bubbling (up).',
      'Event delegation attaches one listener to a parent to handle events from dynamic children.',
      'event.preventDefault() stops default browser actions; event.stopPropagation() stops bubbling.',
      'Use event.target (origin element) vs event.currentTarget (element owning the listener).',
    ],
    inShort:
      'Event delegation reduces memory overhead and works automatically for dynamically added elements by leveraging event bubbling.',
    keyConcepts: [
      {
        id: 'de-c1',
        title: 'Event Bubbling & Delegation',
        explanation:
          'Most events bubble up from the clicked element through its ancestors. A single listener on a parent container can inspect event.target.closest() to handle many items efficiently.',
        interviewNote:
          'Highlight why delegation improves performance in long lists and tables.',
      },
    ],
    examples: [
      {
        id: 'de-e1',
        title: 'Event Delegation Pattern',
        code: `list.addEventListener("click", (event) => {\n  const btn = event.target.closest("button");\n  if (!btn) return;\n  console.log("Clicked:", btn.dataset.id);\n});`,
        language: 'javascript',
        output: 'Clicked: item-3',
        explanation:
          'One listener on the parent list handles clicks on any nested button, even items inserted later.',
      },
    ],
    interviewQAs: [
      {
        id: 'de-q1',
        question: 'What is the difference between event.target and event.currentTarget?',
        answer:
          'event.target is the deepest element that actually triggered the event. event.currentTarget is the element to which the event listener is attached.',
        difficultyLabel: 'Beginner',
      },
    ],
    flashcards: [
      {
        id: 'de-f1',
        front: 'What are the 3 phases of DOM event propagation?',
        back: '1. Capturing phase, 2. Target phase, 3. Bubbling phase.',
      },
      {
        id: 'de-f2',
        front: 'Difference between preventDefault() and stopPropagation()?',
        back: 'preventDefault() cancels default browser behavior (like form submit); stopPropagation() stops the event from bubbling/capturing further.',
      },
    ],
    relatedTopicSlugs: [
      'javascript-basics',
      'async-javascript',
      'error-handling',
    ],
  },
  {
    slug: 'error-handling',
    legacyId: 'rev-error-handling',
    order: 9,
    subjectName: 'JavaScript',
    subjectCode: 'JS',
    title: 'Error Handling',
    subtitle: 'try/catch/finally, throwing custom Errors, and async rejection handling.',
    defaultStatus: 'need-focus',
    icon: 'shield',
    tone: 'accent',
    estimatedMinutes: 5,
    overview:
      'Defensive error handling keeps applications resilient when parsing JSON, calling APIs, or validating user input.',
    keyPoints: [
      'try/catch handles runtime errors synchronously; finally always runs for cleanup.',
      'Always throw Error instances (throw new Error("...")) so stack traces are preserved.',
      'try/catch does NOT catch errors inside plain setTimeout callbacks; handle them inside the callback or with async/await.',
      'Built-in error types include TypeError, ReferenceError, SyntaxError, and RangeError.',
    ],
    inShort:
      'Throw descriptive Error objects, clean up resources in finally, and always attach error handlers to async operations.',
    keyConcepts: [
      {
        id: 'eh-c1',
        title: 'try / catch / finally Execution',
        explanation:
          'Code in finally executes whether try succeeds or catch runs—even if try contains a return statement.',
        interviewNote:
          'Use finally to turn off loading spinners or release locks reliably.',
      },
    ],
    examples: [
      {
        id: 'eh-e1',
        title: 'Safe JSON Parsing with finally',
        code: `function parseConfig(raw) {\n  try {\n    return JSON.parse(raw);\n  } catch (err) {\n    console.log("Invalid JSON:", err.name);\n    return {};\n  } finally {\n    console.log("Parse attempt finished");\n  }\n}\nparseConfig("{bad}");`,
        language: 'javascript',
        output: 'Invalid JSON: SyntaxError\nParse attempt finished',
        explanation:
          'Invalid JSON throws a SyntaxError caught gracefully while finally still runs.',
      },
    ],
    interviewQAs: [
      {
        id: 'eh-q1',
        question: 'Why should you throw new Error() instead of throwing a plain string?',
        answer:
          'An Error instance captures name, message, and a full stack trace, making debugging, logging, and error monitoring dramatically easier.',
        difficultyLabel: 'Beginner',
      },
    ],
    flashcards: [
      {
        id: 'eh-f1',
        front: 'Does the finally block run if try has a return statement?',
        back: 'Yes — finally always executes before the function returns.',
      },
      {
        id: 'eh-f2',
        front: 'What error is thrown when parsing malformed JSON?',
        back: 'SyntaxError.',
      },
    ],
    relatedTopicSlugs: [
      'async-javascript',
      'javascript-basics',
      'revision-recap',
    ],
    linkedWeakAreaSlug: 'error-handling',
  },
  {
    slug: 'revision-recap',
    legacyId: 'rev-final-recap',
    order: 10,
    subjectName: 'JavaScript',
    subjectCode: 'JS',
    title: 'Revision & Practice Recap',
    subtitle: 'High-frequency JavaScript Beginner interview checklist for final prep.',
    defaultStatus: 'revised',
    icon: 'layers',
    tone: 'warning',
    estimatedMinutes: 5,
    overview:
      'A high-signal final checklist combining the most frequently tested JavaScript Beginner concepts before you step into a technical screening.',
    keyPoints: [
      'Explain var/let/const, hoisting, and TDZ with a 3-line example.',
      'Be ready to trace closure loops and microtask vs macrotask output.',
      'Differentiate map/filter/reduce and shallow vs deep object copies.',
      'Practice speaking aloud: state the definition, give a concise example, then mention one edge case.',
    ],
    inShort:
      'Structure every interview answer in 3 parts: clear definition, short working example, and practical trade-off or edge case.',
    keyConcepts: [
      {
        id: 'rr-c1',
        title: 'The 3-Step Interview Answer Formula',
        explanation:
          'Start with a 1-sentence plain-English definition, follow with a 4-line code example, and finish with a real project use case.',
        interviewNote:
          'Interviewers value clarity and structured communication over memorizing long textbook paragraphs.',
      },
    ],
    examples: [
      {
        id: 'rr-e1',
        title: 'Mini Output-Tracing Warmup',
        code: `const nums = [1, 2, 3];\nconst doubled = nums.map((n) => n * 2);\nconsole.log(doubled.join("-"));`,
        language: 'javascript',
        output: '2-4-6',
        explanation:
          'Combines const, arrow functions, non-mutating map, and Array.prototype.join.',
      },
    ],
    interviewQAs: [
      {
        id: 'rr-q1',
        question: 'What are the top 3 JavaScript topics interviewers test junior developers on?',
        answer:
          '1) Scope, hoisting, and closures; 2) Asynchronous JavaScript (Promises, async/await, Event Loop); and 3) Array/Object manipulation with immutability.',
        difficultyLabel: 'Beginner',
      },
    ],
    flashcards: [
      {
        id: 'rr-f1',
        front: 'What is the 3-step structure for answering any JS concept question?',
        back: '1. Simple definition, 2. Short code example, 3. Practical use case or edge case.',
      },
    ],
    relatedTopicSlugs: [
      'javascript-basics',
      'functions-scope',
      'async-javascript',
    ],
  },
];

export function resolveRevisionTopicSlug(idOrSlug: string): string | null {
  const normalized = idOrSlug.trim().toLowerCase();
  const match = REVISION_TOPICS_DETAILS.find(
    (topic) => topic.slug === normalized || topic.legacyId === normalized,
  );
  return match?.slug ?? null;
}

export function getRevisionTopicBySlug(
  slug: string,
): RevisionTopicDetail | null {
  const canonical = resolveRevisionTopicSlug(slug);
  if (!canonical) return null;
  return (
    REVISION_TOPICS_DETAILS.find((topic) => topic.slug === canonical) ?? null
  );
}
