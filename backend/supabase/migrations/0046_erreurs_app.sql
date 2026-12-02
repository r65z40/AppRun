-- Erreurs de l'app (02/12) : l'app envoie elle-même ses erreurs imprévues, visibles dans le back office
-- (Journal > App), au lieu de dépendre de captures d'écran.
create or replace function public.app_error(msg text, detail text default null, device text default null) returns void
language plpgsql security definer set search_path = public as $$
begin
  -- Appelable sans compte : textes coupés et au plus 100 erreurs par heure, pour qu'on ne puisse pas remplir le journal.
  if (select count(*) from public.audit_log where action = 'Erreur dans l''app' and at > now() - interval '1 hour') >= 100 then return; end if;
  insert into public.audit_log (action, target, detail)
  values ('Erreur dans l''app', left(coalesce(device, ''), 80), left(coalesce(msg, '') || coalesce(E'\n' || detail, ''), 1500));
end $$;
revoke all on function public.app_error(text, text, text) from public;
grant execute on function public.app_error(text, text, text) to anon, authenticated;

create or replace function public.admin_audit(lim int default 200)
returns table (at timestamptz, who text, action text, target text, detail text)
language plpgsql stable security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'Réservé aux administrateurs'; end if;
  return query
    select l.at,
           case when l.action = 'Erreur dans l''app' then 'App'
                when l.actor is null then 'IA / moteur'
                else coalesce(p.pseudo, u.email, 'membre de l''équipe') end,
           l.action, l.target, l.detail
      from public.audit_log l left join public.profiles p on p.id = l.actor left join auth.users u on u.id = l.actor
     order by l.at desc limit least(lim, 1000);
end $$;
