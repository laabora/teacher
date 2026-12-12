-- ============================================================
-- منصة مدرس — مخطط قاعدة البيانات على Supabase
-- شغّله مرة واحدة في SQL Editor داخل مشروع المنصة.
-- ملاحظة: السياسات هنا مفتوحة للمفتاح العام (anon) لأن النموذج
-- تجريبي بدون تسجيل دخول مركزي. عند التسليم لمدرس حقيقي،
-- اقفل الجداول وربّطها بـ Supabase Auth.
-- ============================================================

create table if not exists teacher (
  id text primary key,
  name text,
  subject text,
  grade text,
  headline text,
  bio text,
  years int,
  phone text,
  password text,
  vodafone text,
  instapay text,
  whatsapp text
);

create table if not exists plans (
  id text primary key,
  name text,
  price int,
  days int,
  note text,
  position int
);

create table if not exists courses (
  id text primary key,
  title text,
  tag text,
  description text,
  quiz_id text,
  position int
);

create table if not exists lessons (
  id text primary key,
  course_id text,
  title text,
  minutes int,
  free boolean,
  video text,
  position int
);

create table if not exists quizzes (
  id text primary key,
  course_id text,
  title text,
  questions jsonb
);

create table if not exists students (
  id text primary key,
  name text,
  phone text unique,
  password text,
  grade text,
  plan_id text,
  status text,
  activated_at bigint,
  expires_at bigint,
  created_at bigint,
  last_seen bigint
);

create table if not exists progress (
  id text primary key,
  student_id text,
  lesson_id text,
  position int,
  completed boolean,
  updated_at bigint
);

create table if not exists attempts (
  id text primary key,
  student_id text,
  quiz_id text,
  score int,
  total int,
  at bigint
);

create table if not exists requests (
  id text primary key,
  student_id text,
  plan_id text,
  amount int,
  sender_name text,
  ref text,
  method text,
  at bigint,
  status text,
  decided_at bigint
);

-- فهارس للاستعلامات الشائعة
create index if not exists progress_student_idx on progress (student_id);
create index if not exists attempts_student_idx on attempts (student_id);
create index if not exists requests_status_idx on requests (status);
create index if not exists lessons_course_idx on lessons (course_id);

-- تفعيل RLS وسياسة مفتوحة للنموذج التجريبي
do $$
declare t text;
begin
  foreach t in array array['teacher','plans','courses','lessons','quizzes','students','progress','attempts','requests']
  loop
    execute format('alter table %I enable row level security', t);
    execute format('drop policy if exists demo_all on %I', t);
    execute format('create policy demo_all on %I for all using (true) with check (true)', t);
  end loop;
end $$;
