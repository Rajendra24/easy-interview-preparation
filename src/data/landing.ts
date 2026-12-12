export type LandingLanguage = 'en' | 'hinglish';

export interface FeatureItem {
  id: string;
  icon: 'structured' | 'language' | 'ai' | 'practice' | 'interview' | 'progress';
  tone: 'brand' | 'secondary' | 'accent';
  title: string;
  description: string;
}

export interface StepItem {
  number: number;
  label: string;
  title: string;
  description: string;
  tone: 'brand' | 'secondary';
}

export interface WorkspaceSectionPreview {
  id: string;
  number: number;
  title: string;
  status: 'completed' | 'active' | 'upcoming';
  lessonTitle: string;
  explanation: Record<LandingLanguage, string>;
  filename: string;
  code: string;
  quizPrompt: string;
  quizOptions: Array<{id: string; label: string; isCorrect: boolean}>;
  doubtQuestion: Record<LandingLanguage, string>;
  doubtAnswer: Record<LandingLanguage, string>;
}

export interface BenefitItem {
  id: string;
  icon: 'roadmap' | 'verified' | 'bilingual' | 'together' | 'practice' | 'revision';
  title: string;
  description: string;
}

export const HERO_META = [
  {label: 'Subject Focus', value: 'JavaScript', highlight: false},
  {label: 'Curriculum', value: '10 Sections', highlight: false},
  {label: 'Languages', value: 'EN / Hinglish', highlight: true},
] as const;

export const FEATURES_DATA: FeatureItem[] = [
  {
    id: 'structured-learning',
    icon: 'structured',
    tone: 'brand',
    title: 'Structured Learning',
    description: 'Learn topics step by step, from basics to advanced concepts.',
  },
  {
    id: 'english-hinglish',
    icon: 'language',
    tone: 'secondary',
    title: 'English & Hinglish',
    description: 'Understand technical concepts in your preferred language.',
  },
  {
    id: 'ai-doubt-assistant',
    icon: 'ai',
    tone: 'brand',
    title: 'AI Doubt Assistant',
    description: 'Ask questions and clarify doubts while learning.',
  },
  {
    id: 'practice-tests',
    icon: 'practice',
    tone: 'accent',
    title: 'Practice Tests',
    description: 'Test your knowledge with MCQs, coding and output-based questions.',
  },
  {
    id: 'interview-preparation',
    icon: 'interview',
    tone: 'brand',
    title: 'Interview Preparation',
    description: 'Practice interview questions based on selected topics.',
  },
  {
    id: 'progress-tracking',
    icon: 'progress',
    tone: 'secondary',
    title: 'Progress Tracking',
    description: 'Identify weak areas and improve through targeted revision.',
  },
];

export const HOW_IT_WORKS_STEPS: StepItem[] = [
  {
    number: 1,
    label: 'Step 1',
    title: 'Choose a Subject',
    description:
      'Pick JavaScript Beginner and choose English or Hinglish as your learning language.',
    tone: 'brand',
  },
  {
    number: 2,
    label: 'Step 2',
    title: 'Learn Concepts',
    description:
      'Read structured lessons with clear code examples and ask the AI Doubt Assistant anytime.',
    tone: 'brand',
  },
  {
    number: 3,
    label: 'Step 3',
    title: 'Practice & Take Tests',
    description:
      'Solve MCQs, output predictions, coding prompts, and topic-based interview Q&A.',
    tone: 'brand',
  },
  {
    number: 4,
    label: 'Step 4',
    title: 'Track Progress & Improve',
    description:
      'Spot weak topics from your assessment results and revise them until you feel confident.',
    tone: 'secondary',
  },
];

export const WORKSPACE_SECTIONS: WorkspaceSectionPreview[] = [
  {
    id: 'variables-types',
    number: 1,
    title: 'Variables & Types',
    status: 'completed',
    lessonTitle: 'let, const & Block Scope',
    explanation: {
      en: 'Variables declared with let and const are block-scoped, preventing accidental leaks outside if-blocks or loops.',
      hinglish:
        'let aur const se declare kiye gaye variables sirf apne block ke andar access hote hain, isse unexpected bugs nahi aate.',
    },
    filename: 'variables.js',
    code: `const role = "Frontend Dev";
let score = 10;
{
  let score = 25;
}
console.log(score);`,
    quizPrompt: 'What does console.log(score) print?',
    quizOptions: [
      {id: 'a', label: 'A) 25', isCorrect: false},
      {id: 'b', label: 'B) 10', isCorrect: true},
    ],
    doubtQuestion: {
      en: 'Why did outer score stay 10?',
      hinglish: 'Outer score 10 hi kyun raha, 25 kyun nahi hua?',
    },
    doubtAnswer: {
      en: 'Because the inner let score creates a separate block-scoped variable that shadows the outer one only inside the braces.',
      hinglish:
        'Kyunki braces ke andar wala let score ek naya local variable banata hai — outer score modify nahi hota.',
    },
  },
  {
    id: 'functions-scope',
    number: 2,
    title: 'Functions & Scope',
    status: 'active',
    lessonTitle: 'Lexical Scope & Closures',
    explanation: {
      en: 'An inner function remembers variables from its outer function even after the outer function finishes running.',
      hinglish:
        'Inner function apne outer function ke variables ko yaad rakhta hai, chahe outer function execute hokar finish ho chuka ho.',
    },
    filename: 'example.js',
    code: `function makeCounter() {
  let count = 0;
  return () => ++count;
}
const next = makeCounter();
console.log(next(), next());`,
    quizPrompt: 'What does console.log(next(), next()) print?',
    quizOptions: [
      {id: 'a', label: 'A) 1 1', isCorrect: false},
      {id: 'b', label: 'B) 1 2', isCorrect: true},
    ],
    doubtQuestion: {
      en: "Why didn't count reset to 0 on the second call?",
      hinglish: 'Second call par count wapas 0 kyun nahi hua?',
    },
    doubtAnswer: {
      en: 'Because makeCounter() ran only once! The returned arrow function keeps a live reference to count via closure, so each call increments the same variable.',
      hinglish:
        'Kyunki makeCounter() sirf ek baar chala! Returned arrow function closure ki wajah se usi count variable ka live reference rakhta hai.',
    },
  },
  {
    id: 'arrays-methods',
    number: 3,
    title: 'Arrays & Methods',
    status: 'upcoming',
    lessonTitle: 'map vs filter Transformations',
    explanation: {
      en: 'Use filter to keep matching items and map to transform each item into a new array without mutating the original.',
      hinglish:
        'filter matching items select karta hai aur map har item ko transform karke naya array return karta hai — original array safe rehta hai.',
    },
    filename: 'arrays.js',
    code: `const nums = [1, 2, 3, 4];
const result = nums
  .filter((n) => n % 2 === 0)
  .map((n) => n * 10);
console.log(result);`,
    quizPrompt: 'What does console.log(result) output?',
    quizOptions: [
      {id: 'a', label: 'A) [20, 40]', isCorrect: true},
      {id: 'b', label: 'B) [10, 30]', isCorrect: false},
    ],
    doubtQuestion: {
      en: 'Does filter modify the original nums array?',
      hinglish: 'Kya filter original nums array ko change kar deta hai?',
    },
    doubtAnswer: {
      en: 'No — both filter and map are pure non-mutating methods that return brand-new arrays.',
      hinglish:
        'Nahi — filter aur map dono non-mutating methods hain, ye hamesha naya array return karte hain.',
    },
  },
  {
    id: 'objects-json',
    number: 4,
    title: 'Objects & JSON',
    status: 'upcoming',
    lessonTitle: 'Destructuring & Spread Copies',
    explanation: {
      en: 'Object destructuring extracts properties cleanly, while the spread syntax creates a shallow copy with updated fields.',
      hinglish:
        'Object destructuring se properties cleanly nikalti hain, aur spread operator se bina original badle naya updated object banta hai.',
    },
    filename: 'objects.js',
    code: `const user = { name: "Riya", level: 1 };
const updated = { ...user, level: 2 };
console.log(user.level, updated.level);`,
    quizPrompt: 'What does console.log(user.level, updated.level) print?',
    quizOptions: [
      {id: 'a', label: 'A) 2 2', isCorrect: false},
      {id: 'b', label: 'B) 1 2', isCorrect: true},
    ],
    doubtQuestion: {
      en: 'Why did user.level remain 1?',
      hinglish: 'user.level 1 hi kyun raha jabki updated me 2 set kiya?',
    },
    doubtAnswer: {
      en: 'The spread operator ({ ...user }) copies top-level keys into a new object, leaving the original user object untouched.',
      hinglish:
        'Spread operator ({ ...user }) naya object copy banata hai, isliye original user object ka level change nahi hota.',
    },
  },
];

export const WHY_CHOOSE_PRIMARY: BenefitItem[] = [
  {
    id: 'structured-roadmap',
    icon: 'roadmap',
    title: 'Structured learning instead of scattered resources',
    description:
      'Follow a clear 10-section roadmap instead of jumping between random videos and blog posts.',
  },
  {
    id: 'verified-content',
    icon: 'verified',
    title: 'Verified educational content',
    description:
      'Every concept, code snippet, and answer explanation is reviewed for beginner clarity and accuracy.',
  },
  {
    id: 'bilingual-explanations',
    icon: 'bilingual',
    title: 'English and Hinglish explanations',
    description:
      'Switch between formal English and conversational Hinglish anytime so language never slows you down.',
  },
];

export const WHY_CHOOSE_SECONDARY: BenefitItem[] = [
  {
    id: 'learning-and-prep',
    icon: 'together',
    title: 'Learning and interview preparation together',
    description:
      'Connect every JavaScript concept directly to the interview questions recruiters ask about it.',
  },
  {
    id: 'practice-improvement',
    icon: 'practice',
    title: 'Practice-based improvement',
    description:
      'Test yourself with MCQs, output prediction, fill-in-the-blank, and coding exercises after every topic.',
  },
  {
    id: 'personalized-revision',
    icon: 'revision',
    title: 'Personalized weak-topic revision',
    description:
      'See which sections need another look so you spend revision time where it raises your score most.',
  },
];

export const SKILL_MASTERY_PREVIEW = [
  {label: '1. Algorithms & Logic', percent: 88, tone: 'brand' as const},
  {label: '2. JavaScript Core', percent: 94, tone: 'secondary' as const},
  {label: '3. System & API Basics', percent: 62, tone: 'accent' as const},
  {label: '4. Output Prediction', percent: 75, tone: 'brand' as const},
] as const;
