-- Santé du jour (03/12) : quatre voyants en haut du tableau de bord (moteur, coût de l'IA, erreurs de l'app,
-- signalements en attente). Le même calcul sert à l'alerte e-mail envoyée par GitHub (workflow Dernière minute).
-- Historique des réglages : chaque réglage changé par l'équipe garde sa valeur d'avant, pour revenir en arrière en un clic.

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
  n_err := (select count(*) from public.audit_log where action = 'Erreur dans l''app' and at > now() - interval '24 hours');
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

-- Historique des réglages : seulement les changements de l'équipe (pas ceux du moteur), jamais les clés secrètes.
create table if not exists public.setting_history (
  id bigint generated always as identity primary key,
  key text not null,
  old_value text,
  new_value text,
  at timestamptz not null default now(),
  actor uuid references auth.users (id) on delete set null
);
create index if not exists setting_history_at on public.setting_history (at desc);
alter table public.setting_history enable row level security; -- lu seulement par setting_history_list

create or replace function public.keep_setting_history() returns trigger
language plpgsql security definer set search_path = public as $$
declare k text := coalesce(new.key, old.key);
begin
  if auth.uid() is null or k like '%_KEY' then return null; end if;
  if tg_op = 'UPDATE' and new.value is not distinct from old.value then return null; end if;
  insert into public.setting_history (key, old_value, new_value, actor)
  values (k, case when tg_op <> 'INSERT' then old.value end, case when tg_op <> 'DELETE' then new.value end, auth.uid());
  return null;
end $$;
drop trigger if exists keep_setting_history on public.app_settings;
create trigger keep_setting_history after insert or update or delete on public.app_settings
  for each row execute function public.keep_setting_history();

create or replace function public.setting_history_list(lim int default 200)
returns table (id bigint, key text, old_value text, new_value text, at timestamptz, who text)
language plpgsql stable security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'Réservé aux administrateurs'; end if;
  return query
    select h.id, h.key, h.old_value, h.new_value, h.at, coalesce(p.pseudo, u.email, 'membre de l''équipe')
      from public.setting_history h left join public.profiles p on p.id = h.actor left join auth.users u on u.id = h.actor
     order by h.at desc limit least(lim, 1000);
end $$;
revoke all on function public.setting_history_list(int) from public, anon;
grant execute on function public.setting_history_list(int) to authenticated;
