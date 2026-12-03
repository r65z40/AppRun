-- Audit de sécurité (03/12).
-- 1. Un lecteur pouvait modifier sa date de fin de Premium (premium_until) ou sa date d'inscription :
--    un ancien abonné effaçait la date de fin et redevenait Premium pour toujours.
--    Ces deux dates ne bougent plus que par l'équipe (admin) ou le serveur (abonnements, sans identité de lecteur).
create or replace function public.guard_profile_dates() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is not null and not public.is_admin() then
    new.premium_until := old.premium_until;
    new.created_at := old.created_at;
  end if;
  return new;
end $$;
drop trigger if exists profiles_guard_dates on public.profiles;
create trigger profiles_guard_dates before update on public.profiles
for each row execute function public.guard_profile_dates();

-- 2. Un lecteur pouvait antidater son commentaire et passer ainsi la limite « 5 par minute ».
create or replace function public.comment_now() returns trigger
language plpgsql set search_path = public as $$
begin
  if auth.uid() is not null then new.created_at := now(); end if;
  return new;
end $$;
drop trigger if exists comments_now on public.comments;
create trigger comments_now before insert on public.comments
for each row execute function public.comment_now();

-- 3. Compteurs appelables sans compte : identifiant d'appareil de taille raisonnable, comme track et ad_hits.
create or replace function public.ping(d text) returns void
language sql security definer set search_path = public as $$
  insert into public.visits (device, user_id) select d, auth.uid() where char_length(coalesce(d, '')) between 8 and 64
  on conflict (day, device) do update set user_id = coalesce(excluded.user_id, public.visits.user_id);
$$;

create or replace function public.ab_join(t text, d text, v text) returns void
language sql security definer set search_path = public as $$
  insert into public.ab_seen (test, device, variant)
  select t, d, left(v, 10) where char_length(coalesce(d, '')) between 8 and 64
     and t = public.setting_json('AB_TEST')->>'id' and (public.setting_json('AB_TEST')->>'on')::boolean
  on conflict do nothing;
$$;

-- 4. Erreurs de l'app (appelables sans compte, jusqu'à 100 par heure) : effacées après 30 jours, avec le reste du ménage.
create or replace function public.purge_reading_events() returns int
language sql security definer set search_path = public as $$
  with d as (delete from public.reading_events where at < now() - make_interval(days => (public.algo_conf()->>'keep_days')::int) returning 1),
  v as (delete from public.visits where day < current_date - make_interval(months => public.setting_int('VISITS_KEEP_MONTHS', 12, 1, 120)) returning 1),
  e as (delete from public.audit_log where action = 'Erreur dans l''app' and at < now() - interval '30 days' returning 1)
  select ((select count(*) from d) + (select count(*) from v) + (select count(*) from e))::int;
$$;
revoke all on function public.purge_reading_events() from public, anon, authenticated;
