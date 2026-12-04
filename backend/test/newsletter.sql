-- Newsletter et notifications push : abonnement, désabonnement, ciblage, envoi une seule fois, droits.
\set QUIET on
\set ON_ERROR_STOP on
\echo --- Newsletter et notifications push
insert into auth.users (id, email) values ('00000000-0000-0000-0000-000000000051', 'Lea@Test.fr'), ('00000000-0000-0000-0000-000000000052', 'chef-nl@test.fr'),
  ('00000000-0000-0000-0000-000000000053', 'prem@test.fr') on conflict do nothing;
update profiles set role = 'admin' where id = '00000000-0000-0000-0000-000000000052';
update profiles set premium = true where id = '00000000-0000-0000-0000-000000000053';

set request.jwt.claim.sub = '00000000-0000-0000-0000-000000000051';
select newsletter_set(true) \gset
select case when newsletter_me() and exists (select 1 from newsletter_subscribers where email = 'lea@test.fr' and subscribed)
  then 'OK  le lecteur s''abonne depuis Mon compte' else 'ÉCHEC  abonnement' end;
reset request.jwt.claim.sub;
select newsletter_unsubscribe(token) from newsletter_subscribers where email = 'lea@test.fr' \gset
select case when :'newsletter_unsubscribe' = 't' and not (select subscribed from newsletter_subscribers where email = 'lea@test.fr')
  then 'OK  lien de désabonnement de l''e-mail' else 'ÉCHEC  désabonnement' end;
set role anon;
select case when not has_table_privilege('anon', 'newsletter_subscribers', 'select') and not has_function_privilege('anon', 'take_broadcasts()', 'execute')
  then 'OK  liste des abonnés et envois fermés au public' else 'ÉCHEC  droits newsletter' end;
reset role;

-- Ciblage des notifications : un téléphone sans compte, un gratuit, un Premium.
select register_push('tel-nl-anonyme', 'ExponentPushToken[nl-anon]', 'ios');
set request.jwt.claim.sub = '00000000-0000-0000-0000-000000000051';
select register_push('tel-nl-gratuit', 'ExponentPushToken[nl-free]', 'ios');
set request.jwt.claim.sub = '00000000-0000-0000-0000-000000000053';
select register_push('tel-nl-premium', 'ExponentPushToken[nl-prem]', 'android');
reset request.jwt.claim.sub;
select follow_topic('tel-nl-anonyme', 'Ukraine', true) \gset
set request.jwt.claim.sub = '00000000-0000-0000-0000-000000000052';
insert into broadcasts (kind, title, audience, send_at, status) values
  ('push', 'P', 'premium', now(), 'scheduled'), ('push', 'G', 'free', now(), 'scheduled'),
  ('push', 'U', 'all', now(), 'scheduled'), ('mail', 'Plus tard', 'all', now() + interval '1 day', 'scheduled');
update broadcasts set topic = 'Ukraine' where title = 'U';
reset request.jwt.claim.sub;
select case when (select string_agg(target, ',') from broadcast_targets((select id from broadcasts where title = 'P'))) = 'ExponentPushToken[nl-prem]'
  and (select count(*) from broadcast_targets((select id from broadcasts where title = 'G')) where target like '%nl-%') = 2
  and (select string_agg(target, ',') from broadcast_targets((select id from broadcasts where title = 'U')) where target like '%nl-%') = 'ExponentPushToken[nl-anon]'
  and (select created_by from broadcasts where title = 'P') = '00000000-0000-0000-0000-000000000052'
  then 'OK  notifications ciblées : Premium, gratuits, lecteurs d''un sujet suivi' else 'ÉCHEC  ciblage des notifications' end;
select case when (select count(*) from take_broadcasts()) = 3 and (select count(*) from take_broadcasts()) = 0
  then 'OK  envoi pris une seule fois, envoi programmé attendu' else 'ÉCHEC  prise des envois' end;
update broadcasts set status = 'sent', sent = 1, sent_at = now() where title = 'P';
select broadcast_opened(id) from broadcasts where title = 'P';
select broadcast_opened(id) from broadcasts where title = 'P';
select case when (select opened from broadcasts where title = 'P') = 1 then 'OK  notification touchée comptée, jamais plus que d''envoyées' else 'ÉCHEC  ouvertures' end;
delete from broadcasts;
