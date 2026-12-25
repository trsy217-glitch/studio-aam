-- studio-aam AI 기획실 스키마
-- Supabase SQL Editor에 그대로 붙여넣어 실행한다.

create table if not exists plan_sessions (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz default now(),
  updated_at timestamptz default now(),
  status text default 'in_progress',   -- in_progress | completed | abandoned
  stage int default 1,
  turn_count int default 0,
  slots jsonb default '{}'::jsonb,
  plan_markdown text,
  source text,
  user_agent text
);

create table if not exists plan_messages (
  id bigserial primary key,
  session_id uuid references plan_sessions(id) on delete cascade,
  role text,
  content text,
  created_at timestamptz default now()
);

create table if not exists leads (
  id uuid primary key default gen_random_uuid(),
  session_id uuid references plan_sessions(id),
  name text,
  phone text,
  email text,
  privacy_agreed boolean not null default false,
  agreed_at timestamptz,
  crm_stage text default '1차상담',
  memo text,
  created_at timestamptz default now()
);

create index if not exists idx_messages_session on plan_messages(session_id);
create index if not exists idx_leads_stage on leads(crm_stage);

-- 고객 상담 내용이다. 익명 키로는 아무것도 읽지 못하게 막는다.
-- 쓰기는 서버 라우트(service role)에서만 일어난다.
alter table plan_sessions enable row level security;
alter table plan_messages enable row level security;
alter table leads enable row level security;
-- 정책을 만들지 않으면 anon 키로는 읽기·쓰기 모두 차단된다. 의도된 상태다.

-- ── 웹 제작문의 상담 (문의 · 답변 + 관리자 모드) ──────────────
-- 고객이 홈 > 제작문의 상담(#inquiry) 탭에서 남기는 문의와 관리자 답변.
create table if not exists inquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz default now(),
  updated_at timestamptz default now(),
  name text not null,
  contact text not null,
  interests text default '',
  detail text not null,
  secret boolean not null default false,
  password_hash text,                       -- 비밀글일 때만: scrypt(salt:hash)
  status text not null default 'pending',   -- pending(답변 대기) | answered(답변 완료)
  answer text,
  answered_at timestamptz,
  ip_hash text,
  user_agent text
);

create index if not exists idx_inquiries_created on inquiries(created_at desc);
create index if not exists idx_inquiries_status on inquiries(status);

-- 고객 문의·연락처·비밀번호 해시다. anon 키로는 아무것도 읽지 못하게 막는다.
-- 읽기·쓰기는 전부 서버 라우트(app/api/inquiries/*, service role)에서만 일어난다.
alter table inquiries enable row level security;
-- 정책을 만들지 않으면 anon 키로는 읽기·쓰기 모두 차단된다. 의도된 상태다.
