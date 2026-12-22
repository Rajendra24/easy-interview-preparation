"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ADMIN_LESSON_EDIT_QUICK_NOTES = exports.ADMIN_LESSON_CONTENT_TYPE_LABELS = exports.ADMIN_LESSON_CONTENT_TYPE_EXAMPLES = exports.ADMIN_LESSON_KEY_GUIDELINES = exports.ADMIN_LESSON_FORM_CATEGORY_OPTIONS = exports.LESSON_SLUG_REGEX = exports.LESSON_DURATION_MAX = exports.LESSON_DURATION_MIN = exports.LESSON_DESCRIPTION_MAX_LENGTH = exports.LESSON_TITLE_MAX_LENGTH = exports.LESSON_TITLE_MIN_LENGTH = exports.ADMIN_LESSON_PAGE_SIZE_OPTIONS = exports.ADMIN_LESSON_STATUS_FILTER_OPTIONS = exports.ADMIN_LESSON_CATEGORY_FILTER_OPTIONS = exports.ADMIN_LESSONS_MOCK_DATA = exports.ADMIN_LESSON_TOPICS_MOCK_DATA = exports.ADMIN_LESSON_SECTIONS_MOCK_DATA = void 0;
exports.slugifyLessonTitle = slugifyLessonTitle;
exports.resolveLessonItems = resolveLessonItems;
exports.getLessonHierarchyFilterOptions = getLessonHierarchyFilterOptions;
exports.isValidHttpUrl = isValidHttpUrl;
exports.getAddLessonFormHierarchyOptions = getAddLessonFormHierarchyOptions;
exports.isValidLessonHierarchyCombination = isValidLessonHierarchyCombination;
exports.resolveLessonHierarchyPreview = resolveLessonHierarchyPreview;
exports.getResolvedLessonById = getResolvedLessonById;
exports.getLessonMockStats = getLessonMockStats;
const adminCategories_1 = require("@/data/adminCategories");
const adminLearningPaths_1 = require("@/data/adminLearningPaths");
const adminSubjects_1 = require("@/data/adminSubjects");
const RESOLVED_LEARNING_PATHS = (0, adminLearningPaths_1.resolveLearningPaths)(adminLearningPaths_1.ADMIN_LEARNING_PATHS_MOCK_DATA);
const LEARNING_PATH_BY_ID = new Map(RESOLVED_LEARNING_PATHS.map((path) => [path.id, path]));
const SUBJECT_BY_ID = new Map(adminSubjects_1.ADMIN_SUBJECTS_MOCK_DATA.map((subject) => [subject.id, subject]));
const CATEGORY_BY_ID = new Map(adminCategories_1.ADMIN_CATEGORIES_MOCK_DATA.map((category) => [category.id, category]));
const SUBJECT_CURRICULUM_TEMPLATES = {
    'subject-001': {
        tone: 'secondary',
        sections: [
            {
                name: 'Algebra',
                topics: [
                    {
                        name: 'Linear Equations',
                        lessonTitle: 'Mathematics Algebra – Linear Equations',
                        description: 'Solve single and two-variable linear equations with step-by-step algebraic techniques.',
                        duration: 14,
                    },
                    {
                        name: 'Quadratic Expressions',
                        lessonTitle: 'Quadratic Equations and Roots',
                        description: 'Factorization, discriminant analysis, and roots of quadratic equations.',
                        duration: 16,
                    },
                ],
            },
            {
                name: 'Geometry & Trigonometry',
                topics: [
                    {
                        name: 'Trigonometric Ratios',
                        lessonTitle: 'Trigonometric Identities Made Simple',
                        description: 'Understand sine, cosine, tangent identities and exam problem patterns.',
                        duration: 15,
                    },
                ],
            },
        ],
    },
    'subject-002': {
        tone: 'success',
        sections: [
            {
                name: 'Core Fundamentals',
                topics: [
                    {
                        name: 'Variables & Scope',
                        lessonTitle: 'JavaScript Variables and Lexical Scope',
                        description: 'Master var, let, const, temporal dead zone, and block scoping rules.',
                        duration: 12,
                    },
                    {
                        name: 'Functions & Closures',
                        lessonTitle: 'JavaScript Functions and Closures Deep Dive',
                        description: 'Explore higher-order functions, lexical environments, and closure use cases.',
                        duration: 18,
                    },
                ],
            },
            {
                name: 'Asynchronous JavaScript',
                topics: [
                    {
                        name: 'Promises & Async/Await',
                        lessonTitle: 'Promises and Async/Await Patterns',
                        description: 'Handle asynchronous flows, error propagation, and microtask queues cleanly.',
                        duration: 20,
                    },
                ],
            },
        ],
    },
    'subject-003': {
        tone: 'secondary',
        sections: [
            {
                name: 'Arrays',
                topics: [
                    {
                        name: 'Introduction',
                        lessonTitle: 'Data Structures Arrays – Memory & Indexing',
                        description: 'Contiguous memory layout, random access complexity, and traversal patterns.',
                        duration: 12,
                    },
                    {
                        name: 'Two Pointers',
                        lessonTitle: 'Array Two-Pointer Interview Patterns',
                        description: 'Solve subarray and sorted pair problems in linear time using two pointers.',
                        duration: 16,
                    },
                ],
            },
            {
                name: 'Linked Lists',
                topics: [
                    {
                        name: 'Singly Linked Lists',
                        lessonTitle: 'Linked Lists Traversal and Reversal',
                        description: 'Pointer manipulation, node insertion, deletion, and in-place reversal.',
                        duration: 17,
                    },
                ],
            },
        ],
    },
    'subject-004': {
        tone: 'brand',
        sections: [
            {
                name: 'Modern Web UI',
                topics: [
                    {
                        name: 'Responsive Design',
                        lessonTitle: 'Responsive Layout Architecture for Web Apps',
                        description: 'Build mobile-first interfaces using fluid grids, breakpoints, and containers.',
                        duration: 15,
                    },
                    {
                        name: 'Web Performance',
                        lessonTitle: 'Core Web Vitals and Rendering Pipeline',
                        description: 'Optimize LCP, CLS, and script execution in modern browser rendering engines.',
                        duration: 18,
                    },
                ],
            },
        ],
    },
    'subject-005': {
        tone: 'error',
        sections: [
            {
                name: 'Logical Reasoning',
                topics: [
                    {
                        name: 'Basics',
                        lessonTitle: 'Logical Reasoning Foundations and Patterns',
                        description: 'Build analytical thinking for series, analogies, and deduction questions.',
                        duration: 14,
                    },
                    {
                        name: 'Syllogisms & Coding',
                        lessonTitle: 'Syllogisms and Coding-Decoding Shortcuts',
                        description: 'Solve Venn diagram syllogisms and letter-shift puzzles accurately under time pressure.',
                        duration: 16,
                    },
                ],
            },
        ],
    },
    'subject-006': {
        tone: 'brand',
        sections: [
            {
                name: 'Basics',
                topics: [
                    {
                        name: 'Introduction',
                        lessonTitle: 'Semantic HTML5 Document Structure',
                        description: 'Use landmarks, headings, and semantic elements for clean markup.',
                        duration: 10,
                    },
                    {
                        name: 'Forms & Accessibility',
                        lessonTitle: 'Accessible HTML Forms and ARIA Labels',
                        description: 'Build keyboard-friendly forms with proper labels, constraints, and validation.',
                        duration: 13,
                    },
                ],
            },
        ],
    },
    'subject-007': {
        tone: 'brand',
        sections: [
            {
                name: 'Layout Systems',
                topics: [
                    {
                        name: 'Flexbox & Grid',
                        lessonTitle: 'CSS Flexbox and Grid Layout Mastery',
                        description: 'Design complex responsive layouts with Flexbox alignment and CSS Grid tracks.',
                        duration: 15,
                    },
                    {
                        name: 'Design Tokens',
                        lessonTitle: 'CSS Custom Properties and Theme Systems',
                        description: 'Structure scalable light and dark themes using semantic CSS variables.',
                        duration: 14,
                    },
                ],
            },
        ],
    },
    'subject-008': {
        tone: 'brand',
        sections: [
            {
                name: 'Type System',
                topics: [
                    {
                        name: 'Interfaces & Types',
                        lessonTitle: 'TypeScript Interfaces and Type Aliases',
                        description: 'Model domain entities cleanly with strict interfaces, unions, and narrowing.',
                        duration: 15,
                    },
                    {
                        name: 'Generics',
                        lessonTitle: 'TypeScript Generics and Utility Types',
                        description: 'Write reusable, type-safe components and API helpers using generics.',
                        duration: 19,
                    },
                ],
            },
        ],
    },
    'subject-009': {
        tone: 'success',
        sections: [
            {
                name: 'Hooks',
                topics: [
                    {
                        name: 'Basics',
                        lessonTitle: 'React Components and Hooks Fundamentals',
                        description: 'Manage component state and side effects cleanly with useState and useEffect.',
                        duration: 18,
                    },
                    {
                        name: 'State Management',
                        lessonTitle: 'React State Management and Context Patterns',
                        description: 'Structure shared state, memoization, and derived values in scalable apps.',
                        duration: 21,
                    },
                ],
            },
        ],
    },
    'subject-010': {
        tone: 'secondary',
        sections: [
            {
                name: 'Components & RxJS',
                topics: [
                    {
                        name: 'Standalone Components',
                        lessonTitle: 'Angular Components and Dependency Injection',
                        description: 'Build modular Angular views with standalone components and injectable services.',
                        duration: 17,
                    },
                    {
                        name: 'Observables',
                        lessonTitle: 'RxJS Streams and Reactive Forms in Angular',
                        description: 'Combine operators and reactive form controls for responsive Angular apps.',
                        duration: 19,
                    },
                ],
            },
        ],
    },
    'subject-011': {
        tone: 'success',
        sections: [
            {
                name: 'Runtime & APIs',
                topics: [
                    {
                        name: 'Event Loop',
                        lessonTitle: 'Node.js Basics and the Event Loop',
                        description: 'Understand non-blocking I/O, libuv phases, and asynchronous server execution.',
                        duration: 16,
                    },
                    {
                        name: 'REST Services',
                        lessonTitle: 'Building Express Middleware and REST APIs',
                        description: 'Design modular controllers, request validation, and centralized error handling.',
                        duration: 20,
                    },
                ],
            },
        ],
    },
    'subject-012': {
        tone: 'brand',
        sections: [
            {
                name: 'Querying & Joins',
                topics: [
                    {
                        name: 'Joins',
                        lessonTitle: 'SQL Joins – Inner, Left, and Self Joins',
                        description: 'Combine normalized tables efficiently and avoid duplicate row pitfalls.',
                        duration: 14,
                    },
                    {
                        name: 'Window Functions',
                        lessonTitle: 'SQL Aggregations and Window Functions',
                        description: 'Compute running totals, rankings, and partitioned metrics for analytics interviews.',
                        duration: 18,
                    },
                ],
            },
        ],
    },
    'subject-013': {
        tone: 'success',
        sections: [
            {
                name: 'Document Modeling',
                topics: [
                    {
                        name: 'Aggregation Pipeline',
                        lessonTitle: 'MongoDB Aggregation Pipelines Explained',
                        description: 'Transform and group document collections with $match, $group, and $lookup.',
                        duration: 17,
                    },
                    {
                        name: 'Indexing',
                        lessonTitle: 'MongoDB Schema Design and Compound Indexes',
                        description: 'Balance embedding vs referencing and optimize query plans with indexes.',
                        duration: 15,
                    },
                ],
            },
        ],
    },
    'subject-014': {
        tone: 'warning',
        sections: [
            {
                name: 'Introduction',
                topics: [
                    {
                        name: 'DBMS Basics',
                        lessonTitle: 'Relational Data Model and Keys in DBMS',
                        description: 'Primary keys, foreign keys, integrity constraints, and schema architecture.',
                        duration: 15,
                    },
                    {
                        name: 'Normalization',
                        lessonTitle: 'DBMS Normalization from 1NF to BCNF',
                        description: 'Eliminate update anomalies using functional dependencies and normal forms.',
                        duration: 18,
                    },
                ],
            },
        ],
    },
    'subject-015': {
        tone: 'secondary',
        sections: [
            {
                name: 'Processes & Scheduling',
                topics: [
                    {
                        name: 'Process States',
                        lessonTitle: 'Operating System Processes and Threads',
                        description: 'Compare process control blocks, context switching, and multithreading models.',
                        duration: 16,
                    },
                    {
                        name: 'Deadlocks',
                        lessonTitle: 'CPU Scheduling and Deadlock Prevention',
                        description: 'Analyze Round Robin, SJF scheduling, and Banker algorithm deadlock safety.',
                        duration: 19,
                    },
                ],
            },
        ],
    },
    'subject-016': {
        tone: 'brand',
        sections: [
            {
                name: 'Networking Fundamentals',
                topics: [
                    {
                        name: 'OSI & TCP/IP',
                        lessonTitle: 'Computer Networks Basics – OSI and TCP/IP',
                        description: 'Trace packet encapsulation across transport, network, and application layers.',
                        duration: 15,
                    },
                    {
                        name: 'HTTP & DNS',
                        lessonTitle: 'DNS Resolution, TLS Handshake, and HTTP/2',
                        description: 'Walk through what happens when you type a URL into the browser.',
                        duration: 17,
                    },
                ],
            },
        ],
    },
    'subject-017': {
        tone: 'secondary',
        sections: [
            {
                name: 'Core OOP Pillars',
                topics: [
                    {
                        name: 'Polymorphism',
                        lessonTitle: 'Encapsulation, Inheritance, and Polymorphism',
                        description: 'Apply object-oriented abstractions cleanly in interview coding rounds.',
                        duration: 14,
                    },
                    {
                        name: 'SOLID Principles',
                        lessonTitle: 'SOLID Object-Oriented Design Principles',
                        description: 'Design maintainable class hierarchies with single responsibility and inversion.',
                        duration: 18,
                    },
                ],
            },
        ],
    },
    'subject-018': {
        tone: 'info',
        sections: [
            {
                name: 'Python Essentials',
                topics: [
                    {
                        name: 'Data Structures',
                        lessonTitle: 'Python Lists, Dictionaries, and Comprehensions',
                        description: 'Write concise, idiomatic Python using built-in collections and generators.',
                        duration: 13,
                    },
                    {
                        name: 'Data Workflows',
                        lessonTitle: 'Python Scripting and File Data Processing',
                        description: 'Parse structured CSV/JSON datasets and automate analytical transformations.',
                        duration: 16,
                    },
                ],
            },
        ],
    },
    'subject-019': {
        tone: 'warning',
        sections: [
            {
                name: 'Core Java & JVM',
                topics: [
                    {
                        name: 'Collections',
                        lessonTitle: 'Java Collections Framework and HashMap Internals',
                        description: 'Understand hashing, bucket collisions, ArrayList resizing, and comparators.',
                        duration: 18,
                    },
                    {
                        name: 'Concurrency',
                        lessonTitle: 'Java Multithreading and Synchronization',
                        description: 'Manage threads, executors, volatile visibility, and lock contention safely.',
                        duration: 20,
                    },
                ],
            },
        ],
    },
    'subject-020': {
        tone: 'brand',
        sections: [
            {
                name: 'Sorting & Searching',
                topics: [
                    {
                        name: 'Sorting',
                        lessonTitle: 'Sorting Algorithms – Merge Sort and Quick Sort',
                        description: 'Compare divide-and-conquer time complexity, stability, and partition logic.',
                        duration: 17,
                    },
                    {
                        name: 'Dynamic Programming',
                        lessonTitle: 'Dynamic Programming Memoization vs Tabulation',
                        description: 'Identify overlapping subproblems and state transitions in DP problems.',
                        duration: 22,
                    },
                ],
            },
        ],
    },
    'subject-021': {
        tone: 'warning',
        sections: [
            {
                name: 'Arithmetic Aptitude',
                topics: [
                    {
                        name: 'Percentages & Ratios',
                        lessonTitle: 'Quantitative Aptitude – Percentages and Ratios',
                        description: 'Fast fraction-to-percentage conversions and ratio shortcuts for competitive exams.',
                        duration: 13,
                    },
                    {
                        name: 'Time & Work',
                        lessonTitle: 'Time, Speed, Distance, and Work Problems',
                        description: 'Apply LCM efficiency methods to solve multi-worker exam problems quickly.',
                        duration: 15,
                    },
                ],
            },
        ],
    },
    'subject-022': {
        tone: 'brand',
        sections: [
            {
                name: 'Grammar & Comprehension',
                topics: [
                    {
                        name: 'Grammar Rules',
                        lessonTitle: 'English Grammar – Tenses and Subject-Verb Agreement',
                        description: 'Master high-frequency error spotting rules for school and competitive exams.',
                        duration: 12,
                    },
                    {
                        name: 'Reading Skills',
                        lessonTitle: 'Reading Comprehension Inference Techniques',
                        description: 'Identify main ideas, tone, and logical inferences across unseen passages.',
                        duration: 14,
                    },
                ],
            },
        ],
    },
    'subject-023': {
        tone: 'info',
        sections: [
            {
                name: 'Static Awareness',
                topics: [
                    {
                        name: 'Indian Polity',
                        lessonTitle: 'General Knowledge – Constitution and Polity Basics',
                        description: 'Key constitutional articles, fundamental rights, and parliamentary structure.',
                        duration: 14,
                    },
                    {
                        name: 'Geography & Economy',
                        lessonTitle: 'Economic Indicators and Geography Highlights',
                        description: 'Review essential fiscal terms, river systems, and national institutions.',
                        duration: 13,
                    },
                ],
            },
        ],
    },
    'subject-024': {
        tone: 'success',
        sections: [
            {
                name: 'Everyday Science',
                topics: [
                    {
                        name: 'Scientific Principles',
                        lessonTitle: 'General Science – Motion, Energy, and Matter',
                        description: 'Connect everyday physical and chemical phenomena to exam-ready concepts.',
                        duration: 12,
                    },
                ],
            },
        ],
    },
    'subject-025': {
        tone: 'brand',
        sections: [
            {
                name: 'Mechanics & Electricity',
                topics: [
                    {
                        name: 'Laws of Motion',
                        lessonTitle: 'Newtonian Mechanics and Free-Body Diagrams',
                        description: 'Resolve forces, friction, and acceleration equations with worked numericals.',
                        duration: 16,
                    },
                    {
                        name: 'Current Electricity',
                        lessonTitle: 'Ohm Law, Circuits, and Kirchhoff Rules',
                        description: 'Analyze series-parallel resistor networks and electrical power calculations.',
                        duration: 15,
                    },
                ],
            },
        ],
    },
    'subject-026': {
        tone: 'secondary',
        sections: [
            {
                name: 'Chemical Reactions',
                topics: [
                    {
                        name: 'Stoichiometry',
                        lessonTitle: 'Balancing Equations and Mole Concept',
                        description: 'Calculate molar masses, limiting reagents, and balanced chemical yields.',
                        duration: 14,
                    },
                ],
            },
        ],
    },
    'subject-027': {
        tone: 'success',
        sections: [
            {
                name: 'Life Processes',
                topics: [
                    {
                        name: 'Cell Biology',
                        lessonTitle: 'Cell Structure, Organelles, and Mitosis',
                        description: 'Understand eukaryotic cell organelles and stages of cellular division.',
                        duration: 13,
                    },
                ],
            },
        ],
    },
    'subject-028': {
        tone: 'warning',
        sections: [
            {
                name: 'Modern History',
                topics: [
                    {
                        name: 'Key Timelines',
                        lessonTitle: 'Modern History Chronology and Major Movements',
                        description: 'Structured revision of landmark events, treaties, and constitutional milestones.',
                        duration: 15,
                    },
                ],
            },
        ],
    },
};
const GENERATED_DATES = [
    'Jan 15, 2025, 05:45 PM',
    'Jan 15, 2025, 03:20 PM',
    'Jan 14, 2025, 04:15 PM',
    'Jan 14, 2025, 11:30 AM',
    'Jan 13, 2025, 06:05 PM',
    'Jan 13, 2025, 01:40 PM',
    'Jan 12, 2025, 04:50 PM',
    'Jan 11, 2025, 10:25 AM',
    'Jan 10, 2025, 03:15 PM',
    'Jan 09, 2025, 02:00 PM',
    'Jan 08, 2025, 05:30 PM',
    'Jan 07, 2025, 11:05 AM',
];
function slugifyLessonTitle(value) {
    return value
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9\s-]/g, '')
        .replace(/\s+/g, '-')
        .replace(/-+/g, '-')
        .replace(/^-|-$/g, '');
}
/**
 * Deterministically builds:
 * - Valid Section records scoped to real (learningPathId, subjectId) mappings
 * - Valid Topic records scoped to those Sections
 * - Exactly 248 Lesson records:
 *     180 Published + 24 In Review + 32 Draft + 12 Archived = 248 Total Lessons
 *   leading with the 5 representative Primary Lessons from Section 10.
 */
function buildMockLessonsDataset() {
    const sections = [];
    const topics = [];
    const sectionKeyToId = new Map();
    const topicKeyToId = new Map();
    let sectionSeq = 1;
    let topicSeq = 1;
    function ensureSection(learningPathId, subjectId, name) {
        const key = `${learningPathId}::${subjectId}::${name.toLowerCase()}`;
        const existing = sectionKeyToId.get(key);
        if (existing)
            return existing;
        const id = `sec-${String(sectionSeq++).padStart(3, '0')}`;
        sectionKeyToId.set(key, id);
        sections.push({ id, learningPathId, subjectId, name });
        return id;
    }
    function ensureTopic(sectionId, name) {
        const key = `${sectionId}::${name.toLowerCase()}`;
        const existing = topicKeyToId.get(key);
        if (existing)
            return existing;
        const id = `topic-${String(topicSeq++).padStart(3, '0')}`;
        topicKeyToId.set(key, id);
        topics.push({ id, sectionId, name });
        return id;
    }
    // 1. Create the 5 primary lessons anchored to verified (learningPathId, subjectId) mappings
    const primaryLessons = [
        {
            id: 'lesson-001',
            title: 'Introduction to Arrays',
            slug: 'arrays-introduction',
            description: 'Learn how contiguous array memory works, time complexities, and core array operations for B.Tech CSE.',
            learningPathId: 'path-002',
            subjectId: 'subject-003',
            sectionId: ensureSection('path-002', 'subject-003', 'Arrays'),
            topicId: ensureTopic(ensureSection('path-002', 'subject-003', 'Arrays'), 'Introduction'),
            durationMinutes: 12,
            contentType: 'video',
            videoUrl: 'https://www.youtube.com/watch?v=eip-arrays-intro',
            notes: 'In this lesson we will cover:\n- What are Arrays?\n- How to create and use arrays in programming.\n- Common array operations and time complexity examples.',
            status: 'published',
            tone: 'secondary',
            createdAt: 'Jan 08, 2025, 11:20 AM',
            updatedAt: 'Jan 16, 2025, 04:20 PM',
        },
        {
            id: 'lesson-002',
            title: 'React Hooks Explained',
            slug: 'react-hooks-explained',
            description: 'Understand useState, useEffect, custom hooks, and rules of hooks with real-world React examples.',
            learningPathId: 'path-005',
            subjectId: 'subject-009',
            sectionId: ensureSection('path-005', 'subject-009', 'Hooks'),
            topicId: ensureTopic(ensureSection('path-005', 'subject-009', 'Hooks'), 'Basics'),
            durationMinutes: 18,
            contentType: 'video',
            videoUrl: 'https://www.youtube.com/watch?v=eip-react-hooks',
            notes: 'Key React Hooks covered:\n- State updates and batching with `useState`\n- Managing side effects and cleanup in `useEffect`\n- Extracting reusable logic into custom hooks',
            status: 'published',
            tone: 'success',
            createdAt: 'Jan 11, 2025, 10:00 AM',
            updatedAt: 'Jan 15, 2025, 11:10 AM',
        },
        {
            id: 'lesson-003',
            title: 'DBMS Introduction',
            slug: 'dbms-introduction',
            description: 'Introduction to Database Management Systems, relational schemas, ACID properties, and data independence.',
            learningPathId: 'path-002',
            subjectId: 'subject-014',
            sectionId: ensureSection('path-002', 'subject-014', 'Introduction'),
            topicId: ensureTopic(ensureSection('path-002', 'subject-014', 'Introduction'), 'DBMS Basics'),
            durationMinutes: 15,
            contentType: 'article',
            articleContent: '## What is a DBMS?\nA Database Management System (DBMS) provides structured storage, querying, and transactional integrity for application data.\n\n### Core Advantages\n- Reduces data redundancy and inconsistency\n- Enforces ACID transaction guarantees\n- Supports concurrent multi-user access safely',
            status: 'in_review',
            tone: 'warning',
            createdAt: 'Jan 11, 2025, 02:15 PM',
            updatedAt: 'Jan 14, 2025, 06:30 PM',
        },
        {
            id: 'lesson-004',
            title: 'HTML Basics',
            slug: 'html-basics',
            description: 'Semantic HTML5 tags, page layout landmarks, forms, and accessible markup foundations.',
            learningPathId: 'path-003',
            subjectId: 'subject-006',
            sectionId: ensureSection('path-003', 'subject-006', 'Basics'),
            topicId: ensureTopic(ensureSection('path-003', 'subject-006', 'Basics'), 'Introduction'),
            durationMinutes: 10,
            contentType: 'pdf',
            pdfUrl: 'https://docs.easyinterviewprep.example/slides/html5-basics.pdf',
            notes: 'Slide deck summary:\n- Document skeleton and metadata tags\n- Landmark elements (`header`, `main`, `nav`, `footer`)\n- Accessible form inputs and labels',
            status: 'draft',
            tone: 'brand',
            createdAt: 'Jan 09, 2025, 04:00 PM',
            updatedAt: 'Jan 12, 2025, 02:15 PM',
        },
        {
            id: 'lesson-005',
            title: 'Logical Reasoning – Basics',
            slug: 'logical-reasoning-basics',
            description: 'Core analytical and logical reasoning principles tailored for SSC CGL and competitive exams.',
            learningPathId: 'path-004',
            subjectId: 'subject-005',
            sectionId: ensureSection('path-004', 'subject-005', 'Logical Reasoning'),
            topicId: ensureTopic(ensureSection('path-004', 'subject-005', 'Logical Reasoning'), 'Basics'),
            durationMinutes: 14,
            contentType: 'external_link',
            externalUrl: 'https://reference.easyinterviewprep.example/ssc-cgl/logical-reasoning-guide',
            notes: 'Recommended study checklist:\n- Review number and alphabet series rules\n- Practice timed analogy and classification drills',
            status: 'published',
            tone: 'error',
            createdAt: 'Jan 08, 2025, 11:20 AM',
            updatedAt: 'Jan 12, 2025, 09:40 AM',
        },
    ];
    const candidateSlots = [];
    for (const mapping of adminSubjects_1.ADMIN_LEARNING_PATH_SUBJECTS_MOCK_DATA) {
        const resolvedPath = LEARNING_PATH_BY_ID.get(mapping.learningPathId);
        const subject = SUBJECT_BY_ID.get(mapping.subjectId);
        if (!resolvedPath || !subject)
            continue;
        const template = SUBJECT_CURRICULUM_TEMPLATES[mapping.subjectId];
        if (!template)
            continue;
        for (const secTemplate of template.sections) {
            const sectionId = ensureSection(mapping.learningPathId, mapping.subjectId, secTemplate.name);
            for (const topicTemplate of secTemplate.topics) {
                const topicId = ensureTopic(sectionId, topicTemplate.name);
                // Avoid duplicating exact (learningPathId, subjectId, sectionId, topicId) of primary 5 lessons
                const isPrimarySlot = primaryLessons.some((pl) => pl.learningPathId === mapping.learningPathId &&
                    pl.subjectId === mapping.subjectId &&
                    pl.sectionId === sectionId &&
                    pl.topicId === topicId);
                if (isPrimarySlot)
                    continue;
                candidateSlots.push({
                    learningPathId: mapping.learningPathId,
                    subjectId: mapping.subjectId,
                    sectionId,
                    topicId,
                    title: topicTemplate.lessonTitle,
                    description: topicTemplate.description,
                    durationMinutes: topicTemplate.duration,
                    tone: template.tone,
                });
            }
        }
    }
    // Remaining status quotas so totals equal exactly:
    // Published: 180 (3 primary + 177 generated)
    // In Review: 24  (1 primary + 23 generated)
    // Draft:     32  (1 primary + 31 generated)
    // Archived:  12  (0 primary + 12 generated)
    // Total:     248
    const remainingStatuses = [
        ...Array(177).fill('published'),
        ...Array(23).fill('in_review'),
        ...Array(31).fill('draft'),
        ...Array(12).fill('archived'),
    ];
    // Deterministic spread so statuses are realistically interleaved across pages
    const totalGenerated = remainingStatuses.length; // 243
    const statusPool = [];
    const counts = {
        published: 177,
        in_review: 23,
        draft: 31,
        archived: 12,
    };
    for (let i = 0; i < totalGenerated; i++) {
        let pick = 'published';
        if (i % 19 === 6 && counts.archived > 0) {
            pick = 'archived';
        }
        else if (i % 10 === 3 && counts.in_review > 0) {
            pick = 'in_review';
        }
        else if (i % 7 === 2 && counts.draft > 0) {
            pick = 'draft';
        }
        else if (counts.published > 0) {
            pick = 'published';
        }
        else if (counts.draft > 0) {
            pick = 'draft';
        }
        else if (counts.in_review > 0) {
            pick = 'in_review';
        }
        else {
            pick = 'archived';
        }
        counts[pick] -= 1;
        statusPool.push(pick);
    }
    const usedSlugs = new Set(primaryLessons.map((l) => l.slug));
    const generatedLessons = [];
    const partLabels = ['', ' – Practice Walkthrough', ' – Interview Scenarios'];
    for (let i = 0; i < totalGenerated; i++) {
        const slot = candidateSlots[i % candidateSlots.length];
        const cycle = Math.floor(i / candidateSlots.length);
        const resolvedPath = LEARNING_PATH_BY_ID.get(slot.learningPathId);
        const suffix = partLabels[cycle] ?? ` – Part ${cycle + 1}`;
        const fullTitle = cycle === 0
            ? `${slot.title} (${resolvedPath?.name ?? 'Core'})`
            : `${slot.title}${suffix}`;
        const baseSlug = slugifyLessonTitle(`${slot.title}-${resolvedPath?.slug ?? slot.learningPathId}${cycle > 0 ? `-part-${cycle + 1}` : ''}`);
        let slug = baseSlug;
        let dup = 2;
        while (usedSlugs.has(slug)) {
            slug = `${baseSlug}-${dup++}`;
        }
        usedSlugs.add(slug);
        const seqNum = i + 6; // lesson-006 .. lesson-248
        generatedLessons.push({
            id: `lesson-${String(seqNum).padStart(3, '0')}`,
            title: fullTitle,
            slug,
            description: slot.description,
            learningPathId: slot.learningPathId,
            subjectId: slot.subjectId,
            sectionId: slot.sectionId,
            topicId: slot.topicId,
            durationMinutes: slot.durationMinutes + (cycle * 2),
            status: statusPool[i],
            tone: slot.tone,
            createdAt: 'Jan 05, 2025, 10:00 AM',
            updatedAt: GENERATED_DATES[i % GENERATED_DATES.length],
        });
    }
    return {
        sections,
        topics,
        lessons: [...primaryLessons, ...generatedLessons],
    };
}
const DATASET = buildMockLessonsDataset();
exports.ADMIN_LESSON_SECTIONS_MOCK_DATA = DATASET.sections;
exports.ADMIN_LESSON_TOPICS_MOCK_DATA = DATASET.topics;
exports.ADMIN_LESSONS_MOCK_DATA = DATASET.lessons;
const SECTION_BY_ID = new Map(exports.ADMIN_LESSON_SECTIONS_MOCK_DATA.map((section) => [section.id, section]));
const TOPIC_BY_ID = new Map(exports.ADMIN_LESSON_TOPICS_MOCK_DATA.map((topic) => [topic.id, topic]));
/**
 * Derives ResolvedLesson view models with Category, Subcategory, Learning Path,
 * Subject, Section, and Topic resolved strictly via stable IDs.
 */
function resolveLessonItems(lessons) {
    return lessons.map((lesson) => {
        const learningPath = LEARNING_PATH_BY_ID.get(lesson.learningPathId);
        const subject = SUBJECT_BY_ID.get(lesson.subjectId);
        const section = SECTION_BY_ID.get(lesson.sectionId);
        const topic = TOPIC_BY_ID.get(lesson.topicId);
        return {
            ...lesson,
            categoryId: learningPath?.categoryId ?? '',
            categoryName: learningPath?.categoryName ?? 'Unknown Category',
            categoryIcon: learningPath?.categoryIcon ?? 'school',
            categoryTone: learningPath?.categoryTone ?? 'brand',
            subcategoryId: learningPath?.subcategoryId ?? '',
            subcategoryName: learningPath?.subcategoryName ?? 'Unknown Subcategory',
            learningPathName: learningPath?.name ?? 'Unknown Learning Path',
            learningPathIcon: learningPath?.icon ?? 'layers',
            learningPathTone: learningPath?.categoryTone ?? 'brand',
            subjectName: subject?.name ?? 'Unknown Subject',
            subjectIcon: subject?.icon ?? 'layers',
            subjectTone: subject?.tone ?? 'brand',
            sectionName: section?.name ?? 'General',
            topicName: topic?.name ?? 'Overview',
        };
    });
}
exports.ADMIN_LESSON_CATEGORY_FILTER_OPTIONS = [
    { value: 'all', label: 'All Categories' },
    ...adminCategories_1.ADMIN_CATEGORIES_MOCK_DATA.map((category) => ({
        value: category.id,
        label: category.name,
    })),
];
exports.ADMIN_LESSON_STATUS_FILTER_OPTIONS = [
    { value: 'all', label: 'All Status' },
    { value: 'published', label: 'Published' },
    { value: 'in_review', label: 'In Review' },
    { value: 'draft', label: 'Draft' },
    { value: 'archived', label: 'Archived' },
];
exports.ADMIN_LESSON_PAGE_SIZE_OPTIONS = [
    { value: '5', label: '5' },
    { value: '10', label: '10' },
    { value: '20', label: '20' },
];
/**
 * Cascading Hierarchy Filter Options:
 * Category -> Subcategory -> Learning Path -> Subject (via learning_path_subjects) -> Section -> Topic
 */
function getLessonHierarchyFilterOptions(filters) {
    // 1. Subcategories scoped by Category
    const eligibleSubcategories = filters.categoryId === 'all'
        ? adminLearningPaths_1.ADMIN_LEARNING_PATH_SUBCATEGORIES
        : adminLearningPaths_1.ADMIN_LEARNING_PATH_SUBCATEGORIES.filter((sub) => sub.categoryId === filters.categoryId);
    const subNameCounts = new Map();
    for (const sub of eligibleSubcategories) {
        const key = sub.name.trim().toLowerCase();
        subNameCounts.set(key, (subNameCounts.get(key) ?? 0) + 1);
    }
    const subcategoryOptions = [
        { value: 'all', label: 'All Subcategories' },
        ...eligibleSubcategories.map((sub) => {
            const hasDup = (subNameCounts.get(sub.name.trim().toLowerCase()) ?? 0) > 1;
            const parentName = CATEGORY_BY_ID.get(sub.categoryId)?.name;
            return {
                value: sub.id,
                label: hasDup && parentName ? `${sub.name} (${parentName})` : sub.name,
            };
        }),
    ];
    // 2. Learning Paths scoped by Category + Subcategory
    const eligibleLearningPaths = RESOLVED_LEARNING_PATHS.filter((path) => {
        if (filters.categoryId !== 'all' && path.categoryId !== filters.categoryId) {
            return false;
        }
        if (filters.subcategoryId !== 'all' &&
            path.subcategoryId !== filters.subcategoryId) {
            return false;
        }
        return true;
    });
    const learningPathOptions = [
        { value: 'all', label: 'All Learning Paths' },
        ...eligibleLearningPaths.map((path) => ({
            value: path.id,
            label: path.name,
        })),
    ];
    // 3. Subjects derived from real learning_path_subjects mappings within eligible Learning Paths
    const scopedPathIds = new Set(filters.learningPathId !== 'all'
        ? [filters.learningPathId]
        : eligibleLearningPaths.map((path) => path.id));
    const mappedSubjectIds = new Set();
    for (const mapping of adminSubjects_1.ADMIN_LEARNING_PATH_SUBJECTS_MOCK_DATA) {
        if (scopedPathIds.has(mapping.learningPathId)) {
            mappedSubjectIds.add(mapping.subjectId);
        }
    }
    const eligibleSubjects = adminSubjects_1.ADMIN_SUBJECTS_MOCK_DATA.filter((subject) => mappedSubjectIds.has(subject.id));
    const subjectOptions = [
        { value: 'all', label: 'All Subjects' },
        ...eligibleSubjects.map((subject) => ({
            value: subject.id,
            label: subject.name,
        })),
    ];
    // 4. Sections scoped by eligible Learning Paths + selected Subject
    const eligibleSections = exports.ADMIN_LESSON_SECTIONS_MOCK_DATA.filter((section) => {
        if (!scopedPathIds.has(section.learningPathId))
            return false;
        if (filters.subjectId !== 'all' && section.subjectId !== filters.subjectId) {
            return false;
        }
        return true;
    });
    const secNameCounts = new Map();
    for (const sec of eligibleSections) {
        const key = sec.name.trim().toLowerCase();
        secNameCounts.set(key, (secNameCounts.get(key) ?? 0) + 1);
    }
    const sectionOptions = [
        { value: 'all', label: 'All Sections' },
        ...eligibleSections.map((sec) => {
            const hasDup = (secNameCounts.get(sec.name.trim().toLowerCase()) ?? 0) > 1;
            if (!hasDup)
                return { value: sec.id, label: sec.name };
            const subjName = SUBJECT_BY_ID.get(sec.subjectId)?.name ?? '';
            const pathName = LEARNING_PATH_BY_ID.get(sec.learningPathId)?.name ?? '';
            const context = filters.subjectId !== 'all'
                ? pathName
                : filters.learningPathId !== 'all'
                    ? subjName
                    : `${subjName} · ${pathName}`;
            return {
                value: sec.id,
                label: context ? `${sec.name} (${context})` : sec.name,
            };
        }),
    ];
    // 5. Topics scoped by selected Section (or eligible Sections if Section === 'all')
    const scopedSectionIds = new Set(filters.sectionId !== 'all'
        ? [filters.sectionId]
        : eligibleSections.map((sec) => sec.id));
    const eligibleTopics = exports.ADMIN_LESSON_TOPICS_MOCK_DATA.filter((topic) => scopedSectionIds.has(topic.sectionId));
    const topicNameCounts = new Map();
    for (const topic of eligibleTopics) {
        const key = topic.name.trim().toLowerCase();
        topicNameCounts.set(key, (topicNameCounts.get(key) ?? 0) + 1);
    }
    const topicOptions = [
        { value: 'all', label: 'All Topics' },
        ...eligibleTopics.map((topic) => {
            const hasDup = (topicNameCounts.get(topic.name.trim().toLowerCase()) ?? 0) > 1;
            if (!hasDup)
                return { value: topic.id, label: topic.name };
            const sec = SECTION_BY_ID.get(topic.sectionId);
            const subjName = sec ? SUBJECT_BY_ID.get(sec.subjectId)?.name : '';
            const pathName = sec ? LEARNING_PATH_BY_ID.get(sec.learningPathId)?.name : '';
            const context = [sec?.name, subjName, pathName].filter(Boolean).join(' · ');
            return {
                value: topic.id,
                label: context ? `${topic.name} (${context})` : topic.name,
            };
        }),
    ];
    return {
        subcategoryOptions,
        learningPathOptions,
        subjectOptions,
        sectionOptions,
        topicOptions,
    };
}
exports.LESSON_TITLE_MIN_LENGTH = 3;
exports.LESSON_TITLE_MAX_LENGTH = 150;
exports.LESSON_DESCRIPTION_MAX_LENGTH = 200;
exports.LESSON_DURATION_MIN = 1;
exports.LESSON_DURATION_MAX = 600;
exports.LESSON_SLUG_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
function isValidHttpUrl(value) {
    const trimmed = value.trim();
    if (!trimmed)
        return false;
    try {
        const parsed = new URL(trimmed);
        return ((parsed.protocol === 'http:' || parsed.protocol === 'https:') &&
            Boolean(parsed.hostname));
    }
    catch {
        return false;
    }
}
exports.ADMIN_LESSON_FORM_CATEGORY_OPTIONS = adminCategories_1.ADMIN_CATEGORIES_MOCK_DATA.map((category) => ({
    value: category.id,
    label: category.name,
}));
/**
 * Strict parent-gated dropdown options for Add Lesson:
 * Each dependent level stays empty until its immediate parent is selected.
 */
function getAddLessonFormHierarchyOptions(selection) {
    const subcategories = selection.categoryId
        ? adminLearningPaths_1.ADMIN_LEARNING_PATH_SUBCATEGORIES.filter((sub) => sub.categoryId === selection.categoryId).map((sub) => ({ value: sub.id, label: sub.name }))
        : [];
    const learningPaths = selection.subcategoryId
        ? RESOLVED_LEARNING_PATHS.filter((path) => path.categoryId === selection.categoryId &&
            path.subcategoryId === selection.subcategoryId).map((path) => ({ value: path.id, label: path.name }))
        : [];
    const mappedSubjectIds = selection.learningPathId
        ? new Set(adminSubjects_1.ADMIN_LEARNING_PATH_SUBJECTS_MOCK_DATA.filter((mapping) => mapping.learningPathId === selection.learningPathId).map((mapping) => mapping.subjectId))
        : new Set();
    const subjects = selection.learningPathId
        ? adminSubjects_1.ADMIN_SUBJECTS_MOCK_DATA.filter((subject) => mappedSubjectIds.has(subject.id)).map((subject) => ({ value: subject.id, label: subject.name }))
        : [];
    const sections = selection.learningPathId && selection.subjectId
        ? exports.ADMIN_LESSON_SECTIONS_MOCK_DATA.filter((section) => section.learningPathId === selection.learningPathId &&
            section.subjectId === selection.subjectId).map((section) => ({ value: section.id, label: section.name }))
        : [];
    const topics = selection.sectionId
        ? exports.ADMIN_LESSON_TOPICS_MOCK_DATA.filter((topic) => topic.sectionId === selection.sectionId).map((topic) => ({ value: topic.id, label: topic.name }))
        : [];
    return {
        subcategories,
        learningPaths,
        subjects,
        sections,
        topics,
    };
}
function isValidLessonHierarchyCombination(selection) {
    const category = CATEGORY_BY_ID.get(selection.categoryId);
    if (!category)
        return false;
    const subcategory = adminLearningPaths_1.ADMIN_LEARNING_PATH_SUBCATEGORIES.find((sub) => sub.id === selection.subcategoryId && sub.categoryId === category.id);
    if (!subcategory)
        return false;
    const learningPath = LEARNING_PATH_BY_ID.get(selection.learningPathId);
    if (!learningPath ||
        learningPath.categoryId !== category.id ||
        learningPath.subcategoryId !== subcategory.id) {
        return false;
    }
    const hasValidMapping = adminSubjects_1.ADMIN_LEARNING_PATH_SUBJECTS_MOCK_DATA.some((mapping) => mapping.learningPathId === learningPath.id &&
        mapping.subjectId === selection.subjectId);
    if (!hasValidMapping)
        return false;
    const section = SECTION_BY_ID.get(selection.sectionId);
    if (!section ||
        section.learningPathId !== learningPath.id ||
        section.subjectId !== selection.subjectId) {
        return false;
    }
    const topic = TOPIC_BY_ID.get(selection.topicId);
    if (!topic || topic.sectionId !== section.id)
        return false;
    return true;
}
function resolveLessonHierarchyPreview(selection) {
    const category = CATEGORY_BY_ID.get(selection.categoryId);
    const subcategory = adminLearningPaths_1.ADMIN_LEARNING_PATH_SUBCATEGORIES.find((sub) => sub.id === selection.subcategoryId);
    const learningPath = LEARNING_PATH_BY_ID.get(selection.learningPathId);
    const subject = SUBJECT_BY_ID.get(selection.subjectId);
    const section = SECTION_BY_ID.get(selection.sectionId);
    const topic = TOPIC_BY_ID.get(selection.topicId);
    return {
        categoryName: category?.name ?? null,
        subcategoryName: subcategory?.name ?? null,
        learningPathName: learningPath?.name ?? null,
        subjectName: subject?.name ?? null,
        sectionName: section?.name ?? null,
        topicName: topic?.name ?? null,
        lessonTitle: selection.title,
    };
}
exports.ADMIN_LESSON_KEY_GUIDELINES = [
    'Select the correct hierarchy (Category → Topic).',
    'Use a clear and concise Lesson Title.',
    'Add a short description of up to 200 characters.',
    'Choose the appropriate content type.',
    'Set the correct publication status.',
];
exports.ADMIN_LESSON_CONTENT_TYPE_EXAMPLES = [
    {
        id: 'ex-video',
        title: 'Video Lesson',
        subtitle: 'YouTube, Vimeo, etc.',
        icon: 'video',
        tone: 'error',
    },
    {
        id: 'ex-article',
        title: 'Article / Notes',
        subtitle: 'Text-based content',
        icon: 'article',
        tone: 'secondary',
    },
    {
        id: 'ex-pdf',
        title: 'Presentation (PDF)',
        subtitle: 'Slides, study material',
        icon: 'pdf',
        tone: 'warning',
    },
    {
        id: 'ex-link',
        title: 'External Link',
        subtitle: 'Official docs, reference',
        icon: 'link',
        tone: 'success',
    },
];
exports.ADMIN_LESSON_CONTENT_TYPE_LABELS = {
    video: 'Video Lesson',
    article: 'Article / Notes',
    pdf: 'Presentation (PDF)',
    external_link: 'External Link',
};
exports.ADMIN_LESSON_EDIT_QUICK_NOTES = [
    'You can update the hierarchy, content, duration and status.',
    'Changing hierarchy will not automatically delete existing content.',
    'Ensure video links or other resources are relevant and valid.',
    'Keep Lesson titles and descriptions clear and concise.',
];
const PRIMARY_LESSON_MOCK_STATS = {
    'lesson-001': {
        lessonId: 'lesson-001',
        views: 1240,
        learners: 856,
        completionPercentage: 92,
        rating: 4.8,
    },
    'lesson-002': {
        lessonId: 'lesson-002',
        views: 980,
        learners: 712,
        completionPercentage: 89,
        rating: 4.9,
    },
    'lesson-003': {
        lessonId: 'lesson-003',
        views: 640,
        learners: 430,
        completionPercentage: 84,
        rating: 4.6,
    },
    'lesson-004': {
        lessonId: 'lesson-004',
        views: 410,
        learners: 285,
        completionPercentage: 78,
        rating: 4.5,
    },
    'lesson-005': {
        lessonId: 'lesson-005',
        views: 1095,
        learners: 790,
        completionPercentage: 90,
        rating: 4.7,
    },
};
const GENERATED_CONTENT_TYPES = [
    'video',
    'article',
    'pdf',
    'external_link',
];
/**
 * Resolves a single Lesson record by exact ID along with derived hierarchy
 * metadata and realistic prefilled content-type fields.
 * Returns null if the lesson ID does not exist (never silently falls back).
 */
function getResolvedLessonById(lessonId) {
    const index = exports.ADMIN_LESSONS_MOCK_DATA.findIndex((lesson) => lesson.id === lessonId);
    if (index === -1)
        return null;
    const rawLesson = exports.ADMIN_LESSONS_MOCK_DATA[index];
    const [resolved] = resolveLessonItems([rawLesson]);
    if (!resolved)
        return null;
    const inferredType = rawLesson.contentType ??
        GENERATED_CONTENT_TYPES[index % GENERATED_CONTENT_TYPES.length];
    const defaultVideoUrl = inferredType === 'video'
        ? `https://www.youtube.com/watch?v=eip-${rawLesson.slug.slice(0, 24)}`
        : '';
    const defaultArticleContent = inferredType === 'article'
        ? `## ${rawLesson.title}\n${rawLesson.description ?? 'Core conceptual overview and worked examples.'}\n\n### Key Takeaways\n- Understand the fundamental principles of ${resolved.topicName}\n- Apply concepts across ${resolved.subjectName} interview scenarios`
        : '';
    const defaultPdfUrl = inferredType === 'pdf'
        ? `https://docs.easyinterviewprep.example/slides/${rawLesson.slug}.pdf`
        : '';
    const defaultExternalUrl = inferredType === 'external_link'
        ? `https://reference.easyinterviewprep.example/guides/${rawLesson.slug}`
        : '';
    const defaultNotes = rawLesson.notes ??
        (inferredType !== 'article'
            ? `In this lesson we cover ${resolved.topicName} under ${resolved.sectionName} (${resolved.subjectName}).`
            : '');
    return {
        ...resolved,
        contentType: inferredType,
        videoUrl: rawLesson.videoUrl ?? defaultVideoUrl,
        articleContent: rawLesson.articleContent ?? defaultArticleContent,
        pdfUrl: rawLesson.pdfUrl ?? defaultPdfUrl,
        externalUrl: rawLesson.externalUrl ?? defaultExternalUrl,
        notes: defaultNotes,
    };
}
/**
 * Returns clearly mock, record-specific engagement stats for a Lesson.
 */
function getLessonMockStats(lessonId) {
    const preset = PRIMARY_LESSON_MOCK_STATS[lessonId];
    if (preset)
        return preset;
    const numericMatch = lessonId.match(/(\d+)$/);
    const seq = numericMatch ? Number(numericMatch[1]) : 0;
    if (!seq)
        return { lessonId };
    const views = 320 + ((seq * 73) % 1180);
    const learners = Math.round(views * (0.62 + ((seq % 5) * 0.03)));
    const completionPercentage = 76 + (seq % 20);
    const rating = Number((4.3 + ((seq % 7) * 0.1)).toFixed(1));
    return {
        lessonId,
        views,
        learners,
        completionPercentage,
        rating: Math.min(rating, 5.0),
    };
}
