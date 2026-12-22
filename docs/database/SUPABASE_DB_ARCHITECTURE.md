# Easy Interview Preparation — Supabase Database Architecture & Technical Blueprint

> **Document Version:** 1.0  
> **Target Database:** Supabase (PostgreSQL 15+ with Supabase Auth, RLS, Views & RPCs)  
> **Application Stack:** Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4  
> **Companion SQL File:** [`docs/database/supabase_schema.sql`](./supabase_schema.sql)

---

## 1. Executive Summary & Static-to-Supabase Migration Map

Currently, **Easy Interview Preparation** runs on static TypeScript datasets (`src/data/*.ts`), repository service abstractions (`src/services/*.ts`), and browser `localStorage` persistence (`src/lib/*Storage.ts`).

Because the frontend already separates UI components from data services (`dashboardService`, `learnService`, `lessonService`, `practiceService`, `interviewService`, `revisionService`, `progressService`, `profileService`, `settingsService`), migrating to **Supabase** requires **zero UI redesign** — only replacing static service implementations and `localStorage` helpers with Supabase queries and RPC functions.

### Current Static Layer → Target Supabase Mapping

| App Module & Routes | Current Static Source / Storage | Target Supabase Tables / Views |
|---|---|---|
| **Auth** (`/login`, `/signup`, `proxy.ts`) | Static scrypt demo user + HMAC cookie | `auth.users` (Supabase Auth + `@supabase/ssr`) + `profiles` |
| **Dashboard** (`/dashboard`) | `src/data/dashboard.ts` | `v_user_dashboard_summary`, `user_activity_logs`, `user_lesson_progress`, `practice_test_attempts` |
| **Learn** (`/learn`, `/learn/[subject]/[level]/[section]`) | `src/data/learn.ts`, `src/data/lessons.ts` | `subjects`, `curriculum_sections`, `lesson_topics`, `lesson_assets`, `user_lesson_progress` |
| **Practice Tests** (`/practice`, `/practice/[testId]?view=...`) | `src/data/practice.ts`, `practiceTestsCatalog.ts`, `practiceStorage.ts` | `practice_tests`, `practice_questions`, `practice_test_attempts`, `practice_attempt_answers` |
| **Interview Prep & Coding** (`/interview`, `/interview/[sessionId]?view=...`) | `src/data/interview.ts`, `interviewSetup.ts`, `interviewQuestionsBank.ts`, `interviewSessionStorage.ts` | `interview_topics`, `interview_questions`, `interview_sessions`, `interview_session_responses` |
| **Revision & Weak Areas** (`/revision`, `/revision/[topicId]`, `/revision/weak-areas`) | `src/data/revision.ts`, `revisionTopicsContent.ts`, `revisionWeakAreas.ts`, `revisionStorage.ts` | `revision_topics`, `user_revision_progress`, `weak_area_questions`, `user_weak_area_attempts` |
| **Progress & History** (`/progress`, `/progress/history`) | `src/data/progress.ts`, `progressHistory.ts` | `v_user_test_history`, `v_user_topic_performance`, `achievements`, `user_achievements` |
| **Profile & Settings** (`/profile`, `/settings`) | `src/data/profile.ts`, `src/data/settings.ts` | `profiles`, `user_settings`, `user_notifications`, `user_activity_logs` |
| **In-Browser Code Runner** | Client Web Worker sandbox (`src/lib/codeRunner.ts`) | Stays client-side Web Worker; stores code + pass/fail metadata in `practice_attempt_answers` & `interview_session_responses` |

---

## 2. High-Level System Architecture

```mermaid
flowchart TB
    subgraph Client["Browser Client (React 19 + Next.js App Router)"]
        UI["Authenticated UI Shell\n(AppHeader + AppSidebar + Light/Dark Theme)"]
        Worker["Web Worker JS Sandbox\n(2s Timeout, No DOM/Network)"]
        SupaClient["Supabase Browser Client\n(@supabase/ssr)"]
    end

    subgraph NextServer["Next.js 16 Server Layer"]
        Proxy["src/proxy.ts\nAuth Session Refresh & Route Guard"]
        RSC["Server Components\n(Initial Page Data Hydration)"]
        API["Route Handlers (/api/*)\n(Submit Test, Finish Interview, Export Data)"]
    end

    subgraph Supabase["Supabase Platform"]
        Auth["Supabase Auth\n(Email/Password + Google OAuth + JWT)"]
        DB[("PostgreSQL 15+\n23 Tables + 3 Views + RLS + Triggers")]
        RPC["PL/pgSQL RPC Functions\n(submit_practice_attempt, compute_streak)"]
        Storage["Supabase Storage\n(User Avatars & Revision PDF Exports)"]
    end

    UI -->|"Edit & Run JS"| Worker
    Worker -->|"Pass/Fail + Console Output"| UI
    UI -->|"Mutations / Realtime"| SupaClient
    UI -->|"Page Navigation"| Proxy
    Proxy -->|"Verify Session Cookie"| Auth
    Proxy --> RSC
    RSC -->|"Server Queries (RLS)"| DB
    UI -->|"Atomic Submit"| API
    API -->|"Verify Auth & Call RPC"| RPC
    SupaClient -->|"Auth + RLS Reads/Writes"| Auth
    SupaClient -->|"Direct RLS Reads/Writes"| DB
    RPC --> DB
    Auth -->|"on_auth_user_created Trigger"| DB
    API --> Storage
```

### Architectural Principles
1. **Server-Side Auth & Route Guard (`src/proxy.ts`):** Refreshes Supabase SSR cookies automatically and blocks unauthenticated users from `/dashboard`, `/learn`, `/practice`, `/interview`, `/revision`, `/progress`, `/profile`, and `/settings`, while redirecting logged-in users away from `/login` and `/signup`.
2. **Row Level Security (RLS) as Final Authority:** Even if client code has a bug, PostgreSQL enforces `auth.uid() = user_id` on every personal progress, attempt, note, and settings row.
3. **Atomic Server-Side Scoring (RPC):** Practice test submission and score calculation execute inside a PostgreSQL transaction (`submit_practice_attempt`) so scores, percentages, weak-topic detection, streaks, and achievements cannot be tampered with from the browser.
4. **Isolated Client-Side Code Execution:** JavaScript coding challenges execute in the browser Web Worker sandbox for instant zero-cost feedback, and the submitted code + test verification summary are persisted in PostgreSQL.

---

## 3. Database Design System & Standards

| Rule | Standard Adopted | Why |
|---|---|---|
| **Naming Convention** | `snake_case` for all tables, columns, indexes, constraints, enums | Idiomatic PostgreSQL; zero quoting issues |
| **Table Naming** | Plural nouns (`practice_tests`, `user_lesson_progress`) | Clear distinction between catalog vs user tables |
| **Primary Keys** | `uuid DEFAULT gen_random_uuid()` | Non-enumerable IDs, safe for client URLs & distributed inserts |
| **Human Slugs** | Unique `slug text` on all route-facing entities (`js-basics-test-1`, `javascript-basics`) | Preserves all existing SEO/clean Next.js dynamic routes |
| **Timestamps** | `created_at timestamptz NOT NULL DEFAULT now()`, `updated_at timestamptz NOT NULL DEFAULT now()` | Timezone-safe analytics across date filters (`7d`, `30d`, `90d`) |
| **Bilingual Support** | Explicit `en` + `hinglish` columns (e.g., `summary_en`, `summary_hinglish`) | Matches the app's English / Hinglish toggle without extra join overhead |
| **JSONB Discipline** | Used ONLY for nested non-relational structures (`options`, `code_challenge`, `key_points`, `flashcards`, `code_run_meta`) | Keeps relational queries, joins, and aggregations fast & normalized |
| **Domain Separation** | **Content Catalog** (admin-managed, read-only for learners) vs **User Activity** (owner-only RLS) | Clean caching strategy and zero accidental mutation of curriculum |
| **Cascades** | `ON DELETE CASCADE` on user-owned child records; `ON DELETE RESTRICT` on curriculum parents referenced by history | Prevents orphan rows while preserving historical test records |

---

## 4. Complete Table Inventory (23 Core Tables + 3 Views)

### Domain A — Identity, Profile & Preferences (4 Tables)
| # | Table Name | Purpose | Replaces |
|---|---|---|---|
| 1 | `profiles` | Learner profile (`full_name`, `user_type`, `preparation_goal`, `experience`, `role`) linked 1:1 to `auth.users` | `src/data/profile.ts`, `authSession.ts` |
| 2 | `user_settings` | Theme, language, date format, notification toggles, daily goal minutes, active subject, privacy controls | `src/data/settings.ts` |
| 3 | `user_notifications` | Header notification bell items (`title`, `description`, `is_read`, `action_url`) | `AppHeader` notifications |
| 4 | `user_activity_logs` | Daily study events (lesson completed, test submitted, interview finished) powering streaks & recent activity feed | Dashboard streak & Profile recent activity |

### Domain B — Curriculum & Learn Engine (5 Tables)
| # | Table Name | Purpose | Replaces |
|---|---|---|---|
| 5 | `subjects` | Tracks/subjects (`javascript`, `react`, `nodejs`, `sql`, `mongodb`, `typescript`, `dsa`, etc.) | `src/data/learn.ts` subjects |
| 6 | `curriculum_sections` | Ordered sections per subject & level (`beginner`, `intermediate`, `advanced`), e.g. `js-basics` | `src/data/learn.ts` sections |
| 7 | `lesson_topics` | Individual topics inside a section with EN/Hinglish summaries, key points, primary code example & AI prompts | `src/data/lessons.ts` topics |
| 8 | `lesson_assets` | Typed supplemental assets per section (`extra_example`, `practice_mcq`, `quick_note`, `interview_qa`) | `src/data/lessons.ts` tabs |
| 9 | `user_lesson_progress` | Per-user topic completion, bookmark, last opened tab, and personal study notes | Learn & Lesson client state |

### Domain C — Practice Tests & Live Coding Assessment (4 Tables)
| # | Table Name | Purpose | Replaces |
|---|---|---|---|
| 10 | `practice_tests` | Test catalog (`js-basics-test-1`, `test-objects-arrays`, etc.), category, duration, rules, weak-area link | `src/data/practiceTestsCatalog.ts` |
| 11 | `practice_questions` | Questions (`mcq`, `multiple-select`, `output`, `fill-blank`, `coding`, `interview-qa`) + `code_challenge` JSONB | `PracticeQuestion[]` |
| 12 | `practice_test_attempts` | Timed attempt lifecycle (`in-progress`, `completed`), attempt number, timer remaining, score, accuracy, counts | `practiceStorage.ts` attempts/results |
| 13 | `practice_attempt_answers` | Per-question saved answer, `coding_passed`, `code_run_meta`, `status` (`correct`/`incorrect`/`skipped`), `earned_marks` | `answers` & `questionResults` |

### Domain D — Interview Preparation & Coding Practice (4 Tables)
| # | Table Name | Purpose | Replaces |
|---|---|---|---|
| 14 | `interview_topics` | Selectable setup topics per subject & preparation area (`interview-questions`, `coding-practice`, `system-design`, `mock-interview`) | `src/data/interviewSetup.ts` |
| 15 | `interview_questions` | Question bank + model answers + runnable `code_challenge` JSONB for Coding Practice challenges | `src/data/interviewQuestionsBank.ts` |
| 16 | `interview_sessions` | Configured interview sessions (`status`, `difficulty`, `selected_topic_ids`, `remaining_seconds`, summary totals) | `interviewSessionStorage.ts` |
| 17 | `interview_session_responses` | Per-question user answer/code, `confidence` (`confident`/`need-revision`), `marked_for_revision`, `code_tests_passed` | `answers` & `assessments` |

### Domain E — Quick Revision & Weak Area Practice (4 Tables)
| # | Table Name | Purpose | Replaces |
|---|---|---|---|
| 18 | `revision_topics` | Quick revision guides (`overview`, `key_points`, `in_short`, `key_concepts`, `examples`, `interview_qas`, `flashcards`) | `src/data/revisionTopicsContent.ts` |
| 19 | `user_revision_progress` | Per-user revised state, bookmark, completed tabs, mastered flashcards, practiced Q&As, personal notes | `revisionStorage.ts` topic state |
| 20 | `weak_area_questions` | Targeted MCQs for weak topics (`async-javascript`, `closures`, `higher-order-functions`) | `src/data/revisionWeakAreas.ts` |
| 21 | `user_weak_area_attempts` | Per-user weak area answers, revision bookmarks, and improvement plan checklist state | `revisionStorage.ts` weak-area state |

### Domain F — Gamification & Achievements (2 Tables)
| # | Table Name | Purpose | Replaces |
|---|---|---|---|
| 22 | `achievements` | Badge catalog (`code`, `title`, `description`, `icon`, `tone`, `rule_meta`) | Profile & Progress badges |
| 23 | `user_achievements` | Unlocked badges per user with `unlocked_at` timestamp | Static `unlocked: boolean` flags |

### Analytics SQL Views (3 Read-Optimized Views)
| # | View Name | Feeds Screen | What It Computes |
|---|---|---|---|
| V1 | `v_user_test_history` | `/progress/history` | Unified timeline combining `practice_test_attempts` + `interview_sessions` with date filters, type (`mock`/`topic`/`interview`), scores, and counts |
| V2 | `v_user_topic_performance` | `/progress`, `/progress/history`, `/revision/weak-areas` | Aggregates accuracy % per topic from `practice_attempt_answers` + `interview_session_responses` to auto-identify Weak Areas (< 60%) |
| V3 | `v_user_dashboard_summary` | `/dashboard`, `/profile`, `/progress` | Single-query KPI rollup (topics completed, tests taken/passed, average score, current streak, weekly goal progress) |

---

## 5. Entity-Relationship Diagram (ERD)

```mermaid
erDiagram
    AUTH_USERS ||--|| PROFILES : "1:1 (trigger)"
    PROFILES ||--|| USER_SETTINGS : "has"
    PROFILES ||--o{ USER_NOTIFICATIONS : "receives"
    PROFILES ||--o{ USER_ACTIVITY_LOGS : "generates"
    PROFILES ||--o{ USER_ACHIEVEMENTS : "unlocks"
    ACHIEVEMENTS ||--o{ USER_ACHIEVEMENTS : "awarded_as"

    SUBJECTS ||--o{ CURRICULUM_SECTIONS : "contains"
    CURRICULUM_SECTIONS ||--o{ LESSON_TOPICS : "has_topics"
    CURRICULUM_SECTIONS ||--o{ LESSON_ASSETS : "has_assets"
    PROFILES ||--o{ USER_LESSON_PROGRESS : "tracks"
    LESSON_TOPICS ||--o{ USER_LESSON_PROGRESS : "tracked_by"

    SUBJECTS ||--o{ PRACTICE_TESTS : "has_tests"
    PRACTICE_TESTS ||--o{ PRACTICE_QUESTIONS : "includes"
    PROFILES ||--o{ PRACTICE_TEST_ATTEMPTS : "takes"
    PRACTICE_TESTS ||--o{ PRACTICE_TEST_ATTEMPTS : "attempted_in"
    PRACTICE_TEST_ATTEMPTS ||--o{ PRACTICE_ATTEMPT_ANSWERS : "contains"
    PRACTICE_QUESTIONS ||--o{ PRACTICE_ATTEMPT_ANSWERS : "answered_by"

    SUBJECTS ||--o{ INTERVIEW_TOPICS : "defines"
    SUBJECTS ||--o{ INTERVIEW_QUESTIONS : "has_bank"
    INTERVIEW_TOPICS ||--o{ INTERVIEW_QUESTIONS : "categorizes"
    PROFILES ||--o{ INTERVIEW_SESSIONS : "starts"
    SUBJECTS ||--o{ INTERVIEW_SESSIONS : "focuses_on"
    INTERVIEW_SESSIONS ||--o{ INTERVIEW_SESSION_RESPONSES : "records"
    INTERVIEW_QUESTIONS ||--o{ INTERVIEW_SESSION_RESPONSES : "answered_in"

    SUBJECTS ||--o{ REVISION_TOPICS : "summarizes"
    PROFILES ||--o{ USER_REVISION_PROGRESS : "revises"
    REVISION_TOPICS ||--o{ USER_REVISION_PROGRESS : "progress_for"
    REVISION_TOPICS ||--o{ WEAK_AREA_QUESTIONS : "drills"
    PROFILES ||--o{ USER_WEAK_AREA_ATTEMPTS : "practices"
    WEAK_AREA_QUESTIONS ||--o{ USER_WEAK_AREA_ATTEMPTS : "attempted_in"
```

---

## 6. Detailed Schema & Relations Breakdown

> Full executable SQL with all `CHECK` constraints, `ENUM` types, defaults, and triggers is in [`docs/database/supabase_schema.sql`](./supabase_schema.sql).

### Domain A — Identity, Profile & Preferences

1. **`profiles`**
   - `id uuid PK` → FK `auth.users(id) ON DELETE CASCADE`
   - `email text NOT NULL UNIQUE`
   - `full_name text NOT NULL`
   - `avatar_initial char(1) NOT NULL`
   - `avatar_url text`
   - `role app_role NOT NULL DEFAULT 'learner'` (`learner | admin`)
   - `user_type profile_user_type NOT NULL DEFAULT 'student-fresher'` (`student-fresher | working-professional | trainee-intern`)
   - `preparation_goal text NOT NULL DEFAULT 'Frontend Developer Interviews'`
   - `experience_label text NOT NULL DEFAULT '0–1 Years'`
   - `active_subject_id uuid` → FK `subjects(id) ON DELETE SET NULL`
   - `current_streak_days integer NOT NULL DEFAULT 0`
   - `longest_streak_days integer NOT NULL DEFAULT 0`
   - `last_active_date date`
   - `created_at`, `updated_at timestamptz`

2. **`user_settings`**
   - `user_id uuid PK` → FK `profiles(id) ON DELETE CASCADE`
   - `theme_preference theme_pref NOT NULL DEFAULT 'system'` (`light | dark | system`)
   - `language study_language NOT NULL DEFAULT 'english'` (`english | hinglish`)
   - `date_format date_format_pref NOT NULL DEFAULT 'dd-mmm-yyyy'`
   - `study_reminders boolean NOT NULL DEFAULT true`
   - `learning_tips_updates boolean NOT NULL DEFAULT true`
   - `test_performance_alerts boolean NOT NULL DEFAULT true`
   - `email_digest digest_frequency NOT NULL DEFAULT 'weekly'` (`daily | weekly | off`)
   - `reminder_window reminder_window_pref NOT NULL DEFAULT 'evening'` (`morning | evening | night`)
   - `difficulty_level difficulty_level NOT NULL DEFAULT 'beginner'` (`beginner | intermediate | advanced`)
   - `daily_goal_minutes smallint NOT NULL DEFAULT 30 CHECK (daily_goal_minutes IN (15, 30, 45, 60))`
   - `hinglish_code_hints boolean NOT NULL DEFAULT true`
   - `auto_bookmark_weak_topics boolean NOT NULL DEFAULT true`
   - `activity_visibility text NOT NULL DEFAULT 'private'`
   - `remember_device_session boolean NOT NULL DEFAULT true`
   - `updated_at timestamptz`

3. **`user_notifications`**
   - `id uuid PK`, `user_id uuid NOT NULL` → FK `profiles(id) ON DELETE CASCADE`
   - `title text NOT NULL`, `description text NOT NULL`, `category text NOT NULL DEFAULT 'general'`
   - `action_url text`, `is_read boolean NOT NULL DEFAULT false`, `read_at timestamptz`
   - `created_at timestamptz`

4. **`user_activity_logs`**
   - `id uuid PK`, `user_id uuid NOT NULL` → FK `profiles(id) ON DELETE CASCADE`
   - `activity_type activity_event_type NOT NULL` (`lesson_completed | test_completed | interview_completed | revision_completed | weak_area_practiced`)
   - `entity_id uuid`, `title text NOT NULL`, `score_percent smallint`, `duration_seconds integer NOT NULL DEFAULT 0`
   - `activity_date date NOT NULL DEFAULT CURRENT_DATE`
   - `created_at timestamptz`

### Domain B — Curriculum & Learn Engine

5. **`subjects`**
   - `id uuid PK`, `slug text NOT NULL UNIQUE` (`javascript`, `react`, `nodejs`, `sql`, etc.)
   - `name text NOT NULL`, `short_code text NOT NULL` (`JS`, `TS`, `SQL`), `icon_key text NOT NULL`
   - `description_en text NOT NULL`, `description_hinglish text NOT NULL`
   - `is_available boolean NOT NULL DEFAULT false`, `is_primary boolean NOT NULL DEFAULT false`, `sort_order smallint NOT NULL DEFAULT 0`

6. **`curriculum_sections`**
   - `id uuid PK`, `subject_id uuid NOT NULL` → FK `subjects(id) ON DELETE CASCADE`
   - `slug text NOT NULL`, `level difficulty_level NOT NULL`
   - `section_order smallint NOT NULL`, `title text NOT NULL`
   - `description_en text NOT NULL`, `description_hinglish text NOT NULL`
   - `estimated_minutes smallint NOT NULL DEFAULT 15`
   - `suggested_prompts_en text[]`, `suggested_prompts_hinglish text[]`
   - `UNIQUE (subject_id, level, slug)`

7. **`lesson_topics`**
   - `id uuid PK`, `section_id uuid NOT NULL` → FK `curriculum_sections(id) ON DELETE CASCADE`
   - `slug text NOT NULL`, `topic_order smallint NOT NULL`, `title text NOT NULL`
   - `short_description text NOT NULL`, `summary_en text NOT NULL`, `summary_hinglish text NOT NULL`
   - `key_points_en jsonb NOT NULL DEFAULT '[]'`, `key_points_hinglish jsonb NOT NULL DEFAULT '[]'`
   - `primary_example jsonb NOT NULL` (`{title, language, code, output, explanation, hinglishExplanation}`)
   - `ai_suggestions text[] NOT NULL DEFAULT '{}'`, `search_vector tsvector GENERATED ALWAYS`
   - `UNIQUE (section_id, slug)`

8. **`lesson_assets`**
   - `id uuid PK`, `section_id uuid NOT NULL` → FK `curriculum_sections(id) ON DELETE CASCADE`
   - `asset_type lesson_asset_type NOT NULL` (`extra_example | practice_mcq | quick_note | interview_qa`)
   - `sort_order smallint NOT NULL DEFAULT 0`, `payload jsonb NOT NULL`

9. **`user_lesson_progress`**
   - `id uuid PK`, `user_id uuid NOT NULL` → FK `profiles(id) ON DELETE CASCADE`
   - `topic_id uuid NOT NULL` → FK `lesson_topics(id) ON DELETE CASCADE`
   - `section_id uuid NOT NULL` → FK `curriculum_sections(id) ON DELETE CASCADE` *(denormalized for fast section-level % rollup)*
   - `is_completed boolean NOT NULL DEFAULT false`, `completed_at timestamptz`
   - `is_bookmarked boolean NOT NULL DEFAULT false`, `last_tab text NOT NULL DEFAULT 'learn'`
   - `personal_notes text NOT NULL DEFAULT ''`, `updated_at timestamptz`
   - `UNIQUE (user_id, topic_id)`

### Domain C — Practice Tests & Live Coding Assessment

10. **`practice_tests`**
    - `id uuid PK`, `subject_id uuid NOT NULL` → FK `subjects(id) ON DELETE RESTRICT`
    - `slug text NOT NULL UNIQUE` (`js-basics-test-1`, `test-objects-arrays`, etc.)
    - `aliases text[] NOT NULL DEFAULT '{}'`
    - `title text NOT NULL`, `short_title text NOT NULL`, `subtitle text NOT NULL`, `description text NOT NULL`
    - `category practice_category NOT NULL` (`topic-wise | full-length | interview`)
    - `difficulty difficulty_level NOT NULL DEFAULT 'beginner'`
    - `duration_minutes smallint NOT NULL`, `question_types_label text NOT NULL`
    - `topics_covered text[] NOT NULL`, `instructions text[] NOT NULL`, `important_rules text[] NOT NULL`
    - `weak_area_target_test_id uuid` → self-FK `practice_tests(id) ON DELETE SET NULL`
    - `is_published boolean NOT NULL DEFAULT true`, `sort_order smallint NOT NULL DEFAULT 0`

11. **`practice_questions`**
    - `id uuid PK`, `test_id uuid NOT NULL` → FK `practice_tests(id) ON DELETE CASCADE`
    - `question_order smallint NOT NULL`, `question_type practice_question_type NOT NULL` (`mcq | multiple-select | output | fill-blank | coding | interview-qa`)
    - `topic_label text NOT NULL`, `marks smallint NOT NULL DEFAULT 2`
    - `prompt text NOT NULL`, `code_snippet text`, `code_language text DEFAULT 'javascript'`
    - `options jsonb` (`[{id, label, text}]`), `correct_option_ids text[]`, `accepted_answers text[]`
    - `expected_keywords text[]`, `code_challenge jsonb` (`{starterCode, hint, testCases}`)
    - `correct_answer_display text NOT NULL`, `explanation text NOT NULL`
    - `UNIQUE (test_id, question_order)`

12. **`practice_test_attempts`**
    - `id uuid PK`, `user_id uuid NOT NULL` → FK `profiles(id) ON DELETE CASCADE`
    - `test_id uuid NOT NULL` → FK `practice_tests(id) ON DELETE RESTRICT`
    - `attempt_number integer NOT NULL`, `status attempt_status NOT NULL DEFAULT 'in-progress'` (`in-progress | completed | abandoned`)
    - `current_question_index smallint NOT NULL DEFAULT 0`, `remaining_seconds integer NOT NULL`
    - `time_taken_seconds integer NOT NULL DEFAULT 0`
    - `total_questions smallint NOT NULL`, `total_marks smallint NOT NULL`, `scored_marks smallint NOT NULL DEFAULT 0`
    - `score_percent smallint`, `correct_count smallint NOT NULL DEFAULT 0`, `incorrect_count smallint NOT NULL DEFAULT 0`, `skipped_count smallint NOT NULL DEFAULT 0`
    - `started_at timestamptz NOT NULL DEFAULT now()`, `submitted_at timestamptz`, `updated_at timestamptz`
    - `UNIQUE (user_id, test_id, attempt_number)`

13. **`practice_attempt_answers`**
    - `id uuid PK`, `attempt_id uuid NOT NULL` → FK `practice_test_attempts(id) ON DELETE CASCADE`
    - `user_id uuid NOT NULL` → FK `profiles(id) ON DELETE CASCADE` *(enables fast direct RLS without joins)*
    - `question_id uuid NOT NULL` → FK `practice_questions(id) ON DELETE RESTRICT`
    - `topic_label text NOT NULL` *(denormalized for fast topic accuracy analytics)*
    - `answer_payload jsonb` *(string or string[] of option IDs or code text)*
    - `coding_passed boolean` *(true/false when verified in browser Web Worker sandbox)*
    - `code_run_meta jsonb` (`{passedCount, totalTests, durationMs, lastError}`)
    - `eval_status answer_eval_status NOT NULL DEFAULT 'skipped'` (`correct | incorrect | skipped`)
    - `earned_marks smallint NOT NULL DEFAULT 0`, `updated_at timestamptz`
    - `UNIQUE (attempt_id, question_id)`

### Domain D — Interview Preparation & Coding Practice

14. **`interview_topics`**
    - `id uuid PK`, `subject_id uuid NOT NULL` → FK `subjects(id) ON DELETE CASCADE`
    - `area_id preparation_area NOT NULL` (`interview-questions | coding-practice | system-design | mock-interview`)
    - `slug text NOT NULL`, `label text NOT NULL`, `base_questions smallint NOT NULL DEFAULT 3`, `sort_order smallint NOT NULL DEFAULT 0`
    - `UNIQUE (subject_id, area_id, slug)`

15. **`interview_questions`**
    - `id uuid PK`, `subject_id uuid NOT NULL` → FK `subjects(id) ON DELETE CASCADE`
    - `interview_topic_id uuid NOT NULL` → FK `interview_topics(id) ON DELETE CASCADE`
    - `area_id preparation_area NOT NULL`, `difficulty difficulty_level NOT NULL`
    - `type_label text NOT NULL`, `question_text text NOT NULL`
    - `model_answer jsonb NOT NULL` (`{simpleAnswer, detailedExplanation, codeExample, codeLanguage, keyPoints}`)
    - `code_challenge jsonb` *(populated for `coding-practice` challenges: `{starterCode, hint, testCases}`)*
    - `search_vector tsvector GENERATED ALWAYS`

16. **`interview_sessions`**
    - `id uuid PK`, `session_slug text NOT NULL` (`javascript-questions-1`, `javascript-coding-1`, etc.)
    - `user_id uuid NOT NULL` → FK `profiles(id) ON DELETE CASCADE`
    - `subject_id uuid NOT NULL` → FK `subjects(id) ON DELETE RESTRICT`
    - `area_id preparation_area NOT NULL`, `difficulty difficulty_level NOT NULL`
    - `selected_topic_ids uuid[] NOT NULL`, `question_ids uuid[] NOT NULL`
    - `status attempt_status NOT NULL DEFAULT 'in-progress'`
    - `current_question_index smallint NOT NULL DEFAULT 0`, `estimated_minutes smallint NOT NULL`, `remaining_seconds integer NOT NULL`
    - `total_questions smallint NOT NULL`, `reviewed_count smallint NOT NULL DEFAULT 0`, `confident_count smallint NOT NULL DEFAULT 0`, `need_revision_count smallint NOT NULL DEFAULT 0`, `marked_revision_count smallint NOT NULL DEFAULT 0`
    - `score_percent smallint` *(computed from confident / total for unified `/progress/history`)*
    - `started_at timestamptz NOT NULL DEFAULT now()`, `completed_at timestamptz`, `updated_at timestamptz`

17. **`interview_session_responses`**
    - `id uuid PK`, `session_id uuid NOT NULL` → FK `interview_sessions(id) ON DELETE CASCADE`
    - `user_id uuid NOT NULL` → FK `profiles(id) ON DELETE CASCADE`
    - `question_id uuid NOT NULL` → FK `interview_questions(id) ON DELETE RESTRICT`
    - `topic_label text NOT NULL`, `is_visited boolean NOT NULL DEFAULT false`
    - `answer_text text NOT NULL DEFAULT ''`
    - `confidence confidence_level` (`confident | need-revision`)
    - `marked_for_revision boolean NOT NULL DEFAULT false`
    - `code_tests_passed boolean`, `code_run_meta jsonb`, `updated_at timestamptz`
    - `UNIQUE (session_id, question_id)`

### Domain E — Quick Revision & Weak Area Practice

18. **`revision_topics`**
    - `id uuid PK`, `subject_id uuid NOT NULL` → FK `subjects(id) ON DELETE CASCADE`
    - `slug text NOT NULL UNIQUE` (`javascript-basics`, `async-javascript`, etc.)
    - `topic_order smallint NOT NULL`, `title text NOT NULL`, `subtitle text NOT NULL`
    - `icon_key text NOT NULL`, `tone text NOT NULL`, `estimated_minutes smallint NOT NULL DEFAULT 8`
    - `overview text NOT NULL`, `key_points text[] NOT NULL`, `in_short text NOT NULL`
    - `key_concepts jsonb NOT NULL`, `examples jsonb NOT NULL`, `interview_qas jsonb NOT NULL`, `flashcards jsonb NOT NULL`
    - `related_topic_slugs text[] NOT NULL DEFAULT '{}'`, `search_vector tsvector GENERATED ALWAYS`

19. **`user_revision_progress`**
    - `id uuid PK`, `user_id uuid NOT NULL` → FK `profiles(id) ON DELETE CASCADE`
    - `revision_topic_id uuid NOT NULL` → FK `revision_topics(id) ON DELETE CASCADE`
    - `status revision_status NOT NULL DEFAULT 'not-started'` (`revised | in-progress | need-focus | not-started`)
    - `is_bookmarked boolean NOT NULL DEFAULT false`
    - `completed_tabs text[] NOT NULL DEFAULT '{}'`, `mastered_flashcard_ids text[] NOT NULL DEFAULT '{}'`, `practiced_qa_ids text[] NOT NULL DEFAULT '{}'`
    - `personal_notes text NOT NULL DEFAULT ''`, `revised_at timestamptz`, `updated_at timestamptz`
    - `UNIQUE (user_id, revision_topic_id)`

20. **`weak_area_questions`**
    - `id uuid PK`, `revision_topic_id uuid NOT NULL` → FK `revision_topics(id) ON DELETE CASCADE`
    - `weak_topic_slug text NOT NULL`, `question_order smallint NOT NULL`
    - `question_text text NOT NULL`, `code_snippet text`, `options jsonb NOT NULL`
    - `correct_option_id text NOT NULL`, `explanation text NOT NULL`

21. **`user_weak_area_attempts`**
    - `id uuid PK`, `user_id uuid NOT NULL` → FK `profiles(id) ON DELETE CASCADE`
    - `question_id uuid NOT NULL` → FK `weak_area_questions(id) ON DELETE CASCADE`
    - `selected_option_id text NOT NULL`, `is_correct boolean NOT NULL`
    - `marked_for_revision boolean NOT NULL DEFAULT false`, `answered_at timestamptz NOT NULL DEFAULT now()`
    - `UNIQUE (user_id, question_id)`

### Domain F — Gamification & Achievements

22. **`achievements`**
    - `id uuid PK`, `code text NOT NULL UNIQUE` (`first-test`, `streak-7`, `js-master`), `title text NOT NULL`, `description text NOT NULL`, `icon text NOT NULL`, `tone text NOT NULL`, `rule_meta jsonb NOT NULL DEFAULT '{}'`

23. **`user_achievements`**
    - `user_id uuid NOT NULL` → FK `profiles(id) ON DELETE CASCADE`
    - `achievement_id uuid NOT NULL` → FK `achievements(id) ON DELETE CASCADE`
    - `unlocked_at timestamptz NOT NULL DEFAULT now()`
    - `PRIMARY KEY (user_id, achievement_id)`

---

## 7. Indexing & Compound Indexing Strategy

> **Rule of Thumb:** Every foreign key used in joins/filters gets an index. Compound (composite) indexes always place **equality filters first**, followed by **range / sort columns (`DESC`)** — avoiding full table scans as user attempts grow into millions of rows.

| Table | Index Name | Columns & Type | Type | Exact Query It Accelerates |
|---|---|---|---|---|
| `user_notifications` | `idx_notifications_user_unread` | `(user_id, created_at DESC) WHERE is_read = false` | **Partial Compound** | Header bell badge count & unread dropdown list |
| `user_activity_logs` | `idx_activity_user_date` | `(user_id, activity_date DESC)` | **Compound** | Dashboard streak calculation & Profile recent activity feed |
| `curriculum_sections` | `idx_sections_subject_level_order` | `(subject_id, level, section_order)` | **Compound** | `/learn` curriculum list ordered by section number |
| `lesson_topics` | `idx_lesson_topics_section_order` | `(section_id, topic_order)` | **Compound** | Lesson sidebar & Next/Prev topic navigation |
| `lesson_topics` | `idx_lesson_topics_fts` | `USING GIN (search_vector)` | **GIN (FTS)** | Global Header search bar across lessons |
| `user_lesson_progress` | `idx_lesson_prog_user_section` | `(user_id, section_id, is_completed)` | **Compound** | Fast per-section completion % on `/learn` and `/dashboard` |
| `practice_tests` | `idx_practice_tests_cat_pub` | `(subject_id, category, sort_order) WHERE is_published = true` | **Partial Compound** | `/practice` category tabs (`topic-wise`, `full-length`, `interview`) |
| `practice_questions` | `idx_practice_q_test_order` | `(test_id, question_order)` | **Unique Compound** | Loading ordered questions for `/practice/[testId]?view=attempt` |
| `practice_test_attempts` | `idx_practice_attempts_user_hist` | `(user_id, status, submitted_at DESC)` | **Compound** | `/progress/history` date-filtered history, pagination & trend chart |
| `practice_test_attempts` | `idx_practice_attempts_active` | `(user_id, test_id) WHERE status = 'in-progress'` | **Partial Unique** | Guarantees max 1 active in-progress attempt per user per test + instant Resume lookup |
| `practice_attempt_answers` | `idx_practice_ans_user_topic` | `(user_id, topic_label, eval_status)` | **Compound** | Topic-wise accuracy % & auto weak-area detection |
| `interview_questions` | `idx_interview_q_area_topic_diff` | `(subject_id, area_id, interview_topic_id, difficulty)` | **Compound** | Selecting session questions during `/interview/[sessionId]?view=setup` |
| `interview_questions` | `idx_interview_q_fts` | `USING GIN (search_vector)` | **GIN (FTS)** | Global Header search bar across interview & coding questions |
| `interview_sessions` | `idx_interview_sess_user_hist` | `(user_id, status, completed_at DESC)` | **Compound** | `/progress/history` (`Interview` filter) & Continue Preparation card |
| `interview_session_responses` | `idx_interview_resp_user_rev` | `(user_id, marked_for_revision) WHERE marked_for_revision = true` | **Partial Compound** | Fast lookup of bookmarked interview questions for Revision |
| `interview_session_responses` | `idx_interview_resp_user_topic` | `(user_id, topic_label, confidence)` | **Compound** | Interview topic performance bars & Topics to Revise |
| `revision_topics` | `idx_revision_topics_fts` | `USING GIN (search_vector)` | **GIN (FTS)** | Global Header search across revision guides |
| `user_revision_progress` | `idx_rev_prog_user_status` | `(user_id, status)` | **Compound** | `/revision` stats (`Revised`, `Need Focus`, progress %) |
| `user_weak_area_attempts` | `idx_weak_att_user_correct` | `(user_id, is_correct, answered_at DESC)` | **Compound** | `/revision/weak-areas` overall score & accuracy stats |

---

## 8. Row Level Security (RLS) & Access Matrix

| Table Group | `anon` (Logged Out) | `authenticated` (`learner`) | `admin` (`profiles.role = 'admin'`) |
|---|---|---|---|
| **Catalog Tables** (`subjects`, `curriculum_sections`, `lesson_topics`, `lesson_assets`, `practice_tests`, `practice_questions`, `interview_topics`, `interview_questions`, `revision_topics`, `weak_area_questions`, `achievements`) | Read-only (for public landing previews if needed, or restrict to authenticated) | `SELECT` only (published rows) | Full `SELECT / INSERT / UPDATE / DELETE` |
| **User Tables** (`profiles`, `user_settings`, `user_notifications`, `user_activity_logs`, `user_lesson_progress`, `practice_test_attempts`, `practice_attempt_answers`, `interview_sessions`, `interview_session_responses`, `user_revision_progress`, `user_weak_area_attempts`, `user_achievements`) | **Blocked (0 rows)** | `SELECT / INSERT / UPDATE / DELETE` **ONLY where `auth.uid() = user_id`** | Read-only analytics / support override via service role |
| **Security Safeguard on `profiles`** | Blocked | Can update own profile fields EXCEPT `role` (enforced via column trigger / RLS `WITH CHECK`) | Full access |

---

## 9. Core End-to-End Flow Diagrams

### Flow 1: Authentication, Auto-Profile Bootstrap & Route Protection

```mermaid
sequenceDiagram
    actor User
    participant Browser as Next.js Client
    participant Proxy as src/proxy.ts (Auth Guard)
    participant SupaAuth as Supabase Auth
    participant DB as PostgreSQL (Trigger + RLS)

    User->>Browser: Submits Signup / Login
    Browser->>SupaAuth: signUp() or signInWithPassword()
    SupaAuth-->>DB: INSERT auth.users (on signup)
    DB-->>DB: Trigger handle_new_user()\ncreates profiles + user_settings
    SupaAuth-->>Browser: Sets HttpOnly SSR Session Cookies
    Browser->>Proxy: Navigate to /dashboard
    Proxy->>SupaAuth: supabase.auth.getUser()
    SupaAuth-->>Proxy: Verified User JWT
    Proxy-->>Browser: Allow /dashboard (200 OK)

    Note over User,Proxy: If logged-in user visits /login or /signup
    User->>Proxy: GET /login
    Proxy-->>User: 307 Redirect → /dashboard

    Note over User,Proxy: Logout from AppHeader Profile Dropdown
    User->>Browser: Click Logout
    Browser->>SupaAuth: supabase.auth.signOut()
    SupaAuth-->>Browser: Clears Session Cookies
    Browser->>Browser: router.replace('/login')
```

### Flow 2: Practice Test & Live In-Browser Coding Submission

```mermaid
sequenceDiagram
    actor Learner
    participant UI as /practice/[testId]?view=attempt
    participant Worker as Web Worker JS Sandbox
    participant API as Next.js Route Handler
    participant DB as Supabase PostgreSQL (RLS + RPC)

    Learner->>UI: Click "Start Test"
    UI->>DB: INSERT practice_test_attempts (status = 'in-progress')
    DB-->>UI: attempt_id + questions

    loop Every Answer / Code Edit
        Learner->>UI: Selects MCQ or Edits Coding Question
        opt Coding Question ("Run & Check")
            UI->>Worker: Run JS + Automated Test Cases (2s timeout)
            Worker-->>UI: Console Output + Pass/Fail Results
        end
        UI->>DB: UPSERT practice_attempt_answers\n(answer_payload, coding_passed, code_run_meta)
    end

    Learner->>UI: Click "Submit Test"
    UI->>API: POST /api/practice/submit { attemptId }
    API->>DB: RPC submit_practice_attempt(attempt_id)
    Note over DB: Single Atomic Transaction:\n1. Grade all questions (trusting verified coding_passed or exact keys)\n2. Update attempt status='completed', score_percent, counts\n3. Insert user_activity_logs & update streak\n4. Unlock any eligible user_achievements
    DB-->>API: Final TestResult
    API-->>UI: 200 OK → Redirect to ?view=result
```

### Flow 3: Interview Coding Practice & Analytics Pipeline

```mermaid
flowchart LR
    Setup["/interview/[sessionId]?view=setup\nSelect Area, Difficulty & Topics"]
    CreateSess["INSERT interview_sessions\nSelect matching interview_questions"]
    Session["/interview/[sessionId]?view=session\nAnswer Q&A or Run JS in Web Worker"]
    SaveResp["UPSERT interview_session_responses\n(answer_text, confidence, marked_for_revision, code_tests_passed)"]
    Finish["Finish Preparation\nUPDATE status='completed', summary counts"]
    Result["/interview/[sessionId]?view=result\nTopic Performance + Topics to Revise"]
    Views["SQL Analytics Views\nv_user_test_history\nv_user_topic_performance\nv_user_dashboard_summary"]
    Consumers["Live Pages\n/dashboard · /progress · /progress/history · /revision/weak-areas"]

    Setup --> CreateSess --> Session
    Session --> SaveResp --> Session
    Session --> Finish --> Result
    Finish --> Views --> Consumers
```

---

## 10. Phased Implementation Roadmap (Zero-Regression Strategy)

Because the app already cleanly separates `/src/services/*Service.ts` from React UI components, execute the backend integration in **4 clean phases**:

1. **Phase 1 — Database & Auth Foundation**
   - Run [`docs/database/supabase_schema.sql`](./supabase_schema.sql) in Supabase SQL Editor.
   - Install `@supabase/supabase-js` and `@supabase/ssr`.
   - Swap `src/lib/authSession.ts` + `src/proxy.ts` + `AuthProvider.tsx` to Supabase Auth (keeping exact redirect & logout behavior).
   - Wire `/profile` and `/settings` to `profiles` and `user_settings`.

2. **Phase 2 — Curriculum Seeding & Learn Engine**
   - Write one idempotent seed script (`scripts/seed-supabase.ts`) that pushes `src/data/*.ts` into the 11 catalog tables (`subjects`, `curriculum_sections`, `lesson_topics`, `lesson_assets`, `practice_tests`, `practice_questions`, `interview_topics`, `interview_questions`, `revision_topics`, `weak_area_questions`, `achievements`).
   - Switch `learnService.ts` and `lessonService.ts` to query Supabase + persist `user_lesson_progress`.

3. **Phase 3 — Interactive Practice, Interview & Revision Persistence**
   - Replace `practiceStorage.ts`, `interviewSessionStorage.ts`, and `revisionStorage.ts` (`localStorage`) with Supabase CRUD + the atomic `submit_practice_attempt` RPC.
   - Persist live Web Worker code execution results (`coding_passed`, `code_tests_passed`, `code_run_meta`).

4. **Phase 4 — Live Analytics, Notifications & Global Search**
   - Point `dashboardService.ts`, `progressService.ts`, and `/progress/history` to `v_user_dashboard_summary`, `v_user_test_history`, and `v_user_topic_performance`.
   - Wire Global Header Search (`AppHeader`) to PostgreSQL Full-Text Search (`search_vector` GIN indexes) across `lesson_topics`, `interview_questions`, and `revision_topics`.
