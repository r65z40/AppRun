-- Signaler un profil (le pseudo d'un lecteur), depuis sa fiche ouverte sous un de ses commentaires.
-- Même circuit que les commentaires : l'IA tranche au passage de la Dernière minute si elle est allumée (MODERATION),
-- sinon l'équipe décide dans Modération > Profils. Pas de remise à zéro automatique au 3e signalement :
-- un pseudo effacé ne se récupère pas, on laisse donc trancher l'IA ou l'équipe.
create table if not exists public.profile_reports (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid not null references public.profiles (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (profile_id, user_id)
);
alter table public.profile_reports enable row level security;
grant select, delete on public.profile_reports to authenticated;
drop policy if exists profile_reports_staff on public.profile_reports;
create policy profile_reports_staff on public.profile_reports for all using (public.is_moderator()) with check (public.is_moderator());

-- Le lecteur ne connaît que le commentaire (cid) : on retrouve l'auteur ici, sans exposer son identifiant.
create or replace function public.report_profile(cid uuid) returns void
language plpgsql security definer set search_path = public as $$
declare uid uuid;
begin
  if auth.uid() is null then raise exception 'Connectez-vous pour signaler un profil'; end if;
  if exists (select 1 from public.profiles where id = auth.uid() and (banned or suspended_until > now())) then
    raise exception 'Votre compte ne peut pas signaler pour le moment.';
  end if;
  select user_id into uid from public.comments where id = cid;
  if uid is null or uid = auth.uid() then return; end if;
  insert into public.profile_reports (profile_id, user_id) values (uid, auth.uid()) on conflict do nothing;
end $$;
revoke all on function public.report_profile(uuid) from public, anon;
grant execute on function public.report_profile(uuid) to authenticated;
