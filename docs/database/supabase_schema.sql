-- =============================================================================
-- Easy Interview Preparation — Production Supabase (PostgreSQL 15+) Schema
-- =============================================================================
-- Includes:
--   1. Extensions & Custom ENUM Types
--   2. 23 Core Tables across 6 Domains
--   3. Single, Compound, Partial, Unique & Full-Text GIN Indexes
--   4. Triggers (updated_at, Auth User Bootstrap, Role Escalation Guard)
--   5. 3 Analytics Views (security_invoker = true for RLS enforcement)
--   6. Row Level Security (RLS) Policies for all 23 Tables
-- =============================================================================

-- -----------------------------------------------------------------------------
-- 1. EXTENSIONS
-- -----------------------------------------------------------------------------
create extension if not exists "pgcrypto";
create extension if not exists "pg_trgm";

-- -----------------------------------------------------------------------------
-- 2. ENUM TYPES
-- -----------------------------------------------------------------------------
create type public.app_role as enum ('learner', 'admin');
create type public.profile_user_type as enum ('student-fresher', 'working-professional', 'trainee-intern');
create type public.study_language as enum ('english', 'hinglish');
create type public.difficulty_level as enum ('beginner', 'intermediate', 'advanced');
create type public.theme_pref as enum ('light', 'dark', 'system');
create type public.date_format_pref as enum ('dd-mmm-yyyy', 'mm-dd-yyyy', 'yyyy-mm-dd');
create type public.digest_frequency as enum ('daily', 'weekly', 'off');
create type public.reminder_window_pref as enum ('morning', 'evening', 'night');
create type public.lesson_asset_type as enum ('extra_example', 'practice_mcq', 'quick_note', 'interview_qa');
create type public.practice_category as enum ('topic-wise', 'full-length', 'interview');
create type public.practice_question_type as enum ('mcq', 'multiple-select', 'output', 'fill-blank', 'coding', 'interview-qa');
create type public.attempt_status as enum ('in-progress', 'completed', 'abandoned');
create type public.answer_eval_status as enum ('correct', 'incorrect', 'skipped');
create type public.preparation_area as enum ('interview-questions', 'coding-practice', 'system-design', 'mock-interview');
create type public.confidence_level as enum ('confident', 'need-revision');
create type public.revision_status as enum ('revised', 'in-progress', 'need-focus', 'not-started');
create type public.activity_event_type as enum (
  'lesson_completed',
  'test_completed',
  'interview_completed',
  'revision_completed',
  'weak_area_practiced'
);

-- -----------------------------------------------------------------------------
-- 3. SHARED TRIGGER FUNCTIONS
-- -----------------------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- -----------------------------------------------------------------------------
-- 4. DOMAIN B (BASE CATALOG): SUBJECTS (declared early for FK references)
-- -----------------------------------------------------------------------------
create table public.subjects (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  short_code text not null,
  icon_key text not null,
  description_en text not null,
  description_hinglish text not null,
  is_available boolean not null default false,
  is_primary boolean not null default false,
  sort_order smallint not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- -----------------------------------------------------------------------------
-- 5. DOMAIN A: IDENTITY, PROFILE, SETTINGS, NOTIFICATIONS & ACTIVITY
-- -----------------------------------------------------------------------------
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  full_name text not null,
  avatar_initial char(1) not null default 'U',
  avatar_url text,
  role public.app_role not null default 'learner',
  user_type public.profile_user_type not null default 'student-fresher',
  preparation_goal text not null default 'Frontend Developer Interviews',
  experience_label text not null default '0-1 Years',
  active_subject_id uuid references public.subjects(id) on delete set null,
  current_streak_days integer not null default 0 check (current_streak_days >= 0),
  longest_streak_days integer not null default 0 check (longest_streak_days >= 0),
  last_active_date date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.user_settings (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  theme_preference public.theme_pref not null default 'system',
  language public.study_language not null default 'english',
  date_format public.date_format_pref not null default 'dd-mmm-yyyy',
  study_reminders boolean not null default true,
  learning_tips_updates boolean not null default true,
  test_performance_alerts boolean not null default true,
  email_digest public.digest_frequency not null default 'weekly',
  reminder_window public.reminder_window_pref not null default 'evening',
  difficulty_level public.difficulty_level not null default 'beginner',
  daily_goal_minutes smallint not null default 30 check (daily_goal_minutes in (15, 30, 45, 60)),
  hinglish_code_hints boolean not null default true,
  auto_bookmark_weak_topics boolean not null default true,
  activity_visibility text not null default 'private' check (activity_visibility in ('private')),
  remember_device_session boolean not null default true,
  updated_at timestamptz not null default now()
);

create table public.user_notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  description text not null,
  category text not null default 'general',
  action_url text,
  is_read boolean not null default false,
  read_at timestamptz,
  created_at timestamptz not null default now()
);

create table public.user_activity_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  activity_type public.activity_event_type not null,
  entity_id uuid,
  title text not null,
  score_percent smallint check (score_percent between 0 and 100),
  duration_seconds integer not null default 0 check (duration_seconds >= 0),
  activity_date date not null default current_date,
  created_at timestamptz not null default now()
);

-- -----------------------------------------------------------------------------
-- 6. DOMAIN B: CURRICULUM & LEARN ENGINE
-- -----------------------------------------------------------------------------
create table public.curriculum_sections (
  id uuid primary key default gen_random_uuid(),
  subject_id uuid not null references public.subjects(id) on delete cascade,
  slug text not null,
  level public.difficulty_level not null default 'beginner',
  section_order smallint not null,
  title text not null,
  description_en text not null,
  description_hinglish text not null,
  estimated_minutes smallint not null default 15 check (estimated_minutes > 0),
  suggested_prompts_en text[] not null default '{}',
  suggested_prompts_hinglish text[] not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (subject_id, level, slug),
  unique (subject_id, level, section_order)
);

create table public.lesson_topics (
  id uuid primary key default gen_random_uuid(),
  section_id uuid not null references public.curriculum_sections(id) on delete cascade,
  slug text not null,
  topic_order smallint not null,
  title text not null,
  short_description text not null,
  summary_en text not null,
  summary_hinglish text not null,
  key_points_en jsonb not null default '[]'::jsonb,
  key_points_hinglish jsonb not null default '[]'::jsonb,
  primary_example jsonb not null,
  ai_suggestions text[] not null default '{}',
  search_vector tsvector generated always as (
    setweight(to_tsvector('english', coalesce(title, '')), 'A') ||
    setweight(to_tsvector('english', coalesce(short_description, '') || ' ' || coalesce(summary_en, '')), 'B')
  ) stored,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (section_id, slug),
  unique (section_id, topic_order)
);

create table public.lesson_assets (
  id uuid primary key default gen_random_uuid(),
  section_id uuid not null references public.curriculum_sections(id) on delete cascade,
  asset_type public.lesson_asset_type not null,
  sort_order smallint not null default 0,
  payload jsonb not null,
  created_at timestamptz not null default now()
);

create table public.user_lesson_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  topic_id uuid not null references public.lesson_topics(id) on delete cascade,
  section_id uuid not null references public.curriculum_sections(id) on delete cascade,
  is_completed boolean not null default false,
  completed_at timestamptz,
  is_bookmarked boolean not null default false,
  last_tab text not null default 'learn' check (last_tab in ('learn', 'examples', 'practice', 'notes', 'qa', 'ask-ai')),
  personal_notes text not null default '',
  updated_at timestamptz not null default now(),
  unique (user_id, topic_id)
);

-- -----------------------------------------------------------------------------
-- 7. DOMAIN C: PRACTICE TESTS & LIVE CODING ASSESSMENT
-- -----------------------------------------------------------------------------
create table public.practice_tests (
  id uuid primary key default gen_random_uuid(),
  subject_id uuid not null references public.subjects(id) on delete restrict,
  slug text not null unique,
  aliases text[] not null default '{}',
  title text not null,
  short_title text not null,
  subtitle text not null,
  description text not null,
  category public.practice_category not null,
  difficulty public.difficulty_level not null default 'beginner',
  duration_minutes smallint not null check (duration_minutes > 0),
  question_types_label text not null,
  topics_covered text[] not null default '{}',
  instructions text[] not null default '{}',
  important_rules text[] not null default '{}',
  weak_area_target_test_id uuid references public.practice_tests(id) on delete set null,
  is_published boolean not null default true,
  sort_order smallint not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.practice_questions (
  id uuid primary key default gen_random_uuid(),
  test_id uuid not null references public.practice_tests(id) on delete cascade,
  question_order smallint not null,
  question_type public.practice_question_type not null,
  topic_label text not null,
  marks smallint not null default 2 check (marks > 0),
  prompt text not null,
  code_snippet text,
  code_language text default 'javascript',
  options jsonb,
  correct_option_ids text[],
  accepted_answers text[],
  expected_keywords text[],
  code_challenge jsonb,
  correct_answer_display text not null,
  explanation text not null,
  created_at timestamptz not null default now(),
  unique (test_id, question_order)
);

create table public.practice_test_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  test_id uuid not null references public.practice_tests(id) on delete restrict,
  attempt_number integer not null check (attempt_number > 0),
  status public.attempt_status not null default 'in-progress',
  current_question_index smallint not null default 0 check (current_question_index >= 0),
  remaining_seconds integer not null check (remaining_seconds >= 0),
  time_taken_seconds integer not null default 0 check (time_taken_seconds >= 0),
  total_questions smallint not null check (total_questions > 0),
  total_marks smallint not null check (total_marks > 0),
  scored_marks smallint not null default 0 check (scored_marks >= 0),
  score_percent smallint check (score_percent between 0 and 100),
  correct_count smallint not null default 0 check (correct_count >= 0),
  incorrect_count smallint not null default 0 check (incorrect_count >= 0),
  skipped_count smallint not null default 0 check (skipped_count >= 0),
  started_at timestamptz not null default now(),
  submitted_at timestamptz,
  updated_at timestamptz not null default now(),
  unique (user_id, test_id, attempt_number)
);

create table public.practice_attempt_answers (
  id uuid primary key default gen_random_uuid(),
  attempt_id uuid not null references public.practice_test_attempts(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  question_id uuid not null references public.practice_questions(id) on delete restrict,
  topic_label text not null,
  answer_payload jsonb,
  coding_passed boolean,
  code_run_meta jsonb,
  eval_status public.answer_eval_status not null default 'skipped',
  earned_marks smallint not null default 0 check (earned_marks >= 0),
  updated_at timestamptz not null default now(),
  unique (attempt_id, question_id)
);

-- -----------------------------------------------------------------------------
-- 8. DOMAIN D: INTERVIEW PREPARATION & CODING PRACTICE
-- -----------------------------------------------------------------------------
create table public.interview_topics (
  id uuid primary key default gen_random_uuid(),
  subject_id uuid not null references public.subjects(id) on delete cascade,
  area_id public.preparation_area not null,
  slug text not null,
  label text not null,
  base_questions smallint not null default 3 check (base_questions > 0),
  sort_order smallint not null default 0,
  unique (subject_id, area_id, slug)
);

create table public.interview_questions (
  id uuid primary key default gen_random_uuid(),
  subject_id uuid not null references public.subjects(id) on delete cascade,
  interview_topic_id uuid not null references public.interview_topics(id) on delete cascade,
  area_id public.preparation_area not null,
  difficulty public.difficulty_level not null,
  type_label text not null,
  question_text text not null,
  model_answer jsonb not null,
  code_challenge jsonb,
  search_vector tsvector generated always as (
    setweight(to_tsvector('english', coalesce(question_text, '')), 'A') ||
    setweight(to_tsvector('english', coalesce(type_label, '')), 'B')
  ) stored,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.interview_sessions (
  id uuid primary key default gen_random_uuid(),
  session_slug text not null,
  user_id uuid not null references public.profiles(id) on delete cascade,
  subject_id uuid not null references public.subjects(id) on delete restrict,
  area_id public.preparation_area not null,
  difficulty public.difficulty_level not null,
  selected_topic_ids uuid[] not null default '{}',
  question_ids uuid[] not null default '{}',
  status public.attempt_status not null default 'in-progress',
  current_question_index smallint not null default 0 check (current_question_index >= 0),
  estimated_minutes smallint not null check (estimated_minutes > 0),
  remaining_seconds integer not null check (remaining_seconds >= 0),
  total_questions smallint not null check (total_questions > 0),
  reviewed_count smallint not null default 0 check (reviewed_count >= 0),
  confident_count smallint not null default 0 check (confident_count >= 0),
  need_revision_count smallint not null default 0 check (need_revision_count >= 0),
  marked_revision_count smallint not null default 0 check (marked_revision_count >= 0),
  score_percent smallint check (score_percent between 0 and 100),
  started_at timestamptz not null default now(),
  completed_at timestamptz,
  updated_at timestamptz not null default now()
);

create table public.interview_session_responses (
  id uuid primary key default gen_random_uuid(),
  session_id uuid not null references public.interview_sessions(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  question_id uuid not null references public.interview_questions(id) on delete restrict,
  topic_label text not null,
  is_visited boolean not null default false,
  answer_text text not null default '',
  confidence public.confidence_level,
  marked_for_revision boolean not null default false,
  code_tests_passed boolean,
  code_run_meta jsonb,
  updated_at timestamptz not null default now(),
  unique (session_id, question_id)
);

-- -----------------------------------------------------------------------------
-- 9. DOMAIN E: QUICK REVISION & WEAK AREA PRACTICE
-- -----------------------------------------------------------------------------
create table public.revision_topics (
  id uuid primary key default gen_random_uuid(),
  subject_id uuid not null references public.subjects(id) on delete cascade,
  slug text not null unique,
  topic_order smallint not null,
  title text not null,
  subtitle text not null,
  icon_key text not null,
  tone text not null default 'brand',
  estimated_minutes smallint not null default 8 check (estimated_minutes > 0),
  overview text not null,
  key_points text[] not null default '{}',
  in_short text not null,
  key_concepts jsonb not null default '[]'::jsonb,
  examples jsonb not null default '[]'::jsonb,
  interview_qas jsonb not null default '[]'::jsonb,
  flashcards jsonb not null default '[]'::jsonb,
  related_topic_slugs text[] not null default '{}',
  search_vector tsvector generated always as (
    setweight(to_tsvector('english', coalesce(title, '')), 'A') ||
    setweight(to_tsvector('english', coalesce(subtitle, '') || ' ' || coalesce(overview, '')), 'B')
  ) stored,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (subject_id, topic_order)
);

create table public.user_revision_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  revision_topic_id uuid not null references public.revision_topics(id) on delete cascade,
  status public.revision_status not null default 'not-started',
  is_bookmarked boolean not null default false,
  completed_tabs text[] not null default '{}',
  mastered_flashcard_ids text[] not null default '{}',
  practiced_qa_ids text[] not null default '{}',
  personal_notes text not null default '',
  revised_at timestamptz,
  updated_at timestamptz not null default now(),
  unique (user_id, revision_topic_id)
);

create table public.weak_area_questions (
  id uuid primary key default gen_random_uuid(),
  revision_topic_id uuid not null references public.revision_topics(id) on delete cascade,
  weak_topic_slug text not null,
  question_order smallint not null,
  question_text text not null,
  code_snippet text,
  options jsonb not null,
  correct_option_id text not null,
  explanation text not null,
  created_at timestamptz not null default now(),
  unique (weak_topic_slug, question_order)
);

create table public.user_weak_area_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  question_id uuid not null references public.weak_area_questions(id) on delete cascade,
  selected_option_id text not null,
  is_correct boolean not null,
  marked_for_revision boolean not null default false,
  answered_at timestamptz not null default now(),
  unique (user_id, question_id)
);

-- -----------------------------------------------------------------------------
-- 10. DOMAIN F: GAMIFICATION & ACHIEVEMENTS
-- -----------------------------------------------------------------------------
create table public.achievements (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  title text not null,
  description text not null,
  icon text not null,
  tone text not null default 'brand',
  rule_meta jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table public.user_achievements (
  user_id uuid not null references public.profiles(id) on delete cascade,
  achievement_id uuid not null references public.achievements(id) on delete cascade,
  unlocked_at timestamptz not null default now(),
  primary key (user_id, achievement_id)
);

-- -----------------------------------------------------------------------------
-- 11. INDEXES & COMPOUND INDEXES
-- -----------------------------------------------------------------------------
-- Domain A
create index idx_notifications_user_unread
  on public.user_notifications (user_id, created_at desc)
  where is_read = false;

create index idx_activity_user_date
  on public.user_activity_logs (user_id, activity_date desc);

-- Domain B
create index idx_sections_subject_level_order
  on public.curriculum_sections (subject_id, level, section_order);

create index idx_lesson_topics_section_order
  on public.lesson_topics (section_id, topic_order);

create index idx_lesson_topics_fts
  on public.lesson_topics using gin (search_vector);

create index idx_lesson_assets_section_type
  on public.lesson_assets (section_id, asset_type, sort_order);

create index idx_lesson_prog_user_section
  on public.user_lesson_progress (user_id, section_id, is_completed);

-- Domain C
create index idx_practice_tests_cat_pub
  on public.practice_tests (subject_id, category, sort_order)
  where is_published = true;

create index idx_practice_attempts_user_hist
  on public.practice_test_attempts (user_id, status, submitted_at desc);

create unique index idx_practice_attempts_active
  on public.practice_test_attempts (user_id, test_id)
  where status = 'in-progress';

create index idx_practice_ans_attempt
  on public.practice_attempt_answers (attempt_id);

create index idx_practice_ans_user_topic
  on public.practice_attempt_answers (user_id, topic_label, eval_status);

-- Domain D
create index idx_interview_q_area_topic_diff
  on public.interview_questions (subject_id, area_id, interview_topic_id, difficulty);

create index idx_interview_q_fts
  on public.interview_questions using gin (search_vector);

create index idx_interview_sess_user_hist
  on public.interview_sessions (user_id, status, completed_at desc);

create index idx_interview_sess_user_slug
  on public.interview_sessions (user_id, session_slug, updated_at desc);

create index idx_interview_resp_user_rev
  on public.interview_session_responses (user_id, marked_for_revision)
  where marked_for_revision = true;

create index idx_interview_resp_user_topic
  on public.interview_session_responses (user_id, topic_label, confidence);

-- Domain E
create index idx_revision_topics_fts
  on public.revision_topics using gin (search_vector);

create index idx_rev_prog_user_status
  on public.user_revision_progress (user_id, status);

create index idx_weak_q_topic_order
  on public.weak_area_questions (revision_topic_id, question_order);

create index idx_weak_att_user_correct
  on public.user_weak_area_attempts (user_id, is_correct, answered_at desc);

-- -----------------------------------------------------------------------------
-- 12. UPDATED_AT & AUTH LIFECYCLE TRIGGERS
-- -----------------------------------------------------------------------------
create trigger trg_subjects_updated_at before update on public.subjects for each row execute function public.set_updated_at();
create trigger trg_profiles_updated_at before update on public.profiles for each row execute function public.set_updated_at();
create trigger trg_user_settings_updated_at before update on public.user_settings for each row execute function public.set_updated_at();
create trigger trg_sections_updated_at before update on public.curriculum_sections for each row execute function public.set_updated_at();
create trigger trg_lesson_topics_updated_at before update on public.lesson_topics for each row execute function public.set_updated_at();
create trigger trg_user_lesson_progress_updated_at before update on public.user_lesson_progress for each row execute function public.set_updated_at();
create trigger trg_practice_tests_updated_at before update on public.practice_tests for each row execute function public.set_updated_at();
create trigger trg_practice_attempts_updated_at before update on public.practice_test_attempts for each row execute function public.set_updated_at();
create trigger trg_practice_answers_updated_at before update on public.practice_attempt_answers for each row execute function public.set_updated_at();
create trigger trg_interview_questions_updated_at before update on public.interview_questions for each row execute function public.set_updated_at();
create trigger trg_interview_sessions_updated_at before update on public.interview_sessions for each row execute function public.set_updated_at();
create trigger trg_interview_responses_updated_at before update on public.interview_session_responses for each row execute function public.set_updated_at();
create trigger trg_revision_topics_updated_at before update on public.revision_topics for each row execute function public.set_updated_at();
create trigger trg_user_revision_progress_updated_at before update on public.user_revision_progress for each row execute function public.set_updated_at();

-- Prevent learners from escalating their own role column on profiles
create or replace function public.prevent_role_escalation()
returns trigger
language plpgsql
as $$
begin
  if new.role is distinct from old.role and auth.role() = 'authenticated' then
    raise exception 'Role modification is restricted to administrators.';
  end if;
  return new;
end;
$$;

create trigger trg_profiles_guard_role
  before update on public.profiles
  for each row execute function public.prevent_role_escalation();

-- Automatically bootstrap profiles + user_settings on Supabase Auth signup
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  v_name text;
begin
  v_name := coalesce(
    nullif(trim(new.raw_user_meta_data ->> 'full_name'), ''),
    split_part(coalesce(new.email, 'Learner'), '@', 1)
  );

  insert into public.profiles (id, email, full_name, avatar_initial)
  values (
    new.id,
    coalesce(new.email, ''),
    v_name,
    upper(substr(v_name, 1, 1))
  )
  on conflict (id) do nothing;

  insert into public.user_settings (user_id)
  values (new.id)
  on conflict (user_id) do nothing;

  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- -----------------------------------------------------------------------------
-- 13. ANALYTICS SQL VIEWS (security_invoker = true enforces caller RLS)
-- -----------------------------------------------------------------------------

-- V1: Unified Test & Interview History (/progress/history)
create or replace view public.v_user_test_history
with (security_invoker = true)
as
select
  a.id,
  a.user_id,
  t.title,
  s.name as topic,
  s.short_code as subject_code,
  case
    when t.category = 'full-length' then 'mock'
    when t.category = 'interview' then 'interview'
    else 'topic'
  end as history_type,
  coalesce(a.submitted_at, a.updated_at) as event_at,
  a.score_percent,
  a.status,
  a.correct_count as correct_answers,
  a.incorrect_count as wrong_answers,
  a.skipped_count as unattempted_answers,
  'practice'::text as target_route_type,
  t.slug as target_slug
from public.practice_test_attempts a
join public.practice_tests t on t.id = a.test_id
join public.subjects s on s.id = t.subject_id

union all

select
  i.id,
  i.user_id,
  s.name || ' – ' || initcap(replace(i.area_id::text, '-', ' ')) as title,
  s.name as topic,
  s.short_code as subject_code,
  'interview'::text as history_type,
  coalesce(i.completed_at, i.updated_at) as event_at,
  i.score_percent,
  i.status,
  i.confident_count as correct_answers,
  i.need_revision_count as wrong_answers,
  greatest(0, i.total_questions - i.reviewed_count) as unattempted_answers,
  'interview'::text as target_route_type,
  i.session_slug as target_slug
from public.interview_sessions i
join public.subjects s on s.id = i.subject_id;

-- V2: Topic-Wise Accuracy & Weak Area Detection (/progress, /revision/weak-areas)
create or replace view public.v_user_topic_performance
with (security_invoker = true)
as
select
  ans.user_id,
  ans.topic_label as topic,
  count(*)::integer as total_answered,
  count(*) filter (where ans.eval_status = 'correct')::integer as correct_count,
  round(
    (count(*) filter (where ans.eval_status = 'correct')::numeric / nullif(count(*), 0)) * 100
  )::smallint as accuracy_percent
from public.practice_attempt_answers ans
join public.practice_test_attempts att on att.id = ans.attempt_id
where att.status = 'completed'
group by ans.user_id, ans.topic_label;

-- V3: Dashboard & Profile KPI Rollup (/dashboard, /profile, /progress)
create or replace view public.v_user_dashboard_summary
with (security_invoker = true)
as
select
  p.id as user_id,
  p.current_streak_days,
  p.longest_streak_days,
  coalesce(lp.topics_completed, 0)::integer as topics_completed,
  coalesce(pt.tests_attempted, 0)::integer as tests_attempted,
  coalesce(pt.tests_completed, 0)::integer as tests_completed,
  coalesce(pt.tests_passed, 0)::integer as tests_passed,
  coalesce(pt.avg_score_percent, 0)::smallint as avg_score_percent,
  coalesce(ur.unread_notifications, 0)::integer as unread_notifications
from public.profiles p
left join (
  select user_id, count(*) filter (where is_completed) as topics_completed
  from public.user_lesson_progress
  group by user_id
) lp on lp.user_id = p.id
left join (
  select
    user_id,
    count(*) as tests_attempted,
    count(*) filter (where status = 'completed') as tests_completed,
    count(*) filter (where status = 'completed' and coalesce(score_percent, 0) >= 60) as tests_passed,
    round(avg(score_percent) filter (where status = 'completed')) as avg_score_percent
  from public.practice_test_attempts
  group by user_id
) pt on pt.user_id = p.id
left join (
  select user_id, count(*) as unread_notifications
  from public.user_notifications
  where is_read = false
  group by user_id
) ur on ur.user_id = p.id;

-- -----------------------------------------------------------------------------
-- 14. ROW LEVEL SECURITY (RLS) POLICIES
-- -----------------------------------------------------------------------------
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

-- Enable RLS on all 23 tables
alter table public.subjects enable row level security;
alter table public.profiles enable row level security;
alter table public.user_settings enable row level security;
alter table public.user_notifications enable row level security;
alter table public.user_activity_logs enable row level security;
alter table public.curriculum_sections enable row level security;
alter table public.lesson_topics enable row level security;
alter table public.lesson_assets enable row level security;
alter table public.user_lesson_progress enable row level security;
alter table public.practice_tests enable row level security;
alter table public.practice_questions enable row level security;
alter table public.practice_test_attempts enable row level security;
alter table public.practice_attempt_answers enable row level security;
alter table public.interview_topics enable row level security;
alter table public.interview_questions enable row level security;
alter table public.interview_sessions enable row level security;
alter table public.interview_session_responses enable row level security;
alter table public.revision_topics enable row level security;
alter table public.user_revision_progress enable row level security;
alter table public.weak_area_questions enable row level security;
alter table public.user_weak_area_attempts enable row level security;
alter table public.achievements enable row level security;
alter table public.user_achievements enable row level security;

-- Catalog Tables: Authenticated Read, Admin Write
create policy "subjects_read" on public.subjects for select to authenticated, anon using (true);
create policy "subjects_admin_write" on public.subjects for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "sections_read" on public.curriculum_sections for select to authenticated using (true);
create policy "sections_admin_write" on public.curriculum_sections for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "lesson_topics_read" on public.lesson_topics for select to authenticated using (true);
create policy "lesson_topics_admin_write" on public.lesson_topics for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "lesson_assets_read" on public.lesson_assets for select to authenticated using (true);
create policy "lesson_assets_admin_write" on public.lesson_assets for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "practice_tests_read" on public.practice_tests for select to authenticated using (is_published = true or public.is_admin());
create policy "practice_tests_admin_write" on public.practice_tests for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "practice_questions_read" on public.practice_questions for select to authenticated using (true);
create policy "practice_questions_admin_write" on public.practice_questions for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "interview_topics_read" on public.interview_topics for select to authenticated using (true);
create policy "interview_topics_admin_write" on public.interview_topics for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "interview_questions_read" on public.interview_questions for select to authenticated using (true);
create policy "interview_questions_admin_write" on public.interview_questions for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "revision_topics_read" on public.revision_topics for select to authenticated using (true);
create policy "revision_topics_admin_write" on public.revision_topics for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "weak_area_questions_read" on public.weak_area_questions for select to authenticated using (true);
create policy "weak_area_questions_admin_write" on public.weak_area_questions for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "achievements_read" on public.achievements for select to authenticated using (true);
create policy "achievements_admin_write" on public.achievements for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- User-Owned Tables: Strict Owner-Only CRUD (auth.uid() = user_id)
create policy "profiles_owner_select" on public.profiles for select to authenticated using (auth.uid() = id or public.is_admin());
create policy "profiles_owner_update" on public.profiles for update to authenticated using (auth.uid() = id) with check (auth.uid() = id);

create policy "user_settings_owner_all" on public.user_settings for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "user_notifications_owner_all" on public.user_notifications for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "user_activity_logs_owner_all" on public.user_activity_logs for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "user_lesson_progress_owner_all" on public.user_lesson_progress for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "practice_attempts_owner_all" on public.practice_test_attempts for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "practice_answers_owner_all" on public.practice_attempt_answers for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "interview_sessions_owner_all" on public.interview_sessions for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "interview_responses_owner_all" on public.interview_session_responses for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "user_revision_progress_owner_all" on public.user_revision_progress for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "user_weak_attempts_owner_all" on public.user_weak_area_attempts for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "user_achievements_owner_select" on public.user_achievements for select to authenticated using (auth.uid() = user_id);
