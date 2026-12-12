import {HERO_META} from '@/data/landing';

export function HeroPreviewCard() {
  return (
    <div className="rounded-hero border border-border bg-surface p-card-mobile shadow-card transition-colors duration-200 ease-out sm:p-card-tablet lg:p-card-desktop">
      {/* Token-driven EdTech Workspace Illustration */}
      <div className="relative overflow-hidden rounded-card border border-border/70 bg-subtle/60 p-4 sm:p-6">
        <svg
          viewBox="0 0 540 310"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="Interactive coding workspace showing JavaScript lesson progress and AI debugging helper"
          className="h-auto w-full"
        >
          {/* Subtle architectural backdrop grid lines */}
          <path
            d="M20 65H520M20 130H520M20 195H520M20 260H520"
            stroke="var(--border-default)"
            strokeOpacity="0.65"
            strokeWidth="1"
          />

          {/* AI Helper Bubble (Top Center) */}
          <g>
            <rect
              x="166"
              y="18"
              width="210"
              height="36"
              rx="10"
              fill="var(--progress-fill)"
            />
            <path d="M266 54L274 64L282 54H266Z" fill="var(--progress-fill)" />
            <text
              x="271"
              y="40"
              textAnchor="middle"
              fill="var(--action-primary-foreground)"
              fontSize="12"
              fontWeight="600"
              fontFamily="var(--font-sans)"
            >
              Hey Alex! Ready to debug?
            </text>
          </g>

          {/* Left Floating Cards: Coding Fundamentals + API Integration + Data Structures */}
          <g>
            <rect
              x="18"
              y="132"
              width="72"
              height="74"
              rx="12"
              fill="var(--bg-surface)"
              stroke="var(--border-default)"
            />
            <rect x="34" y="144" width="40" height="28" rx="6" fill="var(--action-accent)" />
            <text
              x="54"
              y="163"
              textAnchor="middle"
              fill="var(--action-accent-foreground)"
              fontSize="12"
              fontWeight="700"
              fontFamily="var(--font-mono)"
            >
              &lt;/&gt;
            </text>
            <text
              x="54"
              y="186"
              textAnchor="middle"
              fill="var(--text-primary)"
              fontSize="9"
              fontWeight="600"
              fontFamily="var(--font-sans)"
            >
              Coding
            </text>
            <text
              x="54"
              y="197"
              textAnchor="middle"
              fill="var(--text-muted)"
              fontSize="8"
              fontFamily="var(--font-sans)"
            >
              Fundamentals
            </text>
          </g>

          <g>
            <rect
              x="98"
              y="132"
              width="66"
              height="74"
              rx="12"
              fill="var(--bg-surface)"
              stroke="var(--border-default)"
            />
            <rect x="111" y="144" width="40" height="28" rx="6" fill="var(--action-primary)" />
            <text
              x="131"
              y="162"
              textAnchor="middle"
              fill="var(--action-primary-foreground)"
              fontSize="11"
              fontWeight="700"
              fontFamily="var(--font-mono)"
            >
              API
            </text>
            <text
              x="131"
              y="186"
              textAnchor="middle"
              fill="var(--text-primary)"
              fontSize="9"
              fontWeight="600"
              fontFamily="var(--font-sans)"
            >
              API Basics
            </text>
            <text
              x="131"
              y="197"
              textAnchor="middle"
              fill="var(--text-muted)"
              fontSize="8"
              fontFamily="var(--font-sans)"
            >
              &amp; Async
            </text>
          </g>

          <g>
            <rect
              x="44"
              y="214"
              width="112"
              height="44"
              rx="10"
              fill="var(--bg-surface)"
              stroke="var(--border-default)"
            />
            <circle cx="66" cy="236" r="10" fill="var(--bg-brand-soft)" />
            <circle cx="66" cy="236" r="4" fill="var(--action-primary)" />
            <text
              x="84"
              y="233"
              fill="var(--text-primary)"
              fontSize="9.5"
              fontWeight="600"
              fontFamily="var(--font-sans)"
            >
              Data Structures
            </text>
            <text
              x="84"
              y="246"
              fill="var(--text-muted)"
              fontSize="8"
              fontFamily="var(--font-sans)"
            >
              Arrays · Objects
            </text>
          </g>

          {/* Center Laptop Frame */}
          <g>
            <rect
              x="174"
              y="72"
              width="238"
              height="168"
              rx="14"
              fill="var(--action-primary)"
            />
            <rect
              x="184"
              y="82"
              width="218"
              height="148"
              rx="8"
              fill="var(--bg-code)"
            />

            {/* Code Lines inside Laptop Left Half */}
            <text x="196" y="106" fill="var(--progress-fill)" fontSize="9.5" fontFamily="var(--font-mono)">
              function calculate(items) &#123;
            </text>
            <text x="204" y="122" fill="var(--text-code)" fontSize="9.5" fontFamily="var(--font-mono)">
              let total = 0;
            </text>
            <text x="204" y="138" fill="var(--action-accent)" fontSize="9.5" fontFamily="var(--font-mono)">
              for (const n of items) &#123;
            </text>
            <text x="212" y="154" fill="var(--text-code)" fontSize="9.5" fontFamily="var(--font-mono)">
              total += n;
            </text>
            <text x="204" y="170" fill="var(--action-accent)" fontSize="9.5" fontFamily="var(--font-mono)">
              &#125;
            </text>
            <text x="204" y="186" fill="var(--progress-fill)" fontSize="9.5" fontFamily="var(--font-mono)">
              return total;
            </text>
            <text x="196" y="202" fill="var(--text-code-muted)" fontSize="9.5" fontFamily="var(--font-mono)">
              &#125;
            </text>

            {/* Progress Card Overlay inside Laptop Right Half */}
            <rect
              x="312"
              y="102"
              width="78"
              height="108"
              rx="10"
              fill="var(--bg-surface)"
            />
            <circle
              cx="351"
              cy="144"
              r="24"
              stroke="var(--border-default)"
              strokeWidth="6"
              fill="none"
            />
            <circle
              cx="351"
              cy="144"
              r="24"
              stroke="var(--progress-fill)"
              strokeWidth="6"
              strokeDasharray="113 151"
              strokeLinecap="round"
              transform="rotate(-90 351 144)"
              fill="none"
            />
            <text
              x="351"
              y="148"
              textAnchor="middle"
              fill="var(--text-primary)"
              fontSize="13"
              fontWeight="700"
              fontFamily="var(--font-mono)"
            >
              75%
            </text>
            <text
              x="351"
              y="186"
              textAnchor="middle"
              fill="var(--text-secondary)"
              fontSize="8.5"
              fontWeight="600"
              fontFamily="var(--font-sans)"
            >
              Course
            </text>
            <text
              x="351"
              y="198"
              textAnchor="middle"
              fill="var(--text-muted)"
              fontSize="8"
              fontFamily="var(--font-sans)"
            >
              complete
            </text>

            {/* Laptop Base */}
            <path
              d="M154 240H432L444 258C446 261 444 265 440 265H146C142 265 140 261 142 258L154 240Z"
              fill="var(--action-primary)"
              fillOpacity="0.85"
            />
            <rect x="262" y="246" width="62" height="5" rx="2.5" fill="var(--bg-surface)" fillOpacity="0.6" />
          </g>

          {/* Right Floating Topic Card + Desk Accent */}
          <g>
            <rect
              x="426"
              y="112"
              width="94"
              height="92"
              rx="12"
              fill="var(--bg-surface)"
              stroke="var(--border-default)"
            />
            <rect x="444" y="128" width="58" height="32" rx="8" fill="var(--progress-fill)" />
            <text
              x="473"
              y="148"
              textAnchor="middle"
              fill="var(--action-primary-foreground)"
              fontSize="11"
              fontWeight="700"
              fontFamily="var(--font-mono)"
            >
              &#123;...&#125;
            </text>
            <text
              x="473"
              y="177"
              textAnchor="middle"
              fill="var(--text-primary)"
              fontSize="9.5"
              fontWeight="600"
              fontFamily="var(--font-sans)"
            >
              Interview Q&amp;A
            </text>
            <text
              x="473"
              y="191"
              textAnchor="middle"
              fill="var(--text-muted)"
              fontSize="8"
              fontFamily="var(--font-sans)"
            >
              Topic-wise
            </text>
          </g>

          {/* Desk Baseline */}
          <rect x="18" y="272" width="504" height="6" rx="3" fill="var(--border-default)" />
        </svg>
      </div>

      {/* Bottom 3-Column Subject Metadata Summary */}
      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
        {HERO_META.map((item) => (
          <div
            key={item.label}
            className="rounded-card-compact border border-border bg-canvas px-4 py-3 transition-colors duration-200 ease-out"
          >
            <p className="type-caption text-ink-muted">{item.label}</p>
            <p
              className={`mt-1 type-small font-semibold ${
                item.highlight ? 'text-brand-secondary-text' : 'text-ink'
              }`}
            >
              {item.value}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
