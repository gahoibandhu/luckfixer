create table if not exists analytics_events (id bigint generated always as identity primary key, name text not null, created_at timestamptz not null default now());
create index if not exists analytics_events_at on analytics_events (created_at);
alter table analytics_events enable row level security;
create table if not exists account_deletions (user_id uuid primary key, email text, requested_at timestamptz not null default now(), purge_after date not null default (current_date + 365));
alter table account_deletions enable row level security;
create or replace function log_event() returns trigger language plpgsql security definer set search_path = public as $$
begin
  begin
    if tg_argv[0] <> 'chat_sent' or to_jsonb(new)->>'role' = 'user' then insert into analytics_events(name) values (tg_argv[0]); end if;
  exception when others then null;  -- counting must never block the real insert
  end;
  return new;
end $$;
do $$ declare r record; begin
  for r in select * from (values ('user_profiles','signup'),('saved_kundlis','kundli_created'),('chat_messages','chat_sent'),('prashna_charts','prashna_asked'),('milan_chats','milan_chat')) v(t,e) loop
    if to_regclass('public.'||r.t) is not null then
      execute format('drop trigger if exists trg_event on %I', r.t);
      execute format('create trigger trg_event after insert on %I for each row execute function log_event(%L)', r.t, r.e);
    end if;
  end loop;
end $$;
create or replace function analytics_counts() returns table(name text, d7 bigint, d30 bigint) language sql as $$
  select name, count(*) filter (where created_at > now() - interval '7 days'), count(*) from analytics_events where created_at > now() - interval '30 days' group by name order by 3 desc $$;
revoke execute on function analytics_counts() from public, anon, authenticated;
grant execute on function analytics_counts() to service_role;
