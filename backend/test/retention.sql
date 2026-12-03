-- Rétention J1/J7/J30, décrochage, et test A/B (0047).
\set QUIET on
\set ON_ERROR_STOP on
\echo --- Rétention et test A/B
insert into auth.users (id, email) values ('00000000-0000-0000-0000-0000000000e1', 'stats@test.fr') on conflict do nothing;
update profiles set role = 'admin' where id = '00000000-0000-0000-0000-0000000000e1';
create temp table t0 as select (now() at time zone 'Europe/Paris')::date d;
-- 4 nouveaux lecteurs il y a 40 jours : tous revenus à J1, 2 à J7, 1 à J30 ; 1 lecteur arrivé hier (J1 pas encore terminé).
insert into visits (device, day) select 'lecteur-' || i, d - 40 from t0, generate_series(1, 4) i;
insert into visits (device, day) select 'lecteur-' || i, d - 39 from t0, generate_series(1, 4) i;
insert into visits (device, day) select 'lecteur-' || i, d - 33 from t0, generate_series(1, 2) i;
insert into visits (device, day) select 'lecteur-1', d - 10 from t0;
insert into visits (device, day) select 'lecteur-hier', d - 1 from t0;
set request.jwt.claim.sub = '00000000-0000-0000-0000-0000000000e1';
-- (d'autres tests ont aussi des visites : on regarde la semaine d'arrivée de ces 4 lecteurs)
select case when (select w from jsonb_array_elements(r->'weeks') w, t0 where w->>'wk' = date_trunc('week', d - 40)::date::text) = '{"wk": "x"}'::jsonb || jsonb_build_object('wk', (select date_trunc('week', d - 40)::date::text from t0)) || '{"n": 4, "e1": 4, "b1": 4, "e7": 4, "b7": 2, "e30": 4, "b30": 1}'
  and (r->'j30'->>'back')::int >= 1
  and (select (g->>'n')::int from jsonb_array_elements(r->'gone') g where g->>'label' = '2 jours') = 2
  and (select (g->>'n')::int from jsonb_array_elements(r->'gone') g where g->>'label' = '3 jours') = 1
  then 'OK  rétention J1/J7/J30 et jours avant de décrocher' else 'ÉCHEC  rétention : ' || r::text end from (select retention() r) x;

-- Test A/B : l'app ne voit le test que s'il est en cours, et ne peut s'inscrire qu'au test en cours.
insert into app_settings (key, value) values ('AB_TEST', '{"id":"t1","on":true,"kind":"order","started":"2026-12-03"}');
insert into ab_seen (test, device, variant, day) select 't1', 'lecteur-' || i, case when i < 3 then 'A' else 'B' end, d - 40 from t0, generate_series(1, 4) i;
reset request.jwt.claim.sub;
set role anon;
select ab_join('t1', 'appareil-ab', 'B'); select ab_join('autre', 'appareil-ab2', 'A');
reset role;
select case when (select count(*) from ab_seen where device in ('appareil-ab', 'appareil-ab2')) = 1 and app_config()->'ab'->>'id' = 't1'
  then 'OK  test A/B transmis à l''app, seul le test en cours compte' else 'ÉCHEC  inscription au test A/B' end;
set request.jwt.claim.sub = '00000000-0000-0000-0000-0000000000e1';
select case when (r->0->>'readers')::int = 2 and (r->0->>'b7')::int = 2 and (r->1->>'readers')::int = 3 and (r->1->>'b1')::int = 2
  then 'OK  résultats du test A/B par version' else 'ÉCHEC  résultats A/B : ' || r::text end from (select ab_results() r) x;
reset request.jwt.claim.sub;
update app_settings set value = '{"id":"t1","on":false}' where key = 'AB_TEST';
select case when app_config()->'ab' = 'null'::jsonb then 'OK  test arrêté : l''app revient à la version A' else 'ÉCHEC  test arrêté' end;
delete from app_settings where key = 'AB_TEST';
