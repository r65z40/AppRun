-- Sécurité, suite (03/12) : les 4 choix laissés ouverts par l'audit, tranchés par fen.

-- 1. Éditions passées : en gratuit, la base ne donne plus que les infos des derniers jours.
--    Avant, seule l'app cachait les anciens jours : on pouvait les lire en interrogeant la base directement.
--    Gratuit = 7 derniers jours (récap de la semaine et frise récente), ou plus si « Éditions passées en gratuit » le dit.
create or replace function public.free_from() returns date
language plpgsql stable security definer set search_path = public as $$
declare n int;
begin
  if exists (select 1 from public.profiles where id = auth.uid()
             and (role <> 'reader' or (premium and (premium_until is null or premium_until > now())))) then
    return '-infinity';
  end if;
  begin n := (public.setting_json('APP_RULES')->>'past_days_free')::int; exception when others then n := null; end;
  return (now() at time zone 'Europe/Paris')::date - greatest(7, coalesce(n, 1));
end $$;
revoke all on function public.free_from() from public;
grant execute on function public.free_from() to anon, authenticated;

drop policy if exists articles_read on public.articles;
create policy articles_read on public.articles for select
  using ((status = 'published' and edition_date >= (select public.free_from())) or public.is_staff());

-- 2. Info offerte : le petit mot et le pseudo sont gardés par la base, plus écrits dans le lien.
--    Avant, n'importe qui pouvait fabriquer un lien « Un ami vous offre… » avec le texte de son choix.
create table if not exists public.gifts (
  id uuid primary key default gen_random_uuid(),
  article_id uuid not null references public.articles (id) on delete cascade,
  user_id uuid references public.profiles (id) on delete set null,
  mot text not null default '' check (char_length(mot) <= 200),
  created_at timestamptz not null default now()
);
alter table public.gifts enable row level security;
revoke all on public.gifts from anon, authenticated;
create index if not exists gifts_created on public.gifts (created_at);

create or replace function public.create_gift(aid uuid, mot text default '') returns uuid
language plpgsql security definer set search_path = public as $$
declare m text := left(trim(coalesce(mot, '')), 200); g uuid;
begin
  if public.has_insult(m) then raise exception 'Ce petit mot contient un mot interdit. Reformulez sans insulte.'; end if;
  if not exists (select 1 from public.articles where id = aid and status = 'published' and not coalesce(sensitive, false)) then
    raise exception 'Cette info ne peut pas être offerte.';
  end if;
  -- Contre les envois en masse : 30 par heure par compte, 500 par heure en tout sans compte.
  if (select count(*) from public.gifts where created_at > now() - interval '1 hour'
        and user_id is not distinct from auth.uid()) >= (case when auth.uid() is null then 500 else 30 end) then
    raise exception 'Doucement : réessayez dans un moment.';
  end if;
  insert into public.gifts (article_id, user_id, mot) values (aid, auth.uid(), m) returning id into g;
  return g;
end $$;
revoke all on function public.create_gift(uuid, text) from public;
grant execute on function public.create_gift(uuid, text) to anon, authenticated;

create or replace function public.gift(gid uuid) returns jsonb
language sql stable security definer set search_path = public as $$
  select jsonb_build_object('article_id', g.article_id, 'mot', g.mot, 'de', coalesce(p.pseudo, ''))
    from public.gifts g left join public.profiles p on p.id = g.user_id where g.id = gid;
$$;
revoke all on function public.gift(uuid) from public;
grant execute on function public.gift(uuid) to anon, authenticated;

-- 3. Alerte « Santé du jour » : l'app envoie aussi l'identifiant de l'appareil. Une erreur d'un appareil jamais vu
--    avant aujourd'hui reste au Journal, mais ne compte plus pour l'alerte e-mail (on ne peut plus la déclencher en masse).
create or replace function public.app_error(msg text, detail text default null, device text default null, d text default null) returns void
language plpgsql security definer set search_path = public as $$
begin
  -- Appelable sans compte : textes coupés et au plus 100 erreurs par heure, pour qu'on ne puisse pas remplir le journal.
  if (select count(*) from public.audit_log where action = 'Erreur dans l''app' and at > now() - interval '1 hour') >= 100 then return; end if;
  insert into public.audit_log (action, target, detail)
  values ('Erreur dans l''app',
          left(coalesce(device, ''), 80) || case when exists (select 1 from public.visits v where v.device = d and v.day < (now() at time zone 'Europe/Paris')::date)
            then '' else ' · appareil inconnu' end,
          left(coalesce(msg, '') || coalesce(E'\n' || detail, ''), 1500));
end $$;
drop function if exists public.app_error(text, text, text);
revoke all on function public.app_error(text, text, text, text) from public;
grant execute on function public.app_error(text, text, text, text) to anon, authenticated;

create or replace function public.health() returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare
  paris timestamp := now() at time zone 'Europe/Paris';
  day_start timestamptz := date_trunc('day', paris) at time zone 'Europe/Paris';
  month_start timestamptz := date_trunc('month', paris) at time zone 'Europe/Paris';
  cap_day numeric := coalesce((select value::numeric from public.app_settings where key = 'AI_BUDGET_DAY' and value ~ '^[0-9]+(\.[0-9]+)?$'), 0);
  cap_month numeric := coalesce((select value::numeric from public.app_settings where key = 'AI_BUDGET_MONTH' and value ~ '^[0-9]+(\.[0-9]+)?$'), 0);
  alert int := coalesce((select value::int from public.app_settings where key = 'AI_BUDGET_ALERT' and value ~ '^[0-9]+$'), 80);
  ed record; fl record;
  h numeric;
  eng text; cost text; errs text; reps text;
  spent_day numeric; spent_month numeric; n_err int; n_rep int; oldest timestamptz;
begin
  -- L'équipe depuis le back office ; le moteur (sans compte, connexion directe) pour l'alerte e-mail.
  if auth.uid() is not null and not public.is_moderator() then raise exception 'Réservé à l''équipe'; end if;

  select status, started_at, summary into ed from public.engine_runs where kind = 'edition' order by started_at desc limit 1;
  select started_at into fl from public.engine_runs where kind = 'flash' order by started_at desc limit 1;
  h := extract(epoch from now() - ed.started_at) / 3600;
  eng := case
    when ed is null then 'Aucune édition pour l''instant.'
    when ed.status = 'error' then 'Le dernier passage a planté : ' || coalesce(ed.summary, 'voir IA > Historique')
    when ed.status = 'running' and h > 0.75 then 'Le passage semble bloqué depuis plus de 45 minutes.'
    when h > 26 then 'Aucune édition depuis ' || round(h) || ' heures.'
    -- Dernière minute allumée : un passage au moins toutes les 2 heures en journée.
    when coalesce((select value from public.app_settings where key = 'FLASH_ENABLED'), '1') <> '0'
         and extract(hour from paris) between 7 and 22
         and (fl is null or fl.started_at < now() - interval '2 hours') then 'Dernière minute : aucun passage depuis plus de 2 heures.'
  end;

  select coalesce(sum(public.run_cost(stats)) filter (where started_at >= day_start), 0), coalesce(sum(public.run_cost(stats)), 0)
    into spent_day, spent_month from public.engine_runs where started_at >= month_start;
  cost := case
    when cap_day > 0 and spent_day * 100 >= cap_day * alert then 'Déjà ' || round(100 * spent_day / cap_day) || ' % du plafond du jour dépensé.'
    when cap_month > 0 and spent_month * 100 >= cap_month * alert then 'Déjà ' || round(100 * spent_month / cap_month) || ' % du plafond du mois dépensé.'
  end;

  -- shortcut: seuil fixe de 5 erreurs en 24 h ; à passer en réglage si ça sonne trop souvent.
  -- Seules les erreurs d'appareils déjà connus comptent : de fausses erreurs envoyées en masse ne déclenchent plus l'alerte.
  n_err := (select count(*) from public.audit_log where action = 'Erreur dans l''app' and at > now() - interval '24 hours' and target not like '%· appareil inconnu');
  errs := case when n_err >= 5 then n_err || ' erreurs de l''app chez les lecteurs en 24 h.' end;

  select count(distinct comment_id), min(created_at) into n_rep, oldest from public.reports where not resolved;
  n_rep := n_rep + (select count(distinct profile_id) from public.profile_reports);
  oldest := least(oldest, (select min(created_at) from public.profile_reports));
  reps := case when oldest < now() - interval '24 hours' then n_rep || ' signalement' || case when n_rep > 1 then 's' else '' end || ' en attente, le plus ancien depuis plus de 24 heures.' end;

  return jsonb_build_array(
    jsonb_build_object('area', 'Moteur', 'page', 'ai', 'problem', eng,
      'info', case when ed is null then null else 'Dernière édition ' || to_char(ed.started_at at time zone 'Europe/Paris', 'DD/MM à HH24"h"MI') || coalesce(' : ' || ed.summary, '') end),
    jsonb_build_object('area', 'Coût de l''IA', 'page', 'ai', 'problem', cost,
      'info', to_char(spent_day, 'FM9990.00') || ' $ aujourd''hui, ' || to_char(spent_month, 'FM99990.00') || ' $ ce mois-ci.'),
    jsonb_build_object('area', 'Erreurs de l''app', 'page', 'audit', 'problem', errs,
      'info', case when n_err = 0 then 'Aucune erreur en 24 h.' else n_err || ' erreur' || case when n_err > 1 then 's' else '' end || ' en 24 h.' end),
    jsonb_build_object('area', 'Signalements', 'page', 'moderation', 'problem', reps,
      'info', case when n_rep = 0 then 'Rien en attente.' else n_rep || ' en attente.' end)
  );
end $$;

revoke all on function public.health() from public, anon;
grant execute on function public.health() to authenticated;

-- 4. Réglages d'un compte (prefs) : 16 Ko au plus. « not valid » : les comptes existants ne sont pas revérifiés.
alter table public.profiles drop constraint if exists profiles_prefs_size;
alter table public.profiles add constraint profiles_prefs_size check (octet_length(prefs::text) <= 16384) not valid;
