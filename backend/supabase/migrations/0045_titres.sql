-- Section TITRES (01/12) : « Dernière minute » mise de côté pour le moment, et l'édition n'est plus complétée
-- toutes les heures, pour économiser l'IA. Tout se réactive dans le back office (IA > Dernière minute / Édition).
insert into public.app_settings (key, value) values ('FLASH_ENABLED', '0'), ('LIVE_UPDATES', '0')
on conflict (key) do update set value = excluded.value;

-- L'app masque l'onglet Dernière minute quand le moteur est coupé (même règle que le moteur : vide = activée).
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
    'recognition', public.recognition_conf()
  );
$$;
grant execute on function public.app_config() to anon, authenticated;
