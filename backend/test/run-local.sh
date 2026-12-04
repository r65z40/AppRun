#!/usr/bin/env bash
# Test complet en local : base Postgres neuve, schéma, sources, moteur en mode test (sans IA) sur des flux d'exemple.
set -euo pipefail
cd "$(dirname "$0")/.."
# setup.sql doit être à jour avec les migrations (sinon : npm run setup-sql).
cp supabase/setup.sql /tmp/titre-setup.sql && bash scripts/setup-sql.sh >/dev/null && cmp -s supabase/setup.sql /tmp/titre-setup.sql || { echo "supabase/setup.sql n’est pas à jour : lancez npm run setup-sql"; exit 1; }
DB=${TEST_DB:-postgresql://postgres@/titre_test?host=/var/tmp&port=54329}
ADMIN=${DB/titre_test/postgres}
psql "$ADMIN" -qc "drop database if exists titre_test" -c "create database titre_test"
psql "$DB" -v ON_ERROR_STOP=1 -q -f test/supabase-stub.sql -f supabase/setup.sql
DATABASE_URL="$DB" MOCK_AI=1 AUTO_PUBLISH=0 npx tsx src/run.ts --fixtures test/feeds
# Après ce premier passage (qui installe aussi les migrations) : 0045 coupe Dernière minute et les mises à jour horaires (choix de fen, 01/12) ; les tests les rallument pour les vérifier.
psql "$DB" -tAc "select case when count(*) = 2 then 'OK  Dernière minute et mises à jour horaires coupées par défaut' else 'ÉCHEC  0045 n''a pas coupé Dernière minute' end from app_settings where key in ('FLASH_ENABLED', 'LIVE_UPDATES') and value = '0'"
psql "$DB" -tAc "select case when not (app_config()->>'flash')::boolean then 'OK  l''app masque l''onglet Dernière minute' else 'ÉCHEC  onglet Dernière minute' end"
psql "$DB" -qc "delete from app_settings where key in ('FLASH_ENABLED', 'LIVE_UPDATES')"
DATABASE_URL="$DB" MOCK_AI=1 npx tsx src/flash.ts --fixtures test/feeds
DATABASE_URL="$DB" MOCK_AI=1 npx tsx src/flash.ts --fixtures test/feeds
echo "--- Vérifications"
psql "$DB" -v ON_ERROR_STOP=1 -q -f test/checks.sql
echo "--- Premium et abonnements"
psql "$DB" -v ON_ERROR_STOP=1 -q -f test/premium.sql | grep -E "^(OK|ÉCHEC|f$)" | sed "s/^f$/ÉCHEC  vérification intermédiaire de test\/premium.sql/"

echo "--- Modération à la main par défaut, IA si on la rallume"
DATABASE_URL="$DB" MOCK_AI=1 npx tsx src/flash.ts --fixtures test/feeds | grep -q "Modération :" && echo "ÉCHEC  IA de modération encore active" || echo "OK  pas d'IA de modération par défaut"
psql "$DB" -qc "insert into app_settings (key, value) values ('MODERATION', 'both') on conflict (key) do update set value = 'both'"
psql "$DB" -qc "insert into reports (comment_id, user_id) select id, '00000000-0000-0000-0000-000000000001' from comments where text = 'c1'" \
  -c "update comments set text = 'Quel idiot' where text = 'c1'"
# Profil signalé depuis sa fiche (via un de ses commentaires) : pseudo insultant, l'IA le remplace.
psql "$DB" -v ON_ERROR_STOP=1 -qAt -o /dev/null -c "update profiles set pseudo = 'Gros_idiot' where id = (select user_id from comments where text = 'Quel idiot')" \
  -c "begin; select set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-000000000002', true); select report_profile((select id from comments where text = 'Quel idiot')); select report_profile((select id from comments where text = 'Quel idiot')); commit;"
psql "$DB" -tAc "select case when count(*) = 1 then 'OK  profil signalé une seule fois par lecteur' else 'ÉCHEC  signalement de profil' end from profile_reports"
DATABASE_URL="$DB" MOCK_AI=1 npx tsx src/flash.ts --fixtures test/feeds >/dev/null
psql "$DB" -tAc "select case when not exists (select 1 from reports where not resolved)
  and (select status from comments where text = 'À suivre de près') = 'visible' and (select status from comments where text = 'Quel idiot') = 'hidden'
  and (select count(*) from audit_log where actor is null and detail like 'IA :%') = 3
  and not exists (select 1 from profile_reports) and not exists (select 1 from profiles where pseudo = 'Gros_idiot')
  then 'OK  signalements tranchés par l''IA (un gardé, un masqué, un pseudo remplacé), décisions au journal' else 'ÉCHEC  modération autonome' end"
psql "$DB" -tAc "select case when (details->'moderation_ai') ? 'input' and jsonb_array_length(details->'moderation') = 3 then 'OK  jetons de la modération comptés à part' else 'ÉCHEC  jetons de la modération' end from engine_runs where kind = 'flash' order by started_at desc limit 1"
psql "$DB" -tAc "select case when count(*) filter (where action = 'Lecteur banni') = 1 and count(*) filter (where action = 'Réglage modifié' and detail = 'clé remplacée') >= 1 then 'OK  journal : bannissement et réglages tracés, clés jamais écrites' else 'ÉCHEC  journal' end from audit_log"

echo "--- Avertissements, commentaires coupés, notes de l'équipe"
psql "$DB" -v ON_ERROR_STOP=1 -qAt -o /dev/null -c "begin; select set_config('request.jwt.claim.sub', (select id::text from profiles where role = 'admin' limit 1), true);
  select warn_user('00000000-0000-0000-0000-000000000004', 'Restez courtois, merci.');
  select suspend_user('00000000-0000-0000-0000-000000000004', -1, 'propos répétés');
  insert into member_notes (user_id, note) values ('00000000-0000-0000-0000-000000000004', 'Déjà averti le 01/12'); commit;"
psql "$DB" -qtAc "begin; set local request.jwt.claim.sub = '00000000-0000-0000-0000-000000000004'; set local role authenticated;
  select case when (select count(*) from warnings where seen_at is null) = 1 and (select count(*) from member_notes) = 0
  then 'OK  le membre voit son avertissement, pas les notes de l''équipe' else 'ÉCHEC  avertissement ou notes' end; rollback;"
psql "$DB" -tAc "begin; select set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-000000000004', true);
  select warning_seen((select id from warnings limit 1)); commit;" >/dev/null
psql "$DB" -tAc "select case when (select seen_at from warnings limit 1) is not null
  and exists (select 1 from audit_log where action = 'Avertissement envoyé' and detail = 'Restez courtois, merci.')
  and (select suspended_until from profiles where id = '00000000-0000-0000-0000-000000000004') = 'infinity'
  then 'OK  avertissement lu et noté au journal, commentaires coupés sans limite' else 'ÉCHEC  avertissement lu / commentaires coupés' end"
psql "$DB" -qc "begin" -c "update articles set status = 'published' where id = (select id from articles limit 1)" -c "insert into comments (article_id, user_id, text) select id, '00000000-0000-0000-0000-000000000004', 'test' from articles where status = 'published' limit 1" -c "rollback" 2>&1 | grep -q "ne peut plus commenter" && echo "OK  commentaire refusé quand les commentaires sont coupés" || echo "ÉCHEC  commentaires coupés"

echo "--- Pseudo : un changement toutes les 6 semaines, le premier libre"
U=00000000-0000-0000-0000-000000000005
psql "$DB" -qtA -o /dev/null -c "begin; set local request.jwt.claim.sub = '$U'; update profiles set pseudo = 'premier_essai' where id = '$U'; commit;"
{ psql "$DB" -qtA -c "begin; set local request.jwt.claim.sub = '$U'; update profiles set pseudo = 'second_essai' where id = '$U'; commit;" 2>&1 || true; } | grep -q "pourrez changer de pseudo" && echo "OK  deuxième changement refusé avant 6 semaines" || echo "ÉCHEC  limite du pseudo"
psql "$DB" -qtA -o /dev/null -c "begin; select set_config('request.jwt.claim.sub', (select id::text from profiles where role = 'admin' limit 1), true); select unlock_pseudo('$U'); commit;" \
  -c "begin; set local request.jwt.claim.sub = '$U'; update profiles set pseudo = 'second_essai' where id = '$U'; commit;"
psql "$DB" -tAc "select case when pseudo = 'second_essai' then 'OK  changement débloqué par l''équipe' else 'ÉCHEC  déblocage du pseudo' end from profiles where id = '$U'"

echo "--- Installation automatique sur une base vide"
psql "$ADMIN" -qc "drop database if exists titre_vide" -c "create database titre_vide"
VIDE=${DB/titre_test/titre_vide}
psql "$VIDE" -v ON_ERROR_STOP=1 -q -f test/supabase-stub.sql
DATABASE_URL="$VIDE" npx tsx src/install.ts
DATABASE_URL="$VIDE" npx tsx src/install.ts
psql "$VIDE" -qc "delete from app_settings where key in ('FLASH_ENABLED', 'LIVE_UPDATES')" # rallumés pour les tests (voir 0045)
N=$(ls supabase/migrations/*.sql | wc -l)
psql "$VIDE" -tAc "select case when count(*) = $N + 1 then 'OK  base vide installée toute seule ($N migrations + sources)' else 'ÉCHEC  installation automatique' end from _titre_migrations"
psql "$VIDE" -tAc "select case when count(*) >= 10 then 'OK  sources de départ présentes' else 'ÉCHEC  sources absentes' end from sources"

echo "--- Pilote automatique (réglage par défaut) : l'édition se publie seule"
DATABASE_URL="$VIDE" MOCK_AI=1 npx tsx src/run.ts --fixtures test/feeds >/dev/null
psql "$VIDE" -tAc "select case when (select status from editions limit 1) = 'published' and count(*) filter (where status = 'published') > 0 then 'OK  édition et cartes publiées sans intervention (' || count(*) filter (where status = 'published') || ' cartes)' else 'ÉCHEC  publication autonome' end from articles"

echo "--- Cœur des infos : doublons, sources, ménage"
psql "$VIDE" -tAc "select case when exists (select 1 from articles a where (select count(distinct r.source_id) from raw_items r where r.id = any (a.raw_item_ids)) > 1
  and (select count(distinct r.link) from raw_items r where r.id = any (a.raw_item_ids)) = 1) then 'OK  même article dans plusieurs flux d''un média : une seule dépêche pour l''IA, doublons rangés avec elle' else 'ÉCHEC  doublons' end"
psql "$VIDE" -tAc "select case when count(*) filter (where last_count > 0) >= 4 and count(*) filter (where fail_count = 0) = count(*) then 'OK  sources : titres lus et état notés' else 'ÉCHEC  suivi des sources' end from sources where last_fetch_at is not null"
psql "$VIDE" -qc "update sources set active = false" \
  -c "insert into sources (name, url) values ('Morte', 'http://127.0.0.1:9/rss')"
for i in 1 2; do DATABASE_URL="$VIDE" SOURCE_MAX_FAILS=2 npx tsx -e "import('./src/collect.ts').then((m) => m.collect(undefined, () => {})).then(() => process.exit(0))"; done
psql "$VIDE" -tAc "select case when not active and fail_count = 2 and disabled_reason like 'Mise à l''écart automatique%' then 'OK  source morte mise à l''écart après 2 échecs d''affilée' else 'ÉCHEC  mise à l''écart : ' || active || ' ' || fail_count end from sources where name = 'Morte'"
psql "$VIDE" -qc "delete from sources where name = 'Morte'" -c "update sources set active = true"
psql "$VIDE" -qc "insert into raw_items (source_id, guid, title, link, fetched_at) select id, 'vieux', 'Vieux', 'https://x.test/v', now() - interval '40 days' from sources limit 1"
psql "$VIDE" -tAc "select case when public.purge_raw_items(14) = 1 and (select count(*) from public.source_stats()) = 0 then 'OK  ménage des vieilles dépêches ; statistiques des sources réservées à l''équipe' else 'ÉCHEC  ménage ou statistiques' end"

echo "--- Garde-fous de publication"
DATABASE_URL="$VIDE" npx tsx test/guard.ts
psql "$VIDE" -tAc "select case when count(*) filter (where status = 'published') > 0 and bool_and(run_id is not null) then 'OK  chaque carte garde son passage' else 'ÉCHEC  run_id manquant' end from articles"
psql "$VIDE" -tA -c "select set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-0000000000ad', false)" -c "insert into auth.users (id, email) values ('00000000-0000-0000-0000-0000000000ad', 'chef@exemple.fr') on conflict do nothing" -c "update profiles set role = 'admin' where id = '00000000-0000-0000-0000-0000000000ad'" \
  -c "select public.unpublish_run((select run_id from articles where status = 'published' limit 1))" \
  -c "select case when not exists (select 1 from articles where status = 'published') and exists (select 1 from articles where 'dépubliée en urgence (tout le passage retiré)' = any (review_notes)) and exists (select 1 from audit_log where action = 'Passage dépublié') then 'OK  dépublier tout un passage : cartes retirées, À relire, tracé au journal' else 'ÉCHEC  unpublish_run' end" | grep -E '^(OK|ÉCHEC)'
psql "$VIDE" -tAc "select case when not has_function_privilege('anon', 'public.unpublish_run(uuid)', 'execute') and not has_function_privilege('anon', 'public.ai_spend_history(int)', 'execute') then 'OK  dépublication et historique des dépenses fermés au public' else 'ÉCHEC  droits garde-fous' end"
psql "$VIDE" -qc "delete from articles; delete from editions"
DATABASE_URL="$VIDE" MOCK_AI=1 PUBLISH_MAX_PER_DAY=2 npx tsx src/run.ts --fixtures test/feeds >/dev/null
psql "$VIDE" -tAc "select case when count(*) filter (where status = 'published') = 2 and exists (select 1 from articles where 'limite de 2 publications par jour atteinte' = any (review_notes)) then 'OK  limite de 2 publications par jour : les suivantes attendent en brouillon' else 'ÉCHEC  limite par jour (' || count(*) filter (where status = 'published') || ' publiées)' end from articles"

echo "--- Réglages de la rédaction appliqués par le moteur"
psql "$VIDE" -qc "insert into app_settings (key, value) values ('MAX_CARDS', '3'), ('AUTO_PUBLISH', '0'), ('AI_GUIDELINES', 'Ton sobre')" 
psql "$VIDE" -qc "delete from articles; delete from editions; delete from engine_runs"
DATABASE_URL="$VIDE" MOCK_AI=1 npx tsx src/run.ts --fixtures test/feeds >/dev/null
psql "$VIDE" -tAc "select case when count(*) = 3 and bool_and(status = 'draft') then 'OK  plafond de 3 cartes et pilote coupé respectés' else 'ÉCHEC  réglages ignorés (' || count(*) || ' cartes)' end from articles"
psql "$VIDE" -tAc "select case when details->'config'->>'consignes' = 'Ton sobre' and (details->'config'->>'cartes_max')::int = 3 and jsonb_array_length(details->'dropped') > 0 and stats ? 'ai' then 'OK  journal : réglages utilisés, sujets écartés et consommation de l’IA' else 'ÉCHEC  journal des réglages' end from engine_runs where kind = 'edition'"
psql "$VIDE" -qc "insert into app_settings (key, value) values ('ENGINE_PAUSED', '1')"
DATABASE_URL="$VIDE" MOCK_AI=1 npx tsx src/flash.ts --fixtures test/feeds >/dev/null
psql "$VIDE" -tAc "select case when summary like '%pause%' then 'OK  pause générale respectée par la Dernière minute' else 'ÉCHEC  pause ignorée' end from engine_runs where kind = 'flash' order by started_at desc limit 1"
psql "$VIDE" -tAc "select case when summary like 'Moteur en pause depuis %, sans reprise automatique : rien publié. Pour relancer : IA > Pilotage.' then 'OK  pause expliquée : depuis quand et comment relancer' else 'ÉCHEC  message de pause : ' || coalesce(summary, '?') end from engine_runs where kind = 'flash' order by started_at desc limit 1"
psql "$VIDE" -qc "update app_settings set value = to_char(now() at time zone 'UTC' - interval '1 minute', 'YYYY-MM-DD\"T\"HH24:MI:SS\"Z\"') where key = 'ENGINE_PAUSED'"
DATABASE_URL="$VIDE" MOCK_AI=1 npx tsx src/flash.ts --fixtures test/feeds >/dev/null
psql "$VIDE" -tAc "select case when summary not like '%pause%' then 'OK  pause d''une durée choisie : le moteur reprend tout seul' else 'ÉCHEC  pause expirée ignorée' end from engine_runs where kind = 'flash' order by started_at desc limit 1"
psql "$VIDE" -qc "update app_settings set value = to_char(now() at time zone 'UTC' + interval '2 hours', 'YYYY-MM-DD\"T\"HH24:MI:SS\"Z\"') where key = 'ENGINE_PAUSED'"
DATABASE_URL="$VIDE" MOCK_AI=1 npx tsx src/flash.ts --fixtures test/feeds >/dev/null
psql "$VIDE" -tAc "select case when summary like 'Moteur en pause depuis %, reprise automatique %' then 'OK  pause de 2 h respectée, reprise annoncée' else 'ÉCHEC  pause datée : ' || coalesce(summary, '?') end from engine_runs where kind = 'flash' order by started_at desc limit 1"
psql "$VIDE" -tA -c "insert into auth.users (id, email) values ('00000000-0000-0000-0000-0000000000ad', 'chef@exemple.fr') on conflict do nothing" -c "update profiles set role = 'admin' where id = '00000000-0000-0000-0000-0000000000ad'" -c "select set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-0000000000ad', false)" -c "select case when (engine_status() ->> 'paused')::boolean and engine_status() ? 'failing_sources' then 'OK  bandeau du back office : pause visible par l''équipe' else 'ÉCHEC  engine_status' end" | grep -E '^(OK|ÉCHEC)'

echo "--- Budget de l'IA"
psql "$VIDE" -qc "delete from app_settings where key = 'ENGINE_PAUSED'" -c "insert into app_settings (key, value) values ('AI_OFF', '1')"
DATABASE_URL="$VIDE" MOCK_AI=1 npx tsx src/run.ts --fixtures test/feeds --date 2030-01-01 >/dev/null
psql "$VIDE" -tAc "select case when summary like 'IA coupée%' and not exists (select 1 from articles where edition_date = '2030-01-01') then 'OK  IA coupée : aucune carte, aucun appel' else 'ÉCHEC  IA coupée : ' || coalesce(summary, '?') end from engine_runs where kind = 'edition' order by started_at desc limit 1"
psql "$VIDE" -qc "delete from app_settings where key = 'AI_OFF'" -c "insert into app_settings (key, value) values ('AI_BUDGET_DAY', '1')" \
  -c "insert into engine_runs (kind, status, stats) values ('flash', 'ok', '{\"model\": \"claude-opus-5-5\", \"ai\": {\"input\": 200000, \"output\": 20000}}')"
DATABASE_URL="$VIDE" MOCK_AI=1 npx tsx src/flash.ts --fixtures test/feeds >/dev/null
psql "$VIDE" -tAc "select case when summary like 'Budget du jour atteint : 1.20 \$ sur 1 \$%' and status = 'ok' then 'OK  budget du jour atteint : arrêt propre, sans ticket de panne' else 'ÉCHEC  budget : ' || coalesce(summary, '?') end from engine_runs where kind = 'flash' order by started_at desc limit 1"
psql "$VIDE" -tA -c "select set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-0000000000ad', false)" -c "select case when (engine_status() ->> 'budget_day_pct')::int >= 120 and (engine_status() ->> 'budget_alert')::int = 80 and (select edition + flash from ai_spend_history(7) limit 1) >= 1.2 then 'OK  alerte budget : part du plafond visible dans le bandeau, historique jour par jour' else 'ÉCHEC  alerte ou historique du budget' end" | grep -E '^(OK|ÉCHEC)'
psql "$VIDE" -qc "delete from app_settings where key = 'AI_BUDGET_DAY'" -c "delete from engine_runs where stats->'ai'->>'input' = '200000'"
psql "$VIDE" -tAc "select case when not has_function_privilege('anon', 'public.ai_spend()', 'execute') then 'OK  dépense de l''IA fermée au public' else 'ÉCHEC  ai_spend public' end"

psql "$VIDE" -qc "select public.dispatch_workflow('flash.yml')"
psql "$VIDE" -tAc "select case when not exists (select 1 from dispatch_log) and not has_function_privilege('anon', 'public.dispatch_workflow(text, jsonb)', 'execute') and not has_function_privilege('authenticated', 'public.dispatch_workflow(text, jsonb)', 'execute') then 'OK  relance automatique : rien sans jeton, réservée à la base' else 'ÉCHEC  relance automatique' end"

echo "--- Économie : pas d'appel à l'IA sans dépêche nouvelle"
psql "$VIDE" -qc "insert into engine_runs (kind, status, stats, details) values ('flash', 'ok', '{\"ai\": {\"calls\": 1, \"input\": 0, \"output\": 0}}', jsonb_build_object('seen', now() + interval '1 minute'))"
DATABASE_URL="$VIDE" MOCK_AI=1 FLASH_MIN_PER_DAY=0 npx tsx src/flash.ts --fixtures test/feeds >/dev/null
psql "$VIDE" -tAc "select case when summary like '%IA non appelée (économie)%' then 'OK  Dernière minute : rien de neuf depuis le dernier passage, IA non appelée' else 'ÉCHEC  économie Dernière minute : ' || coalesce(summary, '?') end from engine_runs where kind = 'flash' order by started_at desc limit 1"
psql "$VIDE" -qc "insert into raw_items (source_id, guid, title, link, fetched_at) select id, 'neuf', 'Neuf', 'https://x.test/n', now() + interval '2 minutes' from sources limit 1"
DATABASE_URL="$VIDE" MOCK_AI=1 FLASH_MIN_PER_DAY=0 npx tsx src/flash.ts --fixtures test/feeds >/dev/null
psql "$VIDE" -tAc "select case when summary not like '%IA non appelée%' then 'OK  Dernière minute : une dépêche nouvelle relance l''IA' else 'ÉCHEC  économie trop stricte' end from engine_runs where kind = 'flash' order by started_at desc limit 1"
psql "$VIDE" -qc "delete from raw_items where guid = 'neuf'" -c "delete from engine_runs where details ? 'seen' and kind = 'flash' and (stats->'ai'->>'calls') = '1'"

echo "--- Rattrapages automatiques : une seule édition par jour"
psql "$VIDE" -qc "delete from app_settings where key = 'ENGINE_PAUSED'"
DATABASE_URL="$VIDE" MOCK_AI=1 npx tsx src/run.ts --fixtures test/feeds --once >/dev/null
psql "$VIDE" -tAc "select case when summary = 'Édition du jour déjà faite.' then 'OK  rattrapage ignoré quand l’édition du jour existe' else 'ÉCHEC  rattrapage : ' || coalesce(summary, '?') end from engine_runs where kind = 'edition' order by started_at desc limit 1"

echo "--- Mode test du back office : rien n'est publié"
A=$(psql "$VIDE" -tAc "select count(*) || '/' || (select count(*) from flashes) || '/' || (select count(*) from editions) from articles")
psql "$VIDE" -qc "insert into app_settings (key, value) values ('ENGINE_PAUSED', '1')"
DATABASE_URL="$VIDE" MOCK_AI=1 npx tsx src/run.ts --fixtures test/feeds --test >/dev/null
psql "$VIDE" -tAc "select case when summary like 'Test (rien publié)%' and (details->>'test')::boolean and jsonb_array_length(details->'cards') between 1 and 5 and details->'cards'->0 ? 'key_sentence' then 'OK  test de l''édition : cartes d''essai dans le journal, même moteur en pause' else 'ÉCHEC  test édition : ' || coalesce(summary, '?') end from engine_runs where kind = 'edition' order by started_at desc limit 1"
DATABASE_URL="$VIDE" MOCK_AI=1 npx tsx src/flash.ts --fixtures test/feeds --test >/dev/null
psql "$VIDE" -tAc "select case when summary like 'Test (rien publié)%' then 'OK  test de la Dernière minute' else 'ÉCHEC  test Dernière minute : ' || coalesce(summary, '?') end from engine_runs where kind = 'flash' order by started_at desc limit 1"
psql "$VIDE" -qc "delete from app_settings where key = 'ENGINE_PAUSED'"
psql "$VIDE" -tAc "select case when count(*) || '/' || (select count(*) from flashes) || '/' || (select count(*) from editions) = '$A' then 'OK  mode test : aucune carte, info ni édition enregistrée' else 'ÉCHEC  le mode test a écrit dans la base' end from articles"
psql "$VIDE" -tAc "select case when not has_function_privilege('anon', 'public.launch_engine(text)', 'execute') and (select public.launch_engine('test') ->> 'reason' from (select set_config('request.jwt.claim.sub', (select id::text from profiles where role = 'admin' limit 1), false)) x) = 'token' then 'OK  bouton « Générer l''édition » : sans jeton GitHub, le back office ouvre GitHub' else 'ÉCHEC  launch_engine' end"

echo "--- Mises à jour au fil de la journée"
# Le plafond de 3 cartes ci-dessus a laissé des dépêches de côté : la mise à jour n'en prend que les importantes (1 carte au plus, un quart du plafond).
DATABASE_URL="$VIDE" MOCK_AI=1 npx tsx src/run.ts --fixtures test/feeds --update >/dev/null
psql "$VIDE" -tAc "select case when (select summary from engine_runs where kind = 'edition' order by started_at desc limit 1) like 'Mise à jour : %' and count(*) = 4
  and not exists (select r from articles, unnest(raw_item_ids) r group by r having count(*) > 1)
  then 'OK  mise à jour : une carte importante ajoutée, aucun sujet repris' else 'ÉCHEC  mise à jour (' || count(*) || ' cartes)' end from articles"
psql "$VIDE" -qc "insert into app_settings (key, value) values ('LIVE_MIN_IMPORTANCE', '10'), ('LIVE_MIN_CARDS', '0')"
DATABASE_URL="$VIDE" MOCK_AI=1 npx tsx src/run.ts --fixtures test/feeds --update >/dev/null
psql "$VIDE" -tAc "select case when count(*) = 4 then 'OK  seuil d''importance des mises à jour respecté' else 'ÉCHEC  seuil ignoré (' || count(*) || ' cartes)' end from articles"
psql "$VIDE" -qc "delete from app_settings where key = 'LIVE_MIN_CARDS'"
DATABASE_URL="$VIDE" MOCK_AI=1 npx tsx src/run.ts --fixtures test/feeds --update >/dev/null
psql "$VIDE" -tAc "select case when count(*) = 5 and (select log::text from engine_runs where kind = 'edition' order by started_at desc limit 1) like '%pour garantir 1 carte(s) par mise à jour%' then 'OK  au moins une carte par mise à jour, même sous le seuil' else 'ÉCHEC  minimum de cartes par mise à jour (' || count(*) || ' cartes)' end from articles"
psql "$VIDE" -qc "insert into app_settings (key, value) values ('LIVE_UPDATES', '0')"
DATABASE_URL="$VIDE" MOCK_AI=1 npx tsx src/run.ts --fixtures test/feeds --update >/dev/null
psql "$VIDE" -tAc "select case when summary like '%coupées%' then 'OK  mises à jour coupées dans les réglages' else 'ÉCHEC  réglage LIVE_UPDATES ignoré' end from engine_runs where kind = 'edition' order by started_at desc limit 1"

echo "--- App lecteur : rubriques, emoji, messages, badge Premium"
psql "$VIDE" -tAc "select case when count(*) >= 10 and bool_or(id = 'ecologie') and bool_or(id = 'people') then 'OK  ' || count(*) || ' rubriques, dont Écologie et People' else 'ÉCHEC  rubriques' end from rubrics"
psql "$VIDE" -tAc "select case when public.app_config()->>'comments_mode' = 'comments' then 'OK  commentaires ouverts par défaut' else 'ÉCHEC  app_config' end"
psql "$VIDE" -qc "insert into app_settings (key, value) values ('COMMENTS_MODE', 'emoji')"
psql "$VIDE" -tAc "select case when public.app_config()->>'comments_mode' = 'emoji' then 'OK  mode emoji transmis à l''app' else 'ÉCHEC  mode emoji' end"
psql "$VIDE" -tAc "select case when exists (select 1 from information_schema.routines r join information_schema.parameters p on p.specific_name = r.specific_name where r.routine_name = 'article_comments' and p.parameter_name = 'premium') then 'OK  badge Premium renvoyé avec les commentaires' else 'ÉCHEC  badge Premium' end"
psql "$VIDE" -qc "insert into app_messages (title, audience) values ('Bienvenue', 'premium'), ('Ancien', 'all')" -c "update app_messages set active = false where title = 'Ancien'"
psql "$VIDE" -qtAc "set role anon; select case when count(*) = 1 then 'OK  messages d''accueil : seuls les actifs sont publics' else 'ÉCHEC  messages d''accueil' end from app_messages"

echo "--- Régie publicitaire"
psql "$VIDE" -qc "insert into ad_campaigns (name, advertiser, title, url, price) values ('A', 'Lumen', 'Pub A', 'https://a.test', 8), ('B', 'Rayon', 'Pub B', 'https://b.test', 8)" \
  -c "insert into ad_campaigns (name, advertiser, title, url, ends_on, starts_on) values ('Finie', 'Vieux', 'Pub C', 'https://c.test', current_date - 1, current_date - 5)"
psql "$VIDE" -qtAc "set role anon; select case when (select count(*) from public.live_ads()) = 2 then 'OK  pubs : seules les campagnes en cours partent dans l''app' else 'ÉCHEC  live_ads' end"
psql "$VIDE" -tAc "select case when not has_table_privilege('anon', 'ad_campaigns', 'select') and not has_table_privilege('anon', 'ad_stats', 'select') then 'OK  pubs : prix et statistiques fermés au public' else 'ÉCHEC  campagnes visibles' end"
psql "$VIDE" -qc "insert into ad_campaigns (name, advertiser, title, url, exclusive, pricing, price) values ('Sponsor', 'Horizon', 'Pub S', 'https://s.test', true, 'flat', 1500)"
psql "$VIDE" -qtAc "set role anon; select case when (select string_agg(advertiser, ',') from public.live_ads()) = 'Horizon' then 'OK  sponsor exclusif : seul annonceur visible' else 'ÉCHEC  sponsor exclusif' end"
psql "$VIDE" -qtAc "set role anon; select public.ad_hits('appareil-test', jsonb_build_array(jsonb_build_object('i', '00000000-0000-0000-0000-0000000000a1', 'c', (select id from public.live_ads() limit 1)))); select public.ad_hits('appareil-test', '[{\"i\": \"00000000-0000-0000-0000-0000000000a1\", \"k\": \"click\"}]');" >/dev/null
psql "$VIDE" -tAc "select case when not has_function_privilege('anon', 'public.ad_hit(uuid, boolean)', 'execute') then 'OK  ancien compteur de pubs sans limite fermé au public' else 'ÉCHEC  ad_hit encore ouvert' end"
psql "$VIDE" -qc "update ad_campaigns set max_views = 1 where name = 'Sponsor'"
psql "$VIDE" -tAc "select case when (select views || '/' || clicks from ad_stats) = '1/1' and (select count(*) from public.live_ads()) = 2 then 'OK  affichages et clics comptés, plafond atteint : les autres campagnes reprennent' else 'ÉCHEC  comptage ou plafond' end"

psql "$VIDE" -v ON_ERROR_STOP=1 -qtA -f test/algo.sql | grep -v '^$'
psql "$VIDE" -v ON_ERROR_STOP=1 -qtA -f test/follow.sql | grep -v '^$'
psql "$VIDE" -v ON_ERROR_STOP=1 -qtA -f test/badges.sql | grep -v '^$'
psql "$VIDE" -v ON_ERROR_STOP=1 -qtA -f test/parrainage.sql | grep -v '^$'
psql "$VIDE" -v ON_ERROR_STOP=1 -qtA -f test/regie.sql | grep -v '^$'
psql "$VIDE" -v ON_ERROR_STOP=1 -qtA -f test/legal.sql | grep -v '^$'
psql "$VIDE" -v ON_ERROR_STOP=1 -qtA -f test/retention.sql | grep -v '^$'
psql "$VIDE" -v ON_ERROR_STOP=1 -qtA -f test/newsletter.sql | grep -v '^$'

echo "--- Personnalisation : identité, textes, notification transmis à l'app"
psql "$VIDE" -tAc "select case when public.app_config() ? 'brand' and public.app_config()->'brand' = 'null'::jsonb then 'OK  sans réglage, l''app garde son identité d''origine' else 'ÉCHEC  identité par défaut' end"
psql "$VIDE" -qc "insert into app_settings (key, value) values ('BRAND', '{\"name\":\"Brief\",\"colors\":{\"violet\":\"#E0457B\"}}'), ('NOTIFICATIONS', 'pas du json')"
psql "$VIDE" -tAc "select case when public.app_config()->'brand'->>'name' = 'Brief' and public.app_config()->'notifications' = 'null'::jsonb then 'OK  identité transmise, réglage abîmé ignoré sans casser l''app' else 'ÉCHEC  app_config personnalisation' end"
psql "$VIDE" -qc "insert into app_settings (key, value) values ('SMTP_PASS_KEY', 'secret-smtp')"
psql "$VIDE" -tAc "select case when public.app_config()::text not like '%secret-smtp%' and (select count(*) from setting_keys where key in ('BRAND','APP_TEXTS','NOTIFICATIONS','SMTP_PASS_KEY','MAIL_CONFIRM_BODY')) = 5 then 'OK  réglages d''e-mails acceptés, mot de passe jamais envoyé à l''app' else 'ÉCHEC  clés de personnalisation' end"
npx tsx test/mail.ts
npx tsx test/tdm.ts

echo "--- Règles de l'app réglables dans le back office"
psql "$VIDE" -qc "insert into app_settings (key, value) values ('APP_RULES', '{\"default_quota\":16,\"ad_every\":8}'), ('NUDGES', '{\"premium\":{\"enabled\":false}}')"
psql "$VIDE" -tAc "select case when (public.app_config()->'rules'->>'ad_every')::int = 8 and (public.app_config()->'nudges'->'premium'->>'enabled') = 'false' then 'OK  règles de l''app et rappels compte / Premium transmis à l''app' else 'ÉCHEC  règles de l''app' end"
psql "$VIDE" -tAc "select case when public.setting_int('COMMENT_RATE', 5, 1, 60) = 5 and public.setting_int('REPORTS_TO_HIDE', 3, 0, 50) = 3 then 'OK  garde-fous des commentaires : 5 par minute et masquage au 3e signalement par défaut' else 'ÉCHEC  garde-fous par défaut' end"
psql "$VIDE" -qc "insert into app_settings (key, value) values ('COMMENT_RATE', '500'), ('REPORTS_TO_HIDE', 'abc')"
psql "$VIDE" -tAc "select case when public.setting_int('COMMENT_RATE', 5, 1, 60) = 60 and public.setting_int('REPORTS_TO_HIDE', 3, 0, 50) = 3 then 'OK  garde-fous réglés : valeur trop grande bornée, valeur abîmée ignorée' else 'ÉCHEC  garde-fous réglés' end"

echo "--- Santé du jour et historique des réglages"
psql "$DB" -tAc "select case when jsonb_array_length(public.health()) = 4 and public.health()->0->>'area' = 'Moteur' then 'OK  santé du jour : quatre voyants, lisibles par le moteur pour l''alerte e-mail' else 'ÉCHEC  santé du jour' end"
psql "$DB" -tAc "select case when public.health()->2->>'problem' like '% erreurs de l''app%' then 'OK  alerte à partir de 5 erreurs de l''app en 24 h' else 'ÉCHEC  voyant erreurs de l''app' end"
A=$(psql "$DB" -tAc "select id from profiles where role = 'admin' limit 1")
psql "$DB" -qAt -o /dev/null -c "begin; select set_config('request.jwt.claim.sub', '$A', true); select set_setting('COMMENT_RATE', '7'); select set_setting('COMMENT_RATE', '9'); select set_setting('ANTHROPIC_API_KEY', 'sk-secret'); commit;"
psql "$DB" -qAt -o /dev/null -c "insert into app_settings (key, value) values ('MAIL_SYNCED', '{}') on conflict (key) do update set value = '{\"x\":1}'"
psql "$DB" -tAc "select case when (select count(*) from setting_history where key = 'COMMENT_RATE') = 2 and (select old_value from setting_history order by id desc limit 1) = '7'
  and not exists (select 1 from setting_history where key in ('ANTHROPIC_API_KEY', 'MAIL_SYNCED') or new_value like '%secret%')
  then 'OK  historique des réglages : valeur d''avant gardée, ni clés secrètes ni écritures du moteur' else 'ÉCHEC  historique des réglages' end"

echo "--- Sécurité (0049)"
U=$(psql "$DB" -tAc "select id from profiles where role = 'reader' and pseudo is not null and not banned limit 1")
psql "$DB" -qc "update profiles set premium = true, premium_until = now() - interval '1 day' where id = '$U'"
psql "$DB" -qtA -o /dev/null -c "begin; set local request.jwt.claim.sub = '$U'; set local role authenticated; update profiles set premium_until = null, created_at = '2000-01-01' where id = '$U'; commit;"
psql "$DB" -tAc "select case when premium_until < now() and created_at > '2001-01-01' then 'OK  un lecteur ne change ni sa fin de Premium ni sa date d''inscription' else 'ÉCHEC  fin de Premium modifiable par le lecteur' end from profiles where id = '$U'"
psql "$DB" -qc "update profiles set premium = false, premium_until = null where id = '$U'"
psql "$DB" -qtAc "begin; set local request.jwt.claim.sub = '$U'; set local role authenticated;
  insert into comments (article_id, user_id, text, created_at) select id, '$U', 'antidaté', '2000-01-01' from articles where status = 'published' limit 1 returning case when created_at > now() - interval '1 minute' then 'OK  commentaire daté par le serveur, pas par le lecteur' else 'ÉCHEC  commentaire antidaté' end; rollback;" | grep -E '^(OK|ÉCHEC)'
psql "$DB" -tAc "select public.ping('x'); select case when not exists (select 1 from visits where device = 'x') then 'OK  identifiant d''appareil trop court ignoré' else 'ÉCHEC  ping sans contrôle' end" | grep -E '^(OK|ÉCHEC)'

echo "--- Sécurité, suite (0050)"
OLD=$(psql "$DB" -tAc "select (current_date - 20)::text")
psql "$DB" -qc "insert into editions (date) values ('$OLD') on conflict do nothing" -c "update articles set edition_date = '$OLD' where id = (select id from articles where status = 'published' limit 1)"
P=$(psql "$DB" -tAc "select id from profiles where role = 'reader' and pseudo is not null and not banned limit 1")
psql "$DB" -tAc "begin; set local role anon; select case when not exists (select 1 from articles where edition_date = '$OLD') and exists (select 1 from articles where status = 'published') then 'OK  ancien jour fermé sans Premium, jours récents ouverts' else 'ÉCHEC  anciens jours lisibles sans Premium' end; rollback;" | grep -E '^(OK|ÉCHEC)'
psql "$DB" -qc "update profiles set premium = true, premium_until = null where id = '$P'"
psql "$DB" -tAc "begin; set local request.jwt.claim.sub = '$P'; set local role authenticated; select case when exists (select 1 from articles where edition_date = '$OLD') then 'OK  Premium lit les anciens jours' else 'ÉCHEC  Premium bloqué' end; rollback;" | grep -E '^(OK|ÉCHEC)'
psql "$DB" -qc "update profiles set premium = false where id = '$P'"
A1=$(psql "$DB" -tAc "select id from articles where status = 'published' and not sensitive and edition_date > current_date - 7 limit 1")
PS=$(psql "$DB" -tAc "select pseudo from profiles where id = '$P'")
G=$(psql "$DB" -tAc "begin; set local request.jwt.claim.sub = '$P'; set local role authenticated; select public.create_gift('$A1', '  Lis ça  '); commit;" | grep -E '^[0-9a-f-]{36}$')
psql "$DB" -tAc "begin; set local role anon; select case when public.gift('$G')->>'mot' = 'Lis ça' and public.gift('$G')->>'de' = '$PS' and public.gift(gen_random_uuid()) is null then 'OK  info offerte : petit mot et pseudo gardés par la base' else 'ÉCHEC  info offerte' end; rollback;" | grep -E '^(OK|ÉCHEC)'
{ psql "$DB" -tAc "select public.create_gift('$A1', 'connard')" 2>&1 || true; } | grep -q "mot interdit" && echo "OK  petit mot insultant refusé" || echo "ÉCHEC  petit mot insultant accepté"
{ psql "$DB" -qc "update profiles set prefs = jsonb_build_object('x', repeat('a', 20000)) where id = '$P'" 2>&1 || true; } | grep -q "profiles_prefs_size" && echo "OK  réglages d'un compte limités à 16 Ko" || echo "ÉCHEC  taille des réglages"
