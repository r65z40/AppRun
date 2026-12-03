-- Rétention et tests A/B (03/12).
-- 1. Rétention : à partir des ouvertures de l'app (table visits), part des nouveaux lecteurs revenus 1, 7 et 30 jours
--    après leur première ouverture, et au bout de combien de jours ceux qui sont partis ont décroché.
-- 2. Tests A/B : un test à la fois, réglé dans le back office (Personnalisation > Test A/B). La moitié des appareils
--    voit la version B (un texte de l'app, ou les infos les plus récentes en tête) ; on compare leur fidélité.

create index if not exists visits_device on public.visits (device, day);

create or replace function public.retention() returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare today date := (now() at time zone 'Europe/Paris')::date;
begin
  if not public.is_staff() then raise exception 'Réservé à l''équipe'; end if;
  return (
    -- Nouveaux lecteurs des 120 derniers jours. Un jour J+N ne compte que s'il est terminé (avant aujourd'hui).
    with f as (select device, min(day) d0, count(*) days, max(day) last from visits group by device having min(day) > today - 120),
    r as (select f.*,
            exists (select 1 from visits v where v.device = f.device and v.day = f.d0 + 1) b1,
            exists (select 1 from visits v where v.device = f.device and v.day = f.d0 + 7) b7,
            exists (select 1 from visits v where v.device = f.device and v.day = f.d0 + 30) b30
          from f),
    w as (select date_trunc('week', d0)::date wk, count(*) n,
            count(*) filter (where d0 + 1 < today) e1, count(*) filter (where d0 + 1 < today and b1) b1,
            count(*) filter (where d0 + 7 < today) e7, count(*) filter (where d0 + 7 < today and b7) b7,
            count(*) filter (where d0 + 30 < today) e30, count(*) filter (where d0 + 30 < today and b30) b30
          from r group by 1)
    select jsonb_build_object(
      'j1', jsonb_build_object('n', (select coalesce(sum(e1), 0) from w), 'back', (select coalesce(sum(b1), 0) from w)),
      'j7', jsonb_build_object('n', (select coalesce(sum(e7), 0) from w), 'back', (select coalesce(sum(b7), 0) from w)),
      'j30', jsonb_build_object('n', (select coalesce(sum(e30), 0) from w), 'back', (select coalesce(sum(b30), 0) from w)),
      'weeks', coalesce((select jsonb_agg(to_jsonb(w) order by wk desc) from (select * from w order by wk desc limit 8) w), '[]'),
      -- Partis = pas revenus depuis 14 jours : combien de jours ils ont ouvert l'app avant de décrocher.
      'gone', (select jsonb_agg(jsonb_build_object('label', g.label, 'n', (select count(*) from f where f.last < today - 14 and f.days between g.lo and g.hi)) order by g.lo)
                 from (values ('1 jour', 1, 1), ('2 jours', 2, 2), ('3 jours', 3, 3), ('4 à 7 jours', 4, 7), ('8 à 14 jours', 8, 14), ('15 jours et plus', 15, 100000)) g(label, lo, hi))
    ));
end $$;
revoke all on function public.retention() from public, anon;
grant execute on function public.retention() to authenticated;

-- Test A/B : réglage AB_TEST = {"id", "on", "kind": "text" | "order", "key" (texte testé), "b" (version B), "started"}.
insert into public.setting_keys (key) values ('AB_TEST') on conflict do nothing;

create table if not exists public.ab_seen (
  test text not null check (char_length(test) between 1 and 40),
  device text not null check (char_length(device) between 8 and 64),
  variant text not null check (variant in ('A', 'B')),
  day date not null default (now() at time zone 'Europe/Paris')::date,
  primary key (test, device)
);
alter table public.ab_seen enable row level security;
revoke all on public.ab_seen from anon, authenticated;

-- L'app note la version vue par l'appareil (première fois seulement), et seulement pour le test en cours.
create or replace function public.ab_join(t text, d text, v text) returns void
language sql security definer set search_path = public as $$
  insert into public.ab_seen (test, device, variant)
  select t, d, v where t = public.setting_json('AB_TEST')->>'id' and (public.setting_json('AB_TEST')->>'on')::boolean
  on conflict do nothing;
$$;
revoke all on function public.ab_join(text, text, text) from public;
grant execute on function public.ab_join(text, text, text) to anon, authenticated;

-- Résultats du test réglé (en cours ou arrêté) : par version, lecteurs, retour le lendemain, retour dans la semaine,
-- et infos vues par journée de lecture (lecteurs qui ont laissé « Édition selon mes goûts » allumé).
create or replace function public.ab_results() returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare today date := (now() at time zone 'Europe/Paris')::date; t text := public.setting_json('AB_TEST')->>'id';
begin
  if not public.is_staff() then raise exception 'Réservé à l''équipe'; end if;
  return coalesce((select jsonb_agg(to_jsonb(x) order by x.variant) from (
    select s.variant, count(*) readers,
           count(*) filter (where s.day + 1 < today) e1,
           count(*) filter (where s.day + 1 < today and exists (select 1 from visits v where v.device = s.device and v.day = s.day + 1)) b1,
           count(*) filter (where s.day + 7 < today) e7,
           count(*) filter (where s.day + 7 < today and exists (select 1 from visits v where v.device = s.device and v.day between s.day + 1 and s.day + 7)) b7,
           (select round(avg(n), 1) from (select count(distinct e.article_id) n from reading_events e join ab_seen z on z.device = e.device and z.test = t and z.variant = s.variant
                                          where e.kind = 'view' and (e.at at time zone 'Europe/Paris')::date >= z.day group by e.device, (e.at at time zone 'Europe/Paris')::date) q) seen
      from ab_seen s where s.test = t group by s.variant) x), '[]');
end $$;
revoke all on function public.ab_results() from public, anon;
grant execute on function public.ab_results() to authenticated;

-- L'app lit le test en cours avec le reste de sa configuration (copie de 0045, plus « ab »).
create or replace function public.app_config() returns jsonb
language sql stable security definer set search_path = public as $$
  select jsonb_build_object(
    'comments_mode', coalesce((select value from public.app_settings where key = 'COMMENTS_MODE'), 'comments'),
    'flash', coalesce(nullif((select value from public.app_settings where key = 'FLASH_ENABLED'), ''), '1') = '1',
    'brand', public.setting_json('BRAND'),
    'texts', public.setting_json('APP_TEXTS'),
    'notifications', public.setting_json('NOTIFICATIONS'),
    'rules', public.setting_json('APP_RULES'),
    'nudges', public.setting_json('NUDGES'),
    'recognition', public.recognition_conf(),
    'ab', (select a from public.setting_json('AB_TEST') a where (a->>'on')::boolean)
  );
$$;
grant execute on function public.app_config() to anon, authenticated;
