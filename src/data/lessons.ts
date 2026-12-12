import type {SectionLessonContent} from '@/types/lesson';

/**
 * Structured lesson content for all 10 JavaScript Beginner sections.
 * Designed so real CMS/API content can replace this static dictionary later.
 */
export const JAVASCRIPT_BEGINNER_LESSONS: Record<string, SectionLessonContent> =
  {
    'js-basics': {
      sectionId: 'js-basics',
      topics: [
        {
          id: 'what-is-javascript',
          order: 1,
          title: 'What is JavaScript?',
          shortDescription:
            'Understand how JavaScript makes web pages dynamic and interactive.',
          summary:
            'JavaScript is a programming language used to make web pages interactive. It runs in the browser and can add dynamic behavior like handling clicks, updating text, showing/hiding content, etc.',
          hinglishSummary:
            'JavaScript ek programming language hai jo web pages ko interactive banati hai. Ye browser me directly run hoti hai aur clicks handle karna, text update karna aur dynamic UI banana aasan karti hai.',
          keyPoints: [
            'It is a lightweight, high-level, and versatile language.',
            'Runs directly in the browser (no separate installation needed).',
            'Used for both frontend (UI) and backend (with Node.js).',
          ],
          hinglishKeyPoints: [
            'Ye ek lightweight, high-level aur versatile language hai.',
            'Browser me directly run hoti hai — koi alag setup zaroori nahi.',
            'Frontend (UI) aur Backend (Node.js) dono me use hoti hai.',
          ],
          example: {
            id: 'js-basics-ex-1',
            title: 'Example: Your First JavaScript Program',
            language: 'javascript',
            code: 'console.log("Hello, JavaScript!");',
            output: 'Hello, JavaScript!',
            explanation:
              'console.log() is used to print a message in the browser\'s console. Here, it prints "Hello, JavaScript!".',
            hinglishExplanation:
              'console.log() browser console me message print karne ke liye use hota hai. Yahan ye "Hello, JavaScript!" print karta hai.',
          },
          completedByDefault: true,
          aiSuggestions: [
            'Explain with example',
            'Uses of JavaScript',
            'How to run JS?',
            'What is console.log?',
          ],
        },
        {
          id: 'how-to-run-javascript',
          order: 2,
          title: 'How to Run JavaScript?',
          shortDescription:
            'Learn different ways to run JavaScript (code editor, browser console, etc.).',
          summary:
            'You can run JavaScript inside browser DevTools, embed it in an HTML file with a <script> tag, or execute it outside the browser using Node.js.',
          hinglishSummary:
            'Aap JavaScript ko browser DevTools Console me, HTML file ke <script> tag me, ya Node.js ke through terminal me chala sakte hain.',
          keyPoints: [
            'Open Chrome DevTools (F12) → Console tab to test snippets instantly.',
            'Link external .js files in HTML using <script src="app.js" defer></script>.',
            'Use Node.js in your terminal with `node index.js` for server or CLI scripts.',
          ],
          example: {
            id: 'js-basics-ex-2',
            title: 'Example: Linking JavaScript with defer',
            language: 'html',
            code: '<script src="app.js" defer></script>\n// app.js\nconsole.log("Script loaded safely!");',
            output: 'Script loaded safely!',
            explanation:
              'The defer attribute downloads the script in parallel and runs it only after the HTML document is parsed.',
          },
          completedByDefault: false,
          aiSuggestions: [
            'What does defer do?',
            'Browser vs Node.js',
            'Explain with example',
            'Where to place script tag?',
          ],
        },
        {
          id: 'js-syntax-rules',
          order: 3,
          title: 'JavaScript Syntax & Rules',
          shortDescription:
            'Statements, case sensitivity, identifiers, and semicolons.',
          summary:
            'JavaScript is case-sensitive and executes statements top-to-bottom. Using clear camelCase identifiers and consistent semicolons keeps code readable and bug-free.',
          hinglishSummary:
            'JavaScript case-sensitive hai aur statements top-to-bottom run hote hain. camelCase naming aur consistent semicolons code ko clean rakhte hain.',
          keyPoints: [
            'Identifiers are case-sensitive: `userName` and `username` are different.',
            'Use camelCase for variables and functions (e.g., `totalScore`).',
            'Semicolons terminate statements cleanly and prevent edge-case ASI bugs.',
          ],
          example: {
            id: 'js-basics-ex-3',
            title: 'Example: Case Sensitivity & camelCase',
            language: 'javascript',
            code: 'const userName = "Aarav";\nconst username = "Meera";\nconsole.log(userName, username);',
            output: 'Aarav Meera',
            explanation:
              'Because JavaScript is case-sensitive, userName and username store two separate values.',
          },
          completedByDefault: false,
          aiSuggestions: [
            'Are semicolons mandatory?',
            'Valid variable names',
            'What is ASI?',
            'Explain with example',
          ],
        },
        {
          id: 'comments-in-js',
          order: 4,
          title: 'Comments in JavaScript',
          shortDescription:
            'Write clear single-line and multi-line notes ignored by the engine.',
          summary:
            'Comments let developers document intent and temporarily disable lines during debugging without affecting program execution.',
          hinglishSummary:
            'Comments code ka purpose samjhane ke liye likhe jaate hain. JavaScript engine comments ko execution ke time ignore karta hai.',
          keyPoints: [
            'Use `//` for single-line comments.',
            'Use `/* ... */` for multi-line explanations.',
            'Explain *why* something is done rather than restating obvious code.',
          ],
          example: {
            id: 'js-basics-ex-4',
            title: 'Example: Single-Line & Multi-Line Comments',
            language: 'javascript',
            code: '// Calculate passing score threshold\nconst passScore = 70;\n/* Multiple lines can explain\n   business rules cleanly */\nconsole.log(passScore);',
            output: '70',
            explanation:
              'Both comment styles are skipped by the JavaScript engine, so only 70 is printed.',
          },
          completedByDefault: false,
          aiSuggestions: [
            'Good comment habits',
            'Shortcut to comment code',
            'Explain with example',
            'What is JSDoc?',
          ],
        },
        {
          id: 'first-program-output',
          order: 5,
          title: 'First Program & Output',
          shortDescription:
            'Print values, tables, and formatted logs in the console.',
          summary:
            'Beyond basic console.log(), the console object provides helpful inspection tools like console.table() and console.warn() to debug values clearly.',
          hinglishSummary:
            'Basic console.log() ke alawa console.table() aur console.warn() jaise tools debugging ko bahut fast aur clean bana dete hain.',
          keyPoints: [
            'Pass multiple values to `console.log(label, value)` for quick inspection.',
            'Use template literals `` `Score: ${score}` `` for clean formatted messages.',
            'Use `console.table()` to inspect arrays of objects neatly.',
          ],
          example: {
            id: 'js-basics-ex-5',
            title: 'Example: Formatted Console Output',
            language: 'javascript',
            code: 'const topic = "JavaScript Basics";\nconst completed = 5;\nconsole.log(`${topic}: ${completed}/5 topics ready!`);',
            output: 'JavaScript Basics: 5/5 topics ready!',
            explanation:
              'Template literals use backticks (`) and ${...} placeholders to build dynamic strings cleanly.',
          },
          completedByDefault: false,
          aiSuggestions: [
            'console.log vs console.table',
            'How template literals work',
            'Explain with example',
            'Browser alert vs console',
          ],
        },
      ],
      extraExamples: [
        {
          id: 'js-basics-extra-1',
          title: 'Logging Multiple Values Together',
          language: 'javascript',
          code: 'const role = "Frontend Developer";\nconst track = "JavaScript Beginner";\nconsole.log("Role:", role, "| Track:", track);',
          output: 'Role: Frontend Developer | Track: JavaScript Beginner',
          explanation:
            'console.log accepts comma-separated arguments and prints them with spaces in between.',
        },
        {
          id: 'js-basics-extra-2',
          title: 'Quick Arithmetic Expression in Console',
          language: 'javascript',
          code: 'const questionsSolved = 18;\nconst totalQuestions = 24;\nconsole.log("Remaining:", totalQuestions - questionsSolved);',
          output: 'Remaining: 6',
          explanation:
            'JavaScript evaluates expressions like totalQuestions - questionsSolved before logging the result.',
        },
      ],
      practiceQuestions: [
        {
          id: 'q-jsb-1',
          question:
            'Which method prints a message to the browser developer console?',
          options: [
            'print("Hello")',
            'console.log("Hello")',
            'window.write("Hello")',
            'system.out("Hello")',
          ],
          correctIndex: 1,
          explanation:
            'console.log() outputs values and debug messages to the browser or Node.js console.',
        },
        {
          id: 'q-jsb-2',
          question: 'Which statement about JavaScript identifiers is true?',
          options: [
            'JavaScript is case-insensitive',
            'userName and username refer to different variables',
            'Variable names can start with a number',
            'Comments are executed at runtime',
          ],
          correctIndex: 1,
          explanation:
            'JavaScript is strictly case-sensitive, so userName and username are treated as two distinct identifiers.',
        },
        {
          id: 'q-jsb-3',
          question:
            'Why is the `defer` attribute commonly added to `<script src="app.js" defer>`?',
          options: [
            'It skips downloading the file completely',
            'It executes the script only after HTML parsing finishes',
            'It converts JavaScript into CSS',
            'It disables console.log()',
          ],
          correctIndex: 1,
          explanation:
            'defer downloads the script without blocking HTML parsing and runs it once the DOM is ready.',
        },
      ],
      quickNotes: [
        'JavaScript runs natively in every modern browser and on servers via Node.js.',
        'Always prefer `<script src="..." defer></script>` so scripts do not block initial HTML rendering.',
        'JavaScript is case-sensitive — stick to camelCase for variables and functions.',
        'Use `//` for single-line comments and `/* ... */` for multi-line blocks.',
      ],
      interviewQa: [
        {
          id: 'qa-jsb-1',
          question: 'Is JavaScript a compiled or interpreted language?',
          answer:
            'Modern JavaScript engines like V8 use Just-In-Time (JIT) compilation: they parse and interpret code quickly, then compile hot code paths to optimized machine code at runtime.',
        },
        {
          id: 'qa-jsb-2',
          question:
            'What is the difference between `async` and `defer` on a `<script>` tag?',
          answer:
            'Both download scripts in parallel without blocking HTML parsing. `async` executes as soon as download completes (possibly out of order), while `defer` waits until HTML parsing finishes and preserves script order.',
          codeSnippet: '<script src="app.js" defer></script>',
        },
      ],
    },

    'variables-data-types': {
      sectionId: 'variables-data-types',
      topics: [
        {
          id: 'var-let-const',
          order: 1,
          title: 'var, let & const Explained',
          shortDescription:
            'Understand block scope, reassignment, and modern defaults.',
          summary:
            'Use `const` by default for values that will not be reassigned, `let` when a binding needs to change, and avoid legacy `var` due to function-scoping quirks.',
          hinglishSummary:
            'Default me `const` use karein jab value reassign nahi karni ho, `let` jab value update karni ho, aur purane `var` ko avoid karein.',
          keyPoints: [
            '`const` prevents reassignment of the variable binding.',
            '`let` and `const` are block-scoped (`{ ... }`), while `var` is function-scoped.',
            'Objects declared with `const` can still have their properties updated.',
          ],
          example: {
            id: 'vdt-ex-1',
            title: 'Example: const vs let in Practice',
            language: 'javascript',
            code: 'const track = "JavaScript";\nlet completedSections = 3;\ncompletedSections += 1;\nconsole.log(track, completedSections);',
            output: 'JavaScript 4',
            explanation:
              'completedSections uses let so it can increment, while track stays safely fixed with const.',
          },
          completedByDefault: true,
          aiSuggestions: [
            'var vs let vs const',
            'Can const objects mutate?',
            'What is TDZ?',
            'Explain with example',
          ],
        },
        {
          id: 'primitive-data-types',
          order: 2,
          title: 'Primitive Data Types',
          shortDescription:
            'String, Number, Boolean, undefined, null, Symbol, and BigInt.',
          summary:
            'JavaScript has 7 primitive types that are immutable and copied by value: string, number, boolean, undefined, null, symbol, and bigint.',
          hinglishSummary:
            'JavaScript me 7 primitive types hote hain jo immutable hote hain aur value ke through copy hote hain.',
          keyPoints: [
            'Primitives are stored and copied by value.',
            'Use `typeof value` to inspect most primitive types.',
            'Famous quirk: `typeof null` returns `"object"` for historical reasons.',
          ],
          example: {
            id: 'vdt-ex-2',
            title: 'Example: Checking Types with typeof',
            language: 'javascript',
            code: 'console.log(typeof "JS");\nconsole.log(typeof 42);\nconsole.log(typeof true);\nconsole.log(typeof undefined);',
            output: 'string\nnumber\nboolean\nundefined',
            explanation:
              'The typeof operator returns a lowercase string describing the operand type.',
          },
          completedByDefault: true,
          aiSuggestions: [
            'Why is typeof null object?',
            'null vs undefined',
            'Primitive vs Reference',
            'Explain with example',
          ],
        },
        {
          id: 'reference-types',
          order: 3,
          title: 'Reference Types (Objects & Arrays)',
          shortDescription:
            'How objects and arrays are stored and shared by reference.',
          summary:
            'Objects, arrays, and functions are reference types. Assigning an object variable to another copies the reference pointer, not a fresh clone.',
          hinglishSummary:
            'Objects aur arrays reference types hote hain — ek variable ko dusre me assign karne par reference copy hota hai, naya clone nahi banta.',
          keyPoints: [
            'Mutating a shared reference affects every variable pointing to it.',
            'Use spread `{...obj}` or `[...arr]` to create shallow copies.',
            'Use `Array.isArray(val)` to reliably check for arrays.',
          ],
          example: {
            id: 'vdt-ex-3',
            title: 'Example: Shallow Copy with Spread',
            language: 'javascript',
            code: 'const original = { score: 80 };\nconst copy = { ...original, score: 90 };\nconsole.log(original.score, copy.score);',
            output: '80 90',
            explanation:
              'Spreading into a new object prevents mutating original.score.',
          },
          completedByDefault: false,
          aiSuggestions: [
            'Shallow vs Deep copy',
            'Array.isArray vs typeof',
            'Explain with example',
            'Pass by value vs reference',
          ],
        },
        {
          id: 'null-vs-undefined',
          order: 4,
          title: 'null vs undefined',
          shortDescription:
            'Know the exact semantic difference interviewers love to ask.',
          summary:
            '`undefined` means a variable was declared but not assigned a value yet. `null` is an intentional assignment representing an empty or absent value.',
          hinglishSummary:
            '`undefined` ka matlab value abhi assign nahi hui hai, jabki `null` hum khud intentionally empty value dikhane ke liye set karte hain.',
          keyPoints: [
            'Uninitialized variables and missing function parameters default to `undefined`.',
            'Developers explicitly assign `null` to indicate "no value".',
            '`null == undefined` is true, but `null === undefined` is false.',
          ],
          example: {
            id: 'vdt-ex-4',
            title: 'Example: Strict vs Loose Comparison',
            language: 'javascript',
            code: 'let score;\nconst selectedTopic = null;\nconsole.log(score === undefined, selectedTopic === null);',
            output: 'true true',
            explanation:
              'Always use strict equality (===) when checking for null or undefined.',
          },
          completedByDefault: false,
          aiSuggestions: [
            'When to use null?',
            'Nullish coalescing ??',
            'Explain with example',
            '== vs === with null',
          ],
        },
      ],
      extraExamples: [
        {
          id: 'vdt-extra-1',
          title: 'Safe Default Values with Nullish Coalescing (??)',
          language: 'javascript',
          code: 'const savedScore = 0;\nconst displayScore = savedScore ?? 100;\nconsole.log(displayScore);',
          output: '0',
          explanation:
            'Unlike ||, the ?? operator only falls back on null or undefined, preserving valid falsy values like 0.',
        },
      ],
      practiceQuestions: [
        {
          id: 'q-vdt-1',
          question: 'What does `typeof null` return in JavaScript?',
          options: ['"null"', '"undefined"', '"object"', '"boolean"'],
          correctIndex: 2,
          explanation:
            'Due to an early JavaScript implementation quirk preserved for backward compatibility, `typeof null` returns `"object"`.',
        },
        {
          id: 'q-vdt-2',
          question: 'Which declaration is block-scoped and cannot be reassigned?',
          options: ['var', 'let', 'const', 'global'],
          correctIndex: 2,
          explanation:
            '`const` creates a block-scoped binding that cannot be reassigned after initialization.',
        },
      ],
      quickNotes: [
        'Prefer `const` by default, switch to `let` only when reassignment is required.',
        '7 primitives: string, number, boolean, undefined, null, symbol, bigint.',
        'Use `Array.isArray()` instead of `typeof` to check for arrays.',
      ],
      interviewQa: [
        {
          id: 'qa-vdt-1',
          question: 'What is the Temporal Dead Zone (TDZ)?',
          answer:
            'The TDZ is the period between entering a block scope and the actual declaration line of a `let` or `const` variable. Accessing the variable during the TDZ throws a ReferenceError.',
        },
      ],
    },

    'operators-conditions': {
      sectionId: 'operators-conditions',
      topics: [
        {
          id: 'equality-operators',
          order: 1,
          title: 'Loose (==) vs Strict (===) Equality',
          shortDescription:
            'Prevent type coercion bugs with strict equality checks.',
          summary:
            'Strict equality (`===`) checks both value and type without coercion, while loose equality (`==`) converts types implicitly and can cause subtle bugs.',
          hinglishSummary:
            'Strict equality (`===`) value aur data type dono check karta hai, jabki `==` automatic type conversion kar deta hai.',
          keyPoints: [
            'Default to `===` and `!==` in production code.',
            '`"5" == 5` is `true`, but `"5" === 5` is `false`.',
            'Coercion rules in `==` are a common interview trick topic.',
          ],
          example: {
            id: 'oc-ex-1',
            title: 'Example: == vs === Comparison',
            language: 'javascript',
            code: 'console.log("10" == 10);\nconsole.log("10" === 10);',
            output: 'true\nfalse',
            explanation:
              '== coerces the string "10" to number 10, whereas === sees different types and returns false.',
          },
          completedByDefault: true,
          aiSuggestions: [
            'Why avoid ==?',
            'Truthy vs Falsy values',
            'Explain with example',
            'Object.is vs ===',
          ],
        },
        {
          id: 'truthy-falsy',
          order: 2,
          title: 'Truthy & Falsy Values',
          shortDescription:
            'Master the 7 falsy values evaluated inside if-conditions.',
          summary:
            'In boolean contexts, only `false`, `0`, `-0`, `0n`, `""`, `null`, `undefined`, and `NaN` are falsy. Everything else — including `[]` and `{}` — is truthy.',
          hinglishSummary:
            'Sirf false, 0, "", null, undefined aur NaN falsy hote hain. Empty array `[]` aur empty object `{}` bhi truthy hote hain!',
          keyPoints: [
            'Empty arrays `[]` and empty objects `{}` evaluate to `true`.',
            'Check `arr.length > 0` instead of `if (arr)` when checking for items.',
            'Use `Boolean(val)` to inspect truthiness explicitly.',
          ],
          example: {
            id: 'oc-ex-2',
            title: 'Example: Checking Empty Array Safely',
            language: 'javascript',
            code: 'const items = [];\nconsole.log(Boolean(items), items.length > 0);',
            output: 'true false',
            explanation:
              'An empty array is truthy, so check items.length > 0 to verify whether it has elements.',
          },
          completedByDefault: true,
          aiSuggestions: [
            'List all falsy values',
            'Why is [] truthy?',
            'Explain with example',
            'Short-circuiting with &&',
          ],
        },
        {
          id: 'if-else-ternary',
          order: 3,
          title: 'if-else, switch & Ternary Operator',
          shortDescription:
            'Write readable branching logic and concise inline expressions.',
          summary:
            'Use `if-else` for multi-step logic, `switch` for matching multiple discrete cases, and the ternary operator `cond ? a : b` for short conditional values.',
          hinglishSummary:
            'Multi-step logic ke liye `if-else`, discrete values ke liye `switch`, aur short inline values ke liye ternary operator best hai.',
          keyPoints: [
            'Avoid deeply nested ternaries — prefer early returns in functions.',
            'Always include `break` or `return` inside `switch` cases.',
            'Guard clauses keep complex conditions flat and readable.',
          ],
          example: {
            id: 'oc-ex-3',
            title: 'Example: Clean Ternary Expression',
            language: 'javascript',
            code: 'const score = 78;\nconst status = score >= 70 ? "Passed" : "Needs Revision";\nconsole.log(status);',
            output: 'Passed',
            explanation:
              'Since 78 >= 70 is true, the ternary evaluates to "Passed".',
          },
          completedByDefault: false,
          aiSuggestions: [
            'When to use switch?',
            'Avoid nested ternaries',
            'Explain with example',
            'Logical || vs ??',
          ],
        },
      ],
      extraExamples: [
        {
          id: 'oc-extra-1',
          title: 'Logical Short-Circuiting',
          language: 'javascript',
          code: 'const isLoggedIn = true;\nisLoggedIn && console.log("Welcome back!");',
          output: 'Welcome back!',
          explanation:
            'With &&, the right side runs only when the left side evaluates to truthy.',
        },
      ],
      practiceQuestions: [
        {
          id: 'q-oc-1',
          question: 'Which of the following values is TRUTHY in JavaScript?',
          options: ['0', '""', 'null', '[]'],
          correctIndex: 3,
          explanation:
            'All objects (including empty arrays `[]`) are truthy in JavaScript.',
        },
      ],
      quickNotes: [
        'Use `===` and `!==` to avoid implicit type coercion bugs.',
        'Falsy values: `false`, `0`, `-0`, `0n`, `""`, `null`, `undefined`, `NaN`.',
      ],
      interviewQa: [
        {
          id: 'qa-oc-1',
          question: 'What is short-circuit evaluation in `&&` and `||`?',
          answer:
            '`&&` returns the first falsy operand (or the last value if all are truthy), while `||` returns the first truthy operand without evaluating remaining expressions.',
        },
      ],
    },

    'functions-scope': {
      sectionId: 'functions-scope',
      topics: [
        {
          id: 'function-declarations-expressions',
          order: 1,
          title: 'Function Declarations vs Expressions',
          shortDescription:
            'Understand how functions are defined, called, and hoisted.',
          summary:
            'Function declarations are hoisted with their body, so they can be called before they appear. Function expressions and arrow functions are not hoisted the same way.',
          hinglishSummary:
            'Function declarations apni body ke sath hoist hote hain, jabki function expressions aur arrow functions define hone ke baad hi call kiye ja sakte hain.',
          keyPoints: [
            'Function declarations can be invoked before their line of definition.',
            'Function expressions assign a function to a `const` or `let` variable.',
            'Parameters receive arguments; `return` sends a result back to the caller.',
          ],
          example: {
            id: 'fs-ex-1',
            title: 'Example: Function Declaration with Return',
            language: 'javascript',
            code: 'function greetLearner(name) {\n  return `Keep going, ${name}!`;\n}\nconsole.log(greetLearner("Rajendra"));',
            output: 'Keep going, Rajendra!',
            explanation:
              'greetLearner accepts name as a parameter and returns a personalized greeting string.',
          },
          completedByDefault: true,
          aiSuggestions: [
            'What is hoisting?',
            'Declaration vs Expression',
            'Default parameters',
            'Explain with example',
          ],
        },
        {
          id: 'lexical-scope-chain',
          order: 2,
          title: 'Lexical Scope & Scope Chain',
          shortDescription:
            'How JavaScript looks up variables from inner to outer scopes.',
          summary:
            'Lexical scope means variable access is determined by where functions are written in the code. Inner functions can read outer variables, but outer scopes cannot read inner ones.',
          hinglishSummary:
            'Lexical scope ka matlab inner function apne outer function ke variables access kar sakta hai, lekin outer scope inner variables nahi dekh sakta.',
          keyPoints: [
            'Global, Function, and Block scope form the scope chain.',
            'Lookup starts in the current scope and walks outward until found.',
            'Shadowing occurs when an inner variable shares an outer variable name.',
          ],
          example: {
            id: 'fs-ex-2',
            title: 'Example: Accessing Outer Scope Variable',
            language: 'javascript',
            code: 'const subject = "JavaScript";\nfunction printTrack() {\n  const level = "Beginner";\n  console.log(`${subject} - ${level}`);\n}\nprintTrack();',
            output: 'JavaScript - Beginner',
            explanation:
              'printTrack finds level locally and resolves subject from its outer scope.',
          },
          completedByDefault: false,
          aiSuggestions: [
            'Block vs Function scope',
            'What is variable shadowing?',
            'Explain with example',
            'How closures relate to scope',
          ],
        },
        {
          id: 'hoisting-basics',
          order: 3,
          title: 'Hoisting in JavaScript',
          shortDescription:
            'What happens during the creation phase before code executes.',
          summary:
            'During the creation phase, JavaScript allocates memory for declarations. Function declarations are initialized completely, `var` is initialized to `undefined`, and `let`/`const` stay in the TDZ.',
          hinglishSummary:
            'Execution se pehle creation phase me declarations memory me register hote hain. Function declarations ready hote hain, `var` undefined hota hai, aur `let`/`const` TDZ me rehte hain.',
          keyPoints: [
            'Calling a function declaration above its definition works cleanly.',
            'Accessing `var` early logs `undefined` instead of throwing.',
            'Accessing `let` or `const` early throws a `ReferenceError`.',
          ],
          example: {
            id: 'fs-ex-3',
            title: 'Example: Function Hoisting',
            language: 'javascript',
            code: 'console.log(double(6));\nfunction double(num) {\n  return num * 2;\n}',
            output: '12',
            explanation:
              'Because double is a function declaration, its definition is hoisted to the top of its scope.',
          },
          completedByDefault: false,
          aiSuggestions: [
            'Why does let throw ReferenceError?',
            'Are arrow functions hoisted?',
            'Explain with example',
            'Execution context creation phase',
          ],
        },
        {
          id: 'closures-intro',
          order: 4,
          title: 'Introduction to Closures',
          shortDescription:
            'Functions that remember variables from their outer lexical environment.',
          summary:
            'A closure is created when an inner function remembers and accesses variables from its enclosing function even after the outer function has finished running.',
          hinglishSummary:
            'Closure tab banta hai jab ek inner function apne outer function ke variables ko yaad rakhta hai, bhale hi outer function execute ho chuka ho.',
          keyPoints: [
            'Closures power private counters, memoization, and event handlers.',
            'Each call to the outer factory creates a separate private state.',
            'One of the top 3 most-asked JavaScript interview topics.',
          ],
          example: {
            id: 'fs-ex-4',
            title: 'Example: Private Counter with Closure',
            language: 'javascript',
            code: 'function createCounter() {\n  let count = 0;\n  return () => ++count;\n}\nconst next = createCounter();\nconsole.log(next(), next());',
            output: '1 2',
            explanation:
              'The returned arrow function retains access to count across calls while keeping count private.',
          },
          completedByDefault: false,
          aiSuggestions: [
            'Real-world closure uses',
            'Closure memory pitfalls',
            'Explain with example',
            'Closure inside for loop',
          ],
        },
      ],
      extraExamples: [
        {
          id: 'fs-extra-1',
          title: 'Default Function Parameters',
          language: 'javascript',
          code: 'function greet(user = "Learner") {\n  return `Hello, ${user}!`;\n}\nconsole.log(greet(), "|", greet("Ananya"));',
          output: 'Hello, Learner! | Hello, Ananya!',
          explanation:
            'Default parameters apply whenever an argument is omitted or explicitly undefined.',
        },
      ],
      practiceQuestions: [
        {
          id: 'q-fs-1',
          question: 'What happens if you access a `let` variable before its declaration line?',
          options: [
            'It returns undefined',
            'It returns null',
            'It throws a ReferenceError (TDZ)',
            'It automatically initializes to 0',
          ],
          correctIndex: 2,
          explanation:
            'let and const bindings remain in the Temporal Dead Zone until initialized, throwing a ReferenceError if read early.',
        },
        {
          id: 'q-fs-2',
          question: 'What is a closure in JavaScript?',
          options: [
            'A loop that stops early',
            'A function bundled with references to its lexical environment',
            'A way to delete variables',
            'A syntax error inside brackets',
          ],
          correctIndex: 1,
          explanation:
            'A closure gives an inner function continued access to its outer function scope even after the outer function returns.',
        },
      ],
      quickNotes: [
        'Function declarations are hoisted; function expressions are not.',
        'Lexical scope depends on where code is written, not where it is called.',
        'Closures enable encapsulation and stateful utility functions.',
      ],
      interviewQa: [
        {
          id: 'qa-fs-1',
          question: 'How would you explain a closure in one sentence during an interview?',
          answer:
            'A closure is a function that retains access to variables from its outer lexical scope even after the outer function has returned.',
        },
      ],
    },

    'arrays-objects': {
      sectionId: 'arrays-objects',
      topics: [
        {
          id: 'array-map-filter-reduce',
          order: 1,
          title: 'map, filter & reduce Essentials',
          shortDescription:
            'Transform, select, and aggregate arrays cleanly without mutation.',
          summary:
            '`map` transforms each element into a new array of equal length, `filter` keeps elements matching a predicate, and `reduce` combines all elements into a single value.',
          hinglishSummary:
            '`map` har item ko transform karta hai, `filter` condition match karne wale items rakhta hai, aur `reduce` poori array ko single result me combine karta hai.',
          keyPoints: [
            'All three return new values without mutating the original array.',
            '`map` always returns an array of the same length.',
            'Always pass an initial accumulator value to `reduce`.',
          ],
          example: {
            id: 'ao-ex-1',
            title: 'Example: Chaining filter & map',
            language: 'javascript',
            code: 'const scores = [45, 72, 88, 55];\nconst passed = scores.filter((s) => s >= 70).map((s) => `${s}%`);\nconsole.log(passed);',
            output: '["72%", "88%"]',
            explanation:
              'filter selects scores >= 70 first, then map formats each passing score as a percentage string.',
          },
          completedByDefault: true,
          aiSuggestions: [
            'map vs forEach',
            'How reduce works step by step',
            'Explain with example',
            'Does filter mutate array?',
          ],
        },
        {
          id: 'objects-keys-values',
          order: 2,
          title: 'Working with Objects',
          shortDescription:
            'Access properties, iterate entries, and update objects immutably.',
          summary:
            'Objects store structured key-value pairs. Use dot notation for fixed keys, bracket notation for dynamic keys, and `Object.keys / values / entries` to iterate.',
          hinglishSummary:
            'Objects key-value pairs store karte hain. Fixed keys ke liye dot notation aur dynamic keys ke liye bracket notation use hota hai.',
          keyPoints: [
            'Use `Object.entries(obj)` to loop through `[key, value]` pairs.',
            'Optional chaining `user?.profile?.role` prevents runtime TypeErrors.',
            'Spread `{ ...user, role: "Dev" }` creates an updated copy safely.',
          ],
          example: {
            id: 'ao-ex-2',
            title: 'Example: Object.entries & Destructuring',
            language: 'javascript',
            code: 'const stats = { topics: 10, completed: 8 };\nconst { topics, completed } = stats;\nconsole.log(`${completed}/${topics} done`);',
            output: '8/10 done',
            explanation:
              'Object destructuring extracts matching property names directly into concise constants.',
          },
          completedByDefault: false,
          aiSuggestions: [
            'Dot vs Bracket notation',
            'Object.freeze vs const',
            'Explain with example',
            'Optional chaining ?.',
          ],
        },
        {
          id: 'array-mutation-vs-immutable',
          order: 3,
          title: 'Mutating vs Non-Mutating Methods',
          shortDescription:
            'Avoid accidental state bugs by knowing which methods mutate.',
          summary:
            'Methods like `push`, `splice`, and `sort` modify the original array in place, whereas `slice`, `concat`, `map`, and `filter` return a new array.',
          hinglishSummary:
            '`push`, `splice`, aur `sort` original array ko change kar dete hain, jabki `slice`, `map`, aur `filter` naya array return karte hain.',
          keyPoints: [
            'In React and modern JS, prefer non-mutating updates (`[...arr, item]`).',
            'Remember: `slice` does not mutate, `splice` mutates!',
            'Clone before sorting: `[...nums].sort((a, b) => a - b)`.',
          ],
          example: {
            id: 'ao-ex-3',
            title: 'Example: Numeric Sort Without Mutation',
            language: 'javascript',
            code: 'const nums = [10, 2, 30];\nconst sorted = [...nums].sort((a, b) => a - b);\nconsole.log(nums, sorted);',
            output: '[10, 2, 30] [2, 10, 30]',
            explanation:
              'Passing a compare function (a - b) sorts numbers properly, and spreading leaves nums unchanged.',
          },
          completedByDefault: false,
          aiSuggestions: [
            'slice vs splice',
            'Why does sort() fail on numbers?',
            'Explain with example',
            'Immutable array updates',
          ],
        },
      ],
      extraExamples: [
        {
          id: 'ao-extra-1',
          title: 'Summing Scores with reduce()',
          language: 'javascript',
          code: 'const scores = [70, 80, 90];\nconst total = scores.reduce((sum, n) => sum + n, 0);\nconsole.log("Average:", total / scores.length);',
          output: 'Average: 80',
          explanation:
            'reduce accumulates each score starting from 0, returning 240 which divides cleanly by 3.',
        },
      ],
      practiceQuestions: [
        {
          id: 'q-ao-1',
          question: 'Which array method returns a NEW array without mutating the original?',
          options: ['splice()', 'push()', 'map()', 'reverse()'],
          correctIndex: 2,
          explanation:
            'map() returns a fresh transformed array and leaves the source array unchanged.',
        },
      ],
      quickNotes: [
        'Use `map` for 1-to-1 transforms, `filter` to keep subsets, and `reduce` to aggregate.',
        '`slice` copies non-destructively; `splice` edits the array in place.',
      ],
      interviewQa: [
        {
          id: 'qa-ao-1',
          question: 'What is the difference between `map()` and `forEach()`?',
          answer:
            '`map()` returns a new array containing the transformed results and can be chained, whereas `forEach()` executes side effects and always returns `undefined`.',
        },
      ],
    },

    'async-javascript': {
      sectionId: 'async-javascript',
      topics: [
        {
          id: 'callbacks-event-loop',
          order: 1,
          title: 'Callbacks & The Event Loop',
          shortDescription:
            'How single-threaded JavaScript handles timers and async work.',
          summary:
            'JavaScript runs on a single call stack, delegating async tasks like timers and network calls to Web APIs. The event loop moves completed microtasks and macrotasks back onto the stack.',
          hinglishSummary:
            'JavaScript single-threaded hai. Async kaam Web APIs handle karte hain aur event loop complete callbacks ko call stack par wapas laata hai.',
          keyPoints: [
            'Synchronous code always finishes on the Call Stack first.',
            'Promise callbacks (microtasks) run before `setTimeout` callbacks (macrotasks).',
            'Understanding execution order is a classic interview question.',
          ],
          example: {
            id: 'async-ex-1',
            title: 'Example: Microtask vs Macrotask Order',
            language: 'javascript',
            code: 'console.log("1: Sync");\nsetTimeout(() => console.log("3: Timer"), 0);\nPromise.resolve().then(() => console.log("2: Promise"));',
            output: '1: Sync\n2: Promise\n3: Timer',
            explanation:
              'Promise microtasks drain immediately after synchronous code, ahead of setTimeout macrotasks.',
          },
          completedByDefault: false,
          aiSuggestions: [
            'Microtask vs Macrotask queue',
            'What is callback hell?',
            'Explain with example',
            'Is JS multi-threaded?',
          ],
        },
        {
          id: 'promises-basics',
          order: 2,
          title: 'Promises (Pending, Fulfilled, Rejected)',
          shortDescription:
            'Represent future async values cleanly with .then() and .catch().',
          summary:
            'A Promise represents an asynchronous operation that will settle as either fulfilled (resolved) or rejected. Chaining `.then()` avoids deeply nested callbacks.',
          hinglishSummary:
            'Promise ek future value ko represent karta hai jo ya to resolve hoti hai ya reject. `.then()` aur `.catch()` se async flow clean rehta hai.',
          keyPoints: [
            'Every Promise starts `pending` and settles once to `fulfilled` or `rejected`.',
            'Always attach `.catch()` or `try/catch` to handle rejections.',
            'Use `Promise.all()` to run independent async tasks in parallel.',
          ],
          example: {
            id: 'async-ex-2',
            title: 'Example: Creating & Consuming a Promise',
            language: 'javascript',
            code: 'const fetchScore = Promise.resolve(88);\nfetchScore.then((score) => console.log("Loaded score:", score));',
            output: 'Loaded score: 88',
            explanation:
              'Promise.resolve creates an already-fulfilled Promise whose value is passed to .then().',
          },
          completedByDefault: false,
          aiSuggestions: [
            'Promise.all vs Promise.allSettled',
            'Promise states explained',
            'Explain with example',
            'Chaining promises',
          ],
        },
        {
          id: 'async-await',
          order: 3,
          title: 'async / await Syntax',
          shortDescription:
            'Write clean, readable asynchronous code with try/catch error handling.',
          summary:
            '`async` functions always return a Promise, and `await` pauses inside that function until a Promise settles — letting you write async code that reads top-to-bottom.',
          hinglishSummary:
            '`async` function hamesha Promise return karta hai aur `await` Promise settle hone tak wait karta hai, jisse code synchronous jaisa readable ban jata hai.',
          keyPoints: [
            'Wrap `await` calls in `try { ... } catch (err) { ... }` blocks.',
            'Await independent requests in parallel using `await Promise.all([...])`.',
            '`async/await` is clean syntactic sugar built directly on Promises.',
          ],
          example: {
            id: 'async-ex-3',
            title: 'Example: async/await with try/catch',
            language: 'javascript',
            code: 'async function loadLesson() {\n  try {\n    const title = await Promise.resolve("Async JavaScript");\n    console.log("Ready:", title);\n  } catch (err) {\n    console.error(err);\n  }\n}\nloadLesson();',
            output: 'Ready: Async JavaScript',
            explanation:
              'await unwraps the resolved Promise value cleanly inside the try block.',
          },
          completedByDefault: false,
          aiSuggestions: [
            'async/await vs .then()',
            'Handling errors in async/await',
            'Explain with example',
            'Parallel awaits with Promise.all',
          ],
        },
      ],
      extraExamples: [
        {
          id: 'async-extra-1',
          title: 'Running Two Requests in Parallel',
          language: 'javascript',
          code: 'async function loadDashboard() {\n  const [topics, score] = await Promise.all([\n    Promise.resolve(10),\n    Promise.resolve("75%"),\n  ]);\n  console.log(topics, score);\n}\nloadDashboard();',
          output: '10 75%',
          explanation:
            'Promise.all executes independent promises concurrently and returns their results in order.',
        },
      ],
      practiceQuestions: [
        {
          id: 'q-async-1',
          question: 'Which callback runs first after synchronous code completes?',
          options: [
            'setTimeout(fn, 0)',
            'Promise.resolve().then(fn)',
            'setInterval(fn, 0)',
            'They run in random order',
          ],
          correctIndex: 1,
          explanation:
            'Promise callbacks enter the microtask queue, which always drains before timer macrotasks.',
        },
      ],
      quickNotes: [
        'Event loop order: Call Stack → Microtask Queue (Promises) → Macrotask Queue (Timers).',
        'Prefer `async/await` with `try/catch` for readable async flows.',
      ],
      interviewQa: [
        {
          id: 'qa-async-1',
          question: 'What is the difference between `Promise.all` and `Promise.allSettled`?',
          answer:
            '`Promise.all` fails fast as soon as any single promise rejects, whereas `Promise.allSettled` waits for all promises to finish and reports each status (`fulfilled` or `rejected`).',
        },
      ],
    },

    'dom-events': {
      sectionId: 'dom-events',
      topics: [
        {
          id: 'selecting-dom-elements',
          order: 1,
          title: 'Selecting & Updating DOM Elements',
          shortDescription:
            'Use querySelector and textContent to update page UI safely.',
          summary:
            'The DOM represents an HTML page as a tree of nodes. Use `document.querySelector()` to find elements and `textContent` to update text without XSS risks.',
          hinglishSummary:
            'DOM HTML page ka tree structure hai. `querySelector()` se element select karein aur safe text updates ke liye `textContent` use karein.',
          keyPoints: [
            '`querySelector` accepts any CSS selector and returns the first match.',
            'Prefer `textContent` over `innerHTML` for user-supplied text.',
            'Toggle visual states cleanly using `element.classList.toggle(...)`.',
          ],
          example: {
            id: 'dom-ex-1',
            title: 'Example: Updating Text Safely',
            language: 'javascript',
            code: 'const heading = { textContent: "Welcome" };\nheading.textContent = "DOM Mastered!";\nconsole.log(heading.textContent);',
            output: 'DOM Mastered!',
            explanation:
              'Setting textContent replaces plain text directly without parsing arbitrary HTML.',
          },
          completedByDefault: false,
          aiSuggestions: [
            'textContent vs innerHTML',
            'querySelector vs getElementById',
            'Explain with example',
            'classList methods',
          ],
        },
        {
          id: 'event-bubbling-delegation',
          order: 2,
          title: 'Event Bubbling & Delegation',
          shortDescription:
            'Handle clicks efficiently on parent containers using bubbling.',
          summary:
            'Events bubble upward from the target element to ancestors. Event delegation attaches one listener on a parent instead of dozens of listeners on child buttons.',
          hinglishSummary:
            'Events child se parent tak bubble hote hain. Event delegation me hum har child ke bajaye sirf parent par ek listener lagate hain.',
          keyPoints: [
            '`event.target` is the clicked element; `event.currentTarget` is the listener owner.',
            'Event delegation reduces memory overhead and works for dynamically added items.',
            'Use `event.preventDefault()` to stop default form submit or link behavior.',
          ],
          example: {
            id: 'dom-ex-2',
            title: 'Example: Event Delegation Pattern',
            language: 'javascript',
            code: 'function handleListClick(targetTag, label) {\n  if (targetTag === "BUTTON") {\n    console.log("Clicked:", label);\n  }\n}\nhandleListClick("BUTTON", "Section 7");',
            output: 'Clicked: Section 7',
            explanation:
              'A single parent handler inspects the clicked target and responds only when a button was pressed.',
          },
          completedByDefault: false,
          aiSuggestions: [
            'Bubbling vs Capturing',
            'target vs currentTarget',
            'Explain with example',
            'stopPropagation vs preventDefault',
          ],
        },
      ],
      extraExamples: [
        {
          id: 'dom-extra-1',
          title: 'Preventing Default Form Reload',
          language: 'javascript',
          code: 'function onSubmit(event) {\n  event.preventDefault();\n  console.log("Handled in JS without reload");\n}\nonSubmit({ preventDefault: () => {} });',
          output: 'Handled in JS without reload',
          explanation:
            'Calling event.preventDefault() stops the browser from performing a full page refresh.',
        },
      ],
      practiceQuestions: [
        {
          id: 'q-dom-1',
          question: 'Why is `textContent` safer than `innerHTML` for displaying user input?',
          options: [
            'textContent is slower',
            'textContent treats input as plain text and avoids HTML/script injection',
            'innerHTML does not work in Chrome',
            'textContent automatically styles text',
          ],
          correctIndex: 1,
          explanation:
            'textContent never parses HTML tags, preventing Cross-Site Scripting (XSS) vulnerabilities.',
        },
      ],
      quickNotes: [
        'Use `event.preventDefault()` to cancel default browser actions.',
        'Event delegation leverages bubbling to handle many child elements with one listener.',
      ],
      interviewQa: [
        {
          id: 'qa-dom-1',
          question: 'What is event delegation and why is it useful?',
          answer:
            'Event delegation attaches a single event listener to a common parent element and inspects `event.target`, improving performance and supporting dynamically inserted children.',
        },
      ],
    },

    'es6-features': {
      sectionId: 'es6-features',
      topics: [
        {
          id: 'arrow-functions',
          order: 1,
          title: 'Arrow Functions & Lexical `this`',
          shortDescription:
            'Concise function syntax and how arrow functions inherit `this`.',
          summary:
            'Arrow functions offer shorter syntax with implicit returns and do not bind their own `this` — they inherit `this` from the enclosing lexical scope.',
          hinglishSummary:
            'Arrow functions short syntax dete hain aur apna alag `this` create nahi karte — ye apne outer scope ka `this` inherit karte hain.',
          keyPoints: [
            'Single-expression arrows return implicitly: `const add = (a, b) => a + b`.',
            'Great for callbacks (`map`, `filter`, `setTimeout`).',
            'Avoid using arrow functions as object methods that rely on dynamic `this`.',
          ],
          example: {
            id: 'es6-ex-1',
            title: 'Example: Implicit Return Arrow Function',
            language: 'javascript',
            code: 'const square = (n) => n * n;\nconsole.log(square(7));',
            output: '49',
            explanation:
              'Without curly braces, an arrow function automatically returns the evaluated expression.',
          },
          completedByDefault: false,
          aiSuggestions: [
            'Arrow vs Regular function',
            'Returning an object from arrow fn',
            'Explain with example',
            'How lexical this works',
          ],
        },
        {
          id: 'destructuring-spread-rest',
          order: 2,
          title: 'Destructuring, Spread & Rest',
          shortDescription:
            'Unpack values and merge arrays or objects cleanly.',
          summary:
            'Destructuring extracts values concisely, spread (`...`) expands items into new arrays/objects, and rest (`...args`) collects remaining parameters into an array.',
          hinglishSummary:
            'Destructuring values extract karta hai, spread (`...`) expand/merge karta hai, aur rest (`...args`) bache hue items ko array me collect karta hai.',
          keyPoints: [
            'Use spread to merge objects without mutating originals.',
            'Rest parameters must always be the last parameter in a function.',
            'Provide fallback defaults directly inside destructuring.',
          ],
          example: {
            id: 'es6-ex-2',
            title: 'Example: Rest Parameter Sum',
            language: 'javascript',
            code: 'const sumAll = (...nums) => nums.reduce((a, b) => a + b, 0);\nconsole.log(sumAll(10, 20, 30));',
            output: '60',
            explanation:
              'The rest operator gathers 10, 20, and 30 into the nums array.',
          },
          completedByDefault: false,
          aiSuggestions: [
            'Spread vs Rest difference',
            'Nested destructuring',
            'Explain with example',
            'Renaming destructured keys',
          ],
        },
      ],
      extraExamples: [
        {
          id: 'es6-extra-1',
          title: 'Destructuring with Default Values',
          language: 'javascript',
          code: 'const { language = "English" } = {};\nconsole.log(language);',
          output: 'English',
          explanation:
            'When a key is missing or undefined, destructuring falls back to the specified default.',
        },
      ],
      practiceQuestions: [
        {
          id: 'q-es6-1',
          question: 'How does `this` behave inside an arrow function?',
          options: [
            'It always points to window',
            'It inherits `this` lexically from its surrounding scope',
            'It creates a brand new `this` on every call',
            'Arrow functions cannot use `this` at all',
          ],
          correctIndex: 1,
          explanation:
            'Arrow functions do not have their own `this` binding; they capture `this` from the enclosing lexical scope.',
        },
      ],
      quickNotes: [
        'Wrap returned object literals in parentheses: `() => ({ ok: true })`.',
        'Spread expands values; Rest collects remaining values.',
      ],
      interviewQa: [
        {
          id: 'qa-es6-1',
          question: 'Can you use `new` with an arrow function?',
          answer:
            'No. Arrow functions do not have a `[[Construct]]` method or `prototype` property, so calling them with `new` throws a TypeError.',
        },
      ],
    },

    'error-handling': {
      sectionId: 'error-handling',
      topics: [
        {
          id: 'try-catch-finally',
          order: 1,
          title: 'try, catch & finally Blocks',
          shortDescription:
            'Handle runtime failures gracefully without crashing your app.',
          summary:
            'Wrap risky operations like JSON parsing in `try`, handle errors cleanly in `catch`, and place cleanup code inside `finally` which always executes.',
          hinglishSummary:
            'Risky code ko `try` me rakhein, error ko `catch` me gracefully handle karein, aur cleanup logic `finally` me likhein jo hamesha chalta hai.',
          keyPoints: [
            '`catch (error)` receives an Error object with `name` and `message`.',
            '`finally` runs whether `try` succeeded or threw an error.',
            'Never leave `catch` blocks silently empty without logging or handling.',
          ],
          example: {
            id: 'eh-ex-1',
            title: 'Example: Safe JSON Parsing',
            language: 'javascript',
            code: 'try {\n  JSON.parse("{ invalid json }");\n} catch (error) {\n  console.log("Handled:", error.name);\n} finally {\n  console.log("Cleanup done");\n}',
            output: 'Handled: SyntaxError\nCleanup done',
            explanation:
              'Invalid JSON triggers a SyntaxError caught cleanly, and finally always runs afterward.',
          },
          completedByDefault: false,
          aiSuggestions: [
            'When does finally run?',
            'Error object properties',
            'Explain with example',
            'Throwing custom errors',
          ],
        },
        {
          id: 'throwing-custom-errors',
          order: 2,
          title: 'Throwing Custom Errors',
          shortDescription:
            'Validate inputs early with clear, descriptive Error instances.',
          summary:
            'Use `throw new Error("message")` to fail fast with actionable diagnostics whenever inputs violate expected preconditions.',
          hinglishSummary:
            'Invalid inputs milne par `throw new Error("...")` se clear message ke sath fail fast karein.',
          keyPoints: [
            'Always throw `Error` instances (not raw strings) so stack traces are preserved.',
            'Use specific error messages to make debugging effortless.',
            'Pair validation throws with friendly UI error states.',
          ],
          example: {
            id: 'eh-ex-2',
            title: 'Example: Validating Score Range',
            language: 'javascript',
            code: 'function validateScore(score) {\n  if (score < 0 || score > 100) {\n    throw new Error("Score must be between 0 and 100");\n  }\n  return score;\n}\nconsole.log(validateScore(85));',
            output: '85',
            explanation:
              'Valid scores pass straight through; out-of-range scores raise a descriptive Error.',
          },
          completedByDefault: false,
          aiSuggestions: [
            'Why throw new Error instead of string?',
            'Custom Error subclasses',
            'Explain with example',
            'Try/catch with async/await',
          ],
        },
      ],
      extraExamples: [
        {
          id: 'eh-extra-1',
          title: 'Fallback Helper Using try/catch',
          language: 'javascript',
          code: 'function safeParse(raw, fallback) {\n  try {\n    return JSON.parse(raw);\n  } catch {\n    return fallback;\n  }\n}\nconsole.log(safeParse("bad", { theme: "light" }));',
          output: '{ theme: "light" }',
          explanation:
            'Returning a safe default keeps UI rendering smoothly even if stored data is corrupted.',
        },
      ],
      practiceQuestions: [
        {
          id: 'q-eh-1',
          question: 'When does the `finally` block execute?',
          options: [
            'Only when an error occurs',
            'Only when no error occurs',
            'Always, regardless of whether an error was thrown',
            'Only inside async functions',
          ],
          correctIndex: 2,
          explanation:
            'finally executes after try and catch finish, whether or not an exception happened.',
        },
      ],
      quickNotes: [
        'Always throw `new Error(...)` instead of strings to preserve stack traces.',
        'Use `finally` for cleanup tasks such as clearing loading states.',
      ],
      interviewQa: [
        {
          id: 'qa-eh-1',
          question: 'Does `try/catch` catch errors thrown inside `setTimeout`?',
          answer:
            'No, synchronous `try/catch` only catches errors within the same call stack turn. For timers, place `try/catch` inside the callback itself; for Promises, use `async/await` with `try/catch` or `.catch()`.',
        },
      ],
    },

    'revision-practice': {
      sectionId: 'revision-practice',
      topics: [
        {
          id: 'core-concepts-recap',
          order: 1,
          title: 'JavaScript Beginner Master Recap',
          shortDescription:
            'Connect scope, closures, arrays, and async fundamentals together.',
          summary:
            'Strong interview performance comes from connecting the fundamentals: clean `const`/`let` scoping, strict equality, immutable array helpers, closures, and reliable `async/await` error handling.',
          hinglishSummary:
            'Interview crack karne ke liye basics ka strong connection zaroori hai — clean scoping, strict equality, immutable array methods, closures aur async/await.',
          keyPoints: [
            'Explain *why* you choose `const`, `===`, and non-mutating array helpers.',
            'Trace Event Loop output step-by-step: Sync → Microtasks → Macrotasks.',
            'Practice speaking your approach aloud while writing small clean examples.',
          ],
          example: {
            id: 'rp-ex-1',
            title: 'Example: Putting Concepts Together',
            language: 'javascript',
            code: 'const sections = [\n  { title: "Basics", done: true },\n  { title: "Closures", done: true },\n  { title: "Async", done: false },\n];\nconst completed = sections.filter((s) => s.done).map((s) => s.title);\nconsole.log("Ready:", completed.join(", "));',
            output: 'Ready: Basics, Closures',
            explanation:
              'Combines const, objects, filter, map, and join into a crisp, readable pipeline.',
          },
          completedByDefault: false,
          aiSuggestions: [
            'Top JS beginner interview questions',
            'Quick recap of scope & closures',
            'Common JS pitfalls',
            'Explain with example',
          ],
        },
        {
          id: 'interview-readiness-checklist',
          order: 2,
          title: 'Pre-Interview Checklist',
          shortDescription:
            'Verify the key topics before taking your full Beginner Practice Test.',
          summary:
            'Before stepping into a mock test or interview, double-check edge cases around hoisting, `this` in arrow functions, shallow vs deep copy, and Promise error handling.',
          hinglishSummary:
            'Full practice test ya interview se pehle hoisting, arrow functions ka `this`, shallow copy, aur Promise error handling ke edge cases ek baar zaroor revise karein.',
          keyPoints: [
            'Can explain `var` / `let` / `const` and TDZ clearly in 30 seconds.',
            'Can trace a closure counter and a Promise vs `setTimeout` snippet.',
            'Comfortable writing `map`, `filter`, `reduce` from memory.',
          ],
          example: {
            id: 'rp-ex-2',
            title: 'Example: Quick Readiness Score Helper',
            language: 'javascript',
            code: 'const readiness = (completed, total) => `${Math.round((completed / total) * 100)}%`;\nconsole.log("Track Readiness:", readiness(8, 10));',
            output: 'Track Readiness: 80%',
            explanation:
              'A clean one-line helper combining arrow functions, Math.round, and template literals.',
          },
          completedByDefault: false,
          aiSuggestions: [
            'How to practice coding aloud?',
            'Most tricky JS output questions',
            'Next steps after Beginner',
            'Explain with example',
          ],
        },
      ],
      extraExamples: [
        {
          id: 'rp-extra-1',
          title: 'Combined Async + Array Summary',
          language: 'javascript',
          code: 'async function summarize() {\n  const scores = await Promise.resolve([72, 80, 88]);\n  const avg = scores.reduce((a, b) => a + b, 0) / scores.length;\n  console.log("Avg Score:", avg);\n}\nsummarize();',
          output: 'Avg Score: 80',
          explanation:
            'Demonstrates async/await paired seamlessly with reduce.',
        },
      ],
      practiceQuestions: [
        {
          id: 'q-rp-1',
          question:
            'Which combination best avoids accidental state mutation in JavaScript?',
          options: [
            'var + splice() + ==',
            'const + map()/filter() + spread syntax',
            'var + push() + innerHTML',
            'let + reverse() + ==',
          ],
          correctIndex: 1,
          explanation:
            'Using const bindings with non-mutating methods and spread syntax keeps data flow predictable.',
        },
      ],
      quickNotes: [
        'Trace outputs aloud step-by-step during technical interviews.',
        'Revisit Weak Areas inside Quick Revision after each practice test.',
      ],
      interviewQa: [
        {
          id: 'qa-rp-1',
          question: 'How should I structure an answer to a JavaScript concept question?',
          answer:
            'Give a 1-sentence plain definition, share a short real-world example, and mention one edge case or best practice.',
        },
      ],
    },
  };
