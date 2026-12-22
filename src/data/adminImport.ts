import type {
  ImportContentType,
  ImportFileFormat,
  ImportFormState,
} from '@/types/adminImport';

export const IMPORT_MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB

export const IMPORT_ACCEPTED_EXTENSIONS = ['.csv', '.xlsx', '.json'] as const;

export const IMPORT_CONTENT_TYPE_OPTIONS: Array<{
  value: ImportContentType;
  label: string;
}> = [
  {value: 'lessons', label: 'Lessons'},
  {value: 'practice_questions', label: 'Practice Questions'},
  {value: 'interview_questions', label: 'Interview Questions'},
];

export const IMPORT_CONTENT_TYPE_LABELS: Record<ImportContentType, string> = {
  lessons: 'Lessons',
  practice_questions: 'Practice Questions',
  interview_questions: 'Interview Questions',
};

export const IMPORT_SUPPORTED_FORMAT_CARDS: Array<{
  format: ImportFileFormat;
  label: string;
  toneClass: string;
  iconBgClass: string;
}> = [
  {
    format: 'csv',
    label: 'CSV',
    toneClass: 'border-success/25 bg-success-bg/70 text-success-text',
    iconBgClass: 'bg-success/15 text-success-text',
  },
  {
    format: 'xlsx',
    label: 'XLSX',
    toneClass: 'border-success/25 bg-success-bg text-success-text',
    iconBgClass: 'bg-success/20 text-success-text',
  },
  {
    format: 'json',
    label: 'JSON',
    toneClass: 'border-brand-secondary/25 bg-secondary-soft text-brand-secondary-text',
    iconBgClass: 'bg-brand-secondary/15 text-brand-secondary-text',
  },
];

export const IMPORT_HOW_IT_WORKS_STEPS = [
  {
    step: 1,
    title: 'Upload File',
    description:
      'Choose and upload your content file (CSV, XLSX or JSON).',
  },
  {
    step: 2,
    title: 'Map Hierarchy',
    description:
      'Select the category, subcategory, learning path, subject, section and topic.',
  },
  {
    step: 3,
    title: 'Validate',
    description: 'Check the file for format, required fields and data issues.',
  },
  {
    step: 4,
    title: 'Import',
    description: 'Import the valid content into the application.',
  },
] as const;

export const IMPORT_DRAFT_STORAGE_KEY = 'eip_admin_import_draft_v1';

export function createInitialImportFormState(): ImportFormState {
  return {
    contentType: 'practice_questions',
    categoryId: '',
    subcategoryId: '',
    learningPathId: '',
    subjectId: '',
    sectionId: '',
    topicId: '',
    selectedFile: null,
    validationState: 'not_started',
    validationResult: null,
  };
}

export function formatImportFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${Math.round(kb)} KB`;
  const mb = kb / 1024;
  return `${mb.toFixed(1)} MB`;
}

export function detectImportFileFormat(
  filename: string,
): ImportFileFormat | null {
  const lower = filename.trim().toLowerCase();
  if (lower.endsWith('.csv')) return 'csv';
  if (lower.endsWith('.xlsx')) return 'xlsx';
  if (lower.endsWith('.json')) return 'json';
  return null;
}

interface SampleTemplateSpec {
  filename: string;
  csvContent: string;
}

const SAMPLE_TEMPLATES: Record<ImportContentType, SampleTemplateSpec> = {
  lessons: {
    filename: 'sample_lessons_template.csv',
    csvContent: [
      'title,description,content,status,estimatedDuration,tags',
      '"JavaScript Closures Deep Dive","Understand how lexical scope and closures work in JavaScript.","## Closures Overview\nA closure retains access to variables from its outer lexical scope even after the outer function returns.",published,15,"JavaScript, Closures, Scope"',
      '"React useEffect Patterns","Learn dependency arrays and cleanup functions in React hooks.","https://www.youtube.com/watch?v=dQw4w9WgXcQ",in_review,12,"React, Hooks, Lifecycle"',
      '"Database B-Tree Indexing","Compare clustered and non-clustered indexes for faster lookups.","## Indexing Basics\nB-Tree indexes allow logarithmic row lookups instead of full table scans.",draft,18,"SQL, Indexing, Performance"',
    ].join('\n'),
  },
  practice_questions: {
    filename: 'sample_practice_questions_template.csv',
    csvContent: [
      'questionText,questionType,difficulty,status,options,correctAnswer,explanation,programmingLanguage,starterCode,testCases',
      '"What is a closure in JavaScript?",mcq,beginner,published,"A function bundled with its lexical scope | A CSS layout module | A synchronous loop construct | A browser storage API","A function bundled with its lexical scope","Closures let inner functions access outer variables after the outer function completes.",,,',
      '"Which hooks can trigger or track component state in React?",multiple_select,intermediate,published,"useState | useReducer | useEffect | useId","useState | useReducer","useState and useReducer directly manage state; useEffect handles side effects.",,,',
      '"JavaScript executes asynchronous callbacks before synchronous call stack code. (True/False)",true_false,beginner,draft,,"false","Callbacks wait in the task/microtask queues until the synchronous call stack clears.",,,',
      '"Write a JavaScript function sumArray(nums) that returns the total sum of numbers.",coding,beginner,published,,"function sumArray(nums) { return nums.reduce((acc, n) => acc + n, 0); }","Iterate through the array and accumulate each numeric element.",javascript,"function sumArray(nums) {\n  // write your code\n}","[1,2,3] => 6 | [] => 0"',
      '"Predict the console output of the JavaScript snippet below.",output_based,intermediate,in_review,,"10 20","let creates block-scoped bindings inside the if block.",javascript,"let x = 10; if (true) { let y = 20; console.log(x, y); }",',
    ].join('\n'),
  },
  interview_questions: {
    filename: 'sample_interview_questions_template.csv',
    csvContent: [
      'questionText,answer,difficulty,status,tags,estimatedAnswerTime,includeInInterviewPreparation,isFeatured',
      '"Explain JavaScript closures and how they are used in practice.","A closure is created when an inner function remembers variables from its enclosing lexical scope even after the outer function finishes executing. Practical uses include data encapsulation, factory functions, and memoization.",intermediate,published,"JavaScript, Closures, Scope",3_5_min,true,true',
      '"What is the Virtual DOM in React and how does reconciliation work?","The Virtual DOM is an in-memory tree representation of UI elements. On state updates, React compares the new tree with the previous snapshot and batches minimal real DOM updates for smooth performance.",beginner,published,"React, Virtual DOM, Reconciliation",1_2_min,true,false',
      '"Explain database indexing and the trade-offs of adding too many indexes.","Indexes use structures like B-Trees to speed up SELECT queries from linear to logarithmic time, but each extra index increases storage usage and adds write overhead on INSERT, UPDATE, and DELETE operations.",intermediate,draft,"Database, SQL, Indexing",3_5_min,true,false',
    ].join('\n'),
  },
};

export function getImportSampleTemplate(
  contentType: ImportContentType,
): SampleTemplateSpec {
  return SAMPLE_TEMPLATES[contentType];
}
