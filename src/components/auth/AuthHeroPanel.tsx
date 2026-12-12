import {BookOpen, Target, Trophy} from 'lucide-react';
import {AuthShowcaseIllustration} from './AuthShowcaseIllustration';

const HIGHLIGHTS = [
  {
    icon: BookOpen,
    title: 'Learn',
    description: 'Step-by-step concepts',
  },
  {
    icon: Target,
    title: 'Practice',
    description: 'Topic-wise & mock tests',
  },
  {
    icon: Trophy,
    title: 'Prepare',
    description: 'Real interview questions',
  },
] as const;

export function AuthHeroPanel() {
  return (
    <div className="mx-auto flex w-full max-w-lg flex-col gap-5 sm:gap-6">
      {/* Headline Copy: Centered on Mobile & Tablet, Left-aligned on Desktop */}
      <div className="text-center lg:text-left">
        <h2 className="type-h1 text-ink text-balance">
          Prepare, Practice &amp; Crack Your Next{' '}
          <span className="relative inline-block text-brand">
            <span>Interview</span>
            <svg
              aria-hidden="true"
              viewBox="0 0 180 12"
              fill="none"
              className="absolute -bottom-1.5 left-0 h-3 w-full text-brand"
              preserveAspectRatio="none"
            >
              <path
                d="M3 8.5C48 2.5 128 2 177 8.5"
                stroke="currentColor"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </h2>
        <p className="mx-auto mt-3.5 max-w-md type-small text-ink-secondary lg:mx-0 lg:mt-4">
          Learn concepts, practice tests, and get interview-ready with a
          structured and personalized learning path.
        </p>
      </div>

      {/* Center Illustration Image */}
      <AuthShowcaseIllustration />

      {/* Bottom 3-Pillar Feature Row: Horizontal 3-column across Mobile, Tablet, and Desktop */}
      <div className="grid grid-cols-3 divide-x divide-border/70">
        {HIGHLIGHTS.map(({icon: Icon, title, description}) => (
          <div
            key={title}
            className="flex flex-col items-center px-2 py-1 text-center sm:px-3"
          >
            <span className="mb-2 inline-flex h-10 w-10 items-center justify-center rounded-control bg-brand-soft text-brand">
              <Icon
                className="h-icon-md w-icon-md"
                strokeWidth={1.85}
                aria-hidden="true"
              />
            </span>
            <p className="type-small font-bold text-ink">{title}</p>
            <p className="mt-0.5 type-caption text-ink-secondary">
              {description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
