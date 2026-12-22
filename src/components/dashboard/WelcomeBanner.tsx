import type {DashboardUser} from '@/types/dashboard';

interface WelcomeBannerProps {
  user: DashboardUser;
}

export function WelcomeBanner({user}: WelcomeBannerProps) {
  return (
    <section
      aria-label="Welcome banner"
      className="dashboard-welcome-surface relative overflow-hidden rounded-hero border border-border p-card-mobile shadow-card transition-colors duration-200 ease-out sm:p-card-tablet lg:px-8 lg:py-7"
    >
      <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12">
        <div className="relative z-10 md:col-span-7">
          <span className="inline-flex items-center rounded-pill border border-brand/20 bg-surface/80 px-3 py-1 type-caption font-semibold text-brand">
            Your Learning Journey
          </span>
          <h1 className="mt-2.5 type-h1 text-ink text-balance">
            Welcome Back, <span className="text-brand">{user.firstName}!</span>
          </h1>
          <p className="mt-2 max-w-lg type-body text-ink-secondary">
            Continue your learning, practice and get ready for your next interview.
          </p>
        </div>

        {/* Token-driven EdTech Desk Illustration */}
        <div className="relative z-10 flex justify-center md:col-span-5 md:justify-end" aria-hidden="true">
          <svg
            viewBox="0 0 320 148"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="h-auto w-full max-w-xs"
          >
            {/* Soft decorative wave behind character */}
            <path
              d="M12 138C36 74 114 38 196 42C258 45 294 70 314 138H12Z"
              fill="var(--action-primary)"
              fillOpacity="0.14"
            />

            {/* Stacked Books */}
            <rect x="26" y="106" width="54" height="11" rx="3" fill="var(--action-primary)" />
            <rect x="22" y="117" width="62" height="12" rx="3" fill="var(--action-accent)" />

            {/* Coffee Mug */}
            <rect x="92" y="104" width="20" height="25" rx="5" fill="var(--action-accent)" />
            <path
              d="M112 110H116C119 110 120 112 120 115C120 118 119 120 116 120H112"
              stroke="var(--action-accent)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />

            {/* Learner Silhouette */}
            <path
              d="M112 129C112 96 130 80 158 80C186 80 202 96 202 129H112Z"
              fill="var(--action-primary)"
            />
            <circle cx="158" cy="48" r="24" fill="var(--bg-subtle)" stroke="var(--border-default)" />
            <path
              d="M134 45C134 27 146 18 162 18C176 18 184 26 184 40C174 33 162 32 150 35C142 37 137 40 134 45Z"
              fill="var(--text-primary)"
            />
            <circle cx="149" cy="49" r="6.5" fill="var(--bg-surface)" fillOpacity="0.65" stroke="var(--text-primary)" strokeWidth="2" />
            <circle cx="167" cy="49" r="6.5" fill="var(--bg-surface)" fillOpacity="0.65" stroke="var(--text-primary)" strokeWidth="2" />
            <line x1="155.5" y1="49" x2="160.5" y2="49" stroke="var(--text-primary)" strokeWidth="2" />
            <path d="M153 60C156 63 160 63 163 60" stroke="var(--text-primary)" strokeWidth="1.8" strokeLinecap="round" />

            {/* Laptop */}
            <path
              d="M174 82H250C254 82 257 85 256 89L250 129H168L174 82Z"
              fill="var(--text-secondary)"
            />
            <path
              d="M206 101L200 106L206 111M220 101L226 106L220 111M215 99L211 113"
              stroke="var(--bg-surface)"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Potted Plant */}
            <path d="M274 104C268 92 272 82 281 79C284 89 281 98 274 104Z" fill="var(--status-success)" />
            <path d="M283 104C282 90 290 80 300 80C298 92 292 100 283 104Z" fill="var(--progress-fill)" />
            <path d="M268 104H296L291 129H273L268 104Z" fill="var(--bg-surface)" stroke="var(--border-default)" />

            {/* Desk Line */}
            <rect x="14" y="129" width="292" height="8" rx="4" fill="var(--action-accent)" fillOpacity="0.85" />
          </svg>
        </div>
      </div>
    </section>
  );
}
