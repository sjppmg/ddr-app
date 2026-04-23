-- DDR Gentle Soul Beauty - Initial Schema

-- Applicants table
create table if not exists applicants (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  age integer not null,
  contact text not null,
  instagram_handle text,
  job_title text not null,
  motivation_text text not null,
  problem_text text not null,
  consent_privacy boolean not null default false,
  status text not null default 'submitted' check (status in ('submitted', 'reviewing', 'selected', 'rejected')),
  created_at timestamptz default now()
);

-- Participants (selected applicants)
create table if not exists participants (
  id uuid default gen_random_uuid() primary key,
  applicant_id uuid references applicants(id) on delete set null,
  display_name text not null,
  token text unique not null,
  cohort_label text default '1기',
  invited_at timestamptz,
  selected_at timestamptz default now(),
  day1_completed_at timestamptz,
  day2_completed_at timestamptz,
  day3_completed_at timestamptz
);

-- Day1 individual question answers
create table if not exists day1_answers (
  id uuid default gen_random_uuid() primary key,
  participant_id uuid references participants(id) on delete cascade,
  question_code text not null,
  answer_value integer not null check (answer_value between 1 and 5),
  created_at timestamptz default now(),
  unique(participant_id, question_code)
);

-- Day1 computed scores
create table if not exists day1_scores (
  id uuid default gen_random_uuid() primary key,
  participant_id uuid references participants(id) on delete cascade unique,
  self_image_distortion_score numeric(4,2),
  external_validation_score numeric(4,2),
  avoidance_score numeric(4,2),
  self_discrepancy_score numeric(4,2),
  consumption_motive_score numeric(4,2),
  summary_text text,
  raw_json jsonb,
  created_at timestamptz default now()
);

-- Day2 external assessment by operator
create table if not exists day2_assessments (
  id uuid default gen_random_uuid() primary key,
  participant_id uuid references participants(id) on delete cascade unique,
  body_type text,
  face_impression_keywords text[],
  color_tone text,
  contrast_level text,
  first_impression_votes jsonb,
  gait_notes text,
  shoulder_neck_notes text,
  free_notes text,
  created_at timestamptz default now()
);

-- Day3 integrated style solution
create table if not exists day3_solutions (
  id uuid default gen_random_uuid() primary key,
  participant_id uuid references participants(id) on delete cascade unique,
  identity_statement text,
  style_direction text,
  recommended_hair text,
  recommended_makeup text,
  recommended_silhouette text,
  avoid_rules text,
  shopping_rules text,
  community_goal text,
  before_image_url text,
  after_image_url text,
  created_at timestamptz default now()
);

-- Final reports
create table if not exists reports (
  id uuid default gen_random_uuid() primary key,
  participant_id uuid references participants(id) on delete cascade unique,
  report_status text default 'draft' check (report_status in ('draft', 'reviewed', 'published')),
  report_markdown text,
  report_pdf_url text,
  created_at timestamptz default now()
);

-- Community posts
create table if not exists community_posts (
  id uuid default gen_random_uuid() primary key,
  participant_id uuid references participants(id) on delete set null,
  title text not null,
  body text not null,
  visibility text default 'private' check (visibility in ('private', 'approved_public')),
  created_at timestamptz default now()
);

-- Admin notes
create table if not exists admin_notes (
  id uuid default gen_random_uuid() primary key,
  participant_id uuid references participants(id) on delete cascade,
  note_type text,
  note_body text,
  created_at timestamptz default now()
);

-- RLS: disable public access to sensitive tables
alter table applicants enable row level security;
alter table participants enable row level security;
alter table day1_answers enable row level security;
alter table day1_scores enable row level security;
alter table day2_assessments enable row level security;
alter table day3_solutions enable row level security;
alter table reports enable row level security;
alter table community_posts enable row level security;
alter table admin_notes enable row level security;

-- Only service role can access all tables (server-side only)
-- No anon read/write on sensitive tables
create policy "No public access to applicants" on applicants for all to anon using (false);
create policy "No public access to participants" on participants for all to anon using (false);
create policy "No public access to day1_answers" on day1_answers for all to anon using (false);
create policy "No public access to day1_scores" on day1_scores for all to anon using (false);
create policy "No public access to day2_assessments" on day2_assessments for all to anon using (false);
create policy "No public access to day3_solutions" on day3_solutions for all to anon using (false);
create policy "No public access to reports" on reports for all to anon using (false);
create policy "No public access to admin_notes" on admin_notes for all to anon using (false);

-- Community posts: allow public to read approved posts
create policy "Public can read approved posts" on community_posts for select to anon using (visibility = 'approved_public');
