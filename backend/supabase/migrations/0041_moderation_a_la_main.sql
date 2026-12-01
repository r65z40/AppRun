-- Modération à la main (demande de fen, 01/12) : pas d'IA pour le moment, avertissements écrits par l'équipe,
-- commentaires coupés jusqu'à nouvel ordre, notes internes sur les membres.

-- 1. Plus d'IA : seulement le filtre de mots-clés. Réversible dans Réglages > « Mode de modération ».
insert into public.app_settings (key, value) values ('MODERATION', 'words')
on conflict (key) do update set value = 'words';

-- 2. Avertissements : un message précis, montré au membre à sa prochaine ouverture de l'app.
create table if not exists public.warnings (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  message text not null check (char_length(message) between 1 and 400),
  created_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  seen_at timestamptz
);
alter table public.warnings enable row level security;
grant select on public.warnings to authenticated;
drop policy if exists warnings_own on public.warnings;
create policy warnings_own on public.warnings for select using (user_id = auth.uid() or public.is_moderator());

create or replace function public.warn_user(uid uuid, msg text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_moderator() then raise exception 'Réservé à l''équipe'; end if;
  if coalesce(trim(msg), '') = '' then raise exception 'Écrivez le message de l''avertissement'; end if;
  insert into public.warnings (user_id, message, created_by) values (uid, left(trim(msg), 400), auth.uid());
  insert into public.audit_log (actor, action, target, detail)
  select auth.uid(), 'Avertissement envoyé', coalesce(pseudo, 'lecteur sans pseudo'), left(trim(msg), 400) from public.profiles where id = uid;
end $$;
revoke all on function public.warn_user(uuid, text) from public, anon;
grant execute on function public.warn_user(uuid, text) to authenticated;

-- Le membre a lu l'avertissement (bouton OK dans l'app).
create or replace function public.warning_seen(wid uuid) returns void
language sql security definer set search_path = public as $$
  update public.warnings set seen_at = now() where id = wid and user_id = auth.uid() and seen_at is null;
$$;
revoke all on function public.warning_seen(uuid) from public, anon;
grant execute on function public.warning_seen(uuid) to authenticated;

-- 3. Couper les commentaires jusqu'à nouvel ordre : une suspension sans limite (days = -1).
create or replace function public.suspend_user(uid uuid, days int, reason text default null) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_moderator() then raise exception 'Réservé à l''équipe'; end if;
  if days <> 0 and exists (select 1 from public.profiles where id = uid and role <> 'reader') then
    raise exception 'Retirez d''abord cette personne de l''équipe';
  end if;
  perform set_config('titre.reason', coalesce(nullif(trim(reason), ''), ''), true);
  update public.profiles
     set suspended_until = case when days < 0 then 'infinity'::timestamptz
                                when days > 0 then now() + make_interval(days => least(days, 365)) end,
         ban_reason = case when days <> 0 then nullif(trim(reason), '') end
   where id = uid;
end $$;

create or replace function public.guard_muted() returns trigger
language plpgsql security definer set search_path = public as $$
declare p public.profiles;
begin
  select * into p from public.profiles where id = new.user_id;
  if p.banned or p.suspended_until = 'infinity' then raise exception 'Votre compte ne peut plus commenter'; end if;
  if p.suspended_until > now() then
    raise exception 'Votre compte est suspendu jusqu''au %', to_char(p.suspended_until at time zone 'Europe/Paris', 'DD/MM à HH24"h"MI');
  end if;
  return new;
end $$;

-- 4. Notes internes sur un membre : visibles seulement par l'équipe, jamais par le membre.
create table if not exists public.member_notes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  note text not null check (char_length(note) between 1 and 1000),
  author uuid default auth.uid() references public.profiles (id) on delete set null,
  created_at timestamptz not null default now()
);
alter table public.member_notes enable row level security;
grant select, insert, delete on public.member_notes to authenticated;
drop policy if exists member_notes_staff on public.member_notes;
create policy member_notes_staff on public.member_notes for all using (public.is_moderator()) with check (public.is_moderator());
