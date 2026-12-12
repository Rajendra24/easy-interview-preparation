# Easy Interview Preparation — UI/UX Theme & Design System (v1.1)

Source specification: `./theme-styling.pdf` (Option 2 — Blue, Teal & Orange | Light + Dark Mode).

All UI pages, layouts, and components in this application must follow these tokens and standards.

## 1. Semantic Color Tokens

| Token | CSS Variable | Light | Dark | Usage |
| --- | --- | --- | --- | --- |
| `bg.canvas` | `--bg-canvas` | `#F8FAFC` | `#0B1220` | App background |
| `bg.surface` | `--bg-surface` | `#FFFFFF` | `#142238` | Cards, header, footer, menus |
| `bg.subtle` | `--bg-subtle` | `#EFF6FF` | `#1C304C` | Secondary blocks |
| `text.primary` | `--text-primary` | `#0F172A` | `#F1F5F9` | Headings & primary body |
| `text.secondary` | `--text-secondary` | `#475569` | `#CBD5E1` | Descriptions |
| `text.muted` | `--text-muted` | `#64748B` | `#94A3B8` | Metadata & captions |
| `border.default` | `--border-default` | `#E2E8F0` | `#334155` | Borders & dividers |
| `action.primary` | `--action-primary` | `#2563EB` | `#60A5FA` | Brand navigation, buttons, links |
| `action.accent` | `--action-accent` | `#F97316` | `#F97316` | Standout learning CTA / achievements |
| `progress.fill` | `--progress-fill` | `#14B8A6` | `#2DD4BF` | Learning progress & highlights |
| `focus.ring` | `--focus-ring` | `#2563EB` | `#60A5FA` | Keyboard focus ring (`2px`) |
| `status.success` | `--status-success` | `#22C55E` | `#22C55E` | Success state (pair with icon + text) |
| `status.error` | `--status-error` | `#EF4444` | `#F87171` | Error state (pair with icon + text) |
| `status.warning` | `--status-warning` | `#F59E0B` | `#FBBF24` | Warning state (pair with icon + text) |
| `status.info` | `--status-info` | `#3B82F6` | `#38BDF8` | Info state (pair with icon + text) |

## 2. Typography

- **Primary Sans**: `Inter` (`--font-inter`)
- **Monospace / Code**: `JetBrains Mono` (`--font-jetbrains-mono`)

| Role | Utility Class | Desktop | Mobile | Weight / Line Height |
| --- | --- | --- | --- | --- |
| H1 | `.type-h1` | `32px` | `28px` | `700 / 1.2` |
| H2 | `.type-h2` | `24px` | `22px` | `700 / 1.25` |
| H3 | `.type-h3` | `20px` | `18px` | `600 / 1.3` |
| H4 | `.type-h4` | `18px` | `17px` | `600 / 1.35` |
| Body | `.type-body` | `16px` | `16px` | `400 / 1.6` |
| Small | `.type-small` | `14px` | `14px` | `400 / 1.5` |
| Caption | `.type-caption` | `12px` | `12px` | `500 / 1.4` |
| Code | `.type-code` | `14px` | `13px` | `400 / 1.65` |

## 3. Layout, Spacing & Sizing Standards

- **4px spacing scale**: `4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96px`
- **Breakpoints**: Mobile `<640px`, Tablet `640–1023px`, Desktop `≥1024px`
- **Containers**: Page max `1200px` (`max-w-page`), Reading max `800px` (`max-w-reading`), Auth panel max `420px` (`max-w-auth`), Sidebar `240px`
- **Outer horizontal padding**: `16px` mobile / `24px` tablet / `32px` desktop
- **Main content top/bottom padding**: `20px/32px` mobile, `24px/40px` tablet, `32px/48px` desktop
- **Public header height**: `60px` mobile / `64px` tablet / `72px` desktop
- **Footer top/bottom padding**: `32px` mobile / `40px` tablet / `48px` desktop
- **Radii**: Card `16px` (`12px` compact, `20px` hero), Button/Input `10–12px`, Pill `999px`
- **Touch targets**: Minimum `44×44px`
- **Icons**: Lucide outline, `18–20px`, `1.75–2px` stroke
- **Motion**: `150–250ms ease-out` with `prefers-reduced-motion` support

## 4. Tailwind Token Utilities (Zero Hardcoded Values Rule)

Components must never hardcode hex colors (`#...`) or arbitrary pixel values (`[...]`). Always consume semantic tokens defined in `src/app/globals.css`:

- **Surfaces & Borders**: `bg-canvas`, `bg-surface`, `bg-subtle`, `bg-brand-soft`, `bg-secondary-soft`, `bg-accent-soft`, `bg-warning-soft`, `bg-code-bg`, `bg-cta-banner`, `border-border`, `shadow-header`, `shadow-card`, `auth-hero-surface`, `auth-hero-feature-bar`, `dashboard-welcome-surface`, `dashboard-streak-surface`
- **Text**: `text-ink`, `text-ink-secondary`, `text-ink-muted`, `text-hero-ink`, `text-hero-muted`, `text-code-ink`, `text-code-muted`, `text-brand-secondary-text`, `text-brand-accent-text`, `text-warning-text`
- **Brand & Actions**: `bg-brand`, `hover:bg-brand-hover`, `text-brand`, `text-brand-foreground`, `bg-brand-secondary`, `text-brand-secondary`, `bg-brand-accent`, `hover:bg-brand-accent-hover`, `text-brand-accent`, `ring-focus`
- **Status**: `bg-success-bg`, `text-success-text`, `bg-error-bg`, `text-error-text`, `text-error`, `bg-info-bg`, `text-info-text`, `bg-warning-bg`, `text-warning-text`
- **Radii**: `rounded-card`, `rounded-card-compact`, `rounded-hero`, `rounded-control`, `rounded-pill`
- **Sizing & Spacing**: `h-header-mobile`, `sm:h-header-tablet`, `lg:h-header-desktop`, `h-topbar-mobile`, `sm:h-topbar-tablet`, `lg:h-topbar-desktop`, `w-sidebar-expanded`, `w-sidebar-collapsed`, `min-h-control`, `h-control`, `w-control`, `min-h-cta`, `px-btn-x`, `p-card-mobile`, `sm:p-card-tablet`, `lg:p-card-desktop`, `gap-field-gap`, `gap-label-gap`, `mt-hint-gap`, `gap-section-gap`, `gap-hero-gap`, `h-icon-sm`, `w-icon-sm`, `h-icon-md`, `w-icon-md`
- **Containers & Typography**: `.app-container`, `.app-main-padding`, `.landing-section`, `.landing-hero-section`, `max-w-page`, `max-w-reading`, `max-w-auth`, `.type-display`, `.type-h1`..`.type-h4`, `.type-body`, `.type-small`, `.type-caption`, `.type-code`

## 5. Implementation Files

- CSS Tokens & Utilities: `src/app/globals.css`
- Typed Design Tokens: `src/styles/theme.ts`
- Root Font & Theme Setup: `src/app/layout.tsx`, `src/components/ThemeProvider.tsx`, `src/components/PublicShell.tsx`
- Reusable UI Primitives: `src/components/ui/`
- Auth Components: `src/components/auth/`
- Landing Components: `src/components/landing/`
- Dashboard Components & Data Contract: `src/components/dashboard/`, `src/types/dashboard.ts`, `src/data/dashboard.ts`, `src/services/dashboardService.ts`
