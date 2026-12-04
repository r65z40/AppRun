-- Newsletter et notifications push gérées depuis le back office (pages Lecteurs > Newsletter et > Notifications push).
-- Le moteur (workflow Dernière minute, toutes les 20 min, ou tout de suite avec « Envoyer maintenant ») envoie
-- ce qui est prévu : e-mails par le serveur d'envoi réglé dans Personnalisation > E-mails, notifications par Expo
-- aux téléphones déjà connus (push_devices, migration 0024).

-- 1. Abonnés --------------------------------------------------------------------------------------------
create table if not exists public.newsletter_subscribers (
  email text primary key check (char_length(email) <= 254 and email = lower(email) and email ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  user_id uuid references auth.users (id) on delete cascade, -- compte supprimé : l'abonnement part avec lui
  token uuid not null unique default gen_random_uuid(),       -- lien de désabonnement de chaque e-mail
  subscribed boolean not null default true,                    -- false = désabonné, gardé pour ne pas le réinscrire par erreur
  source text not null default 'app',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.newsletter_subscribers enable row level security;
revoke all on public.newsletter_subscribers from anon, authenticated;
drop policy if exists newsletter_admin on public.newsletter_subscribers;
create policy newsletter_admin on public.newsletter_subscribers for all using (public.is_admin()) with check (public.is_admin());
grant select, insert, update, delete on public.newsletter_subscribers to authenticated;

-- Le lecteur connecté : est-il abonné ? (case « Recevoir la newsletter » de Mon compte)
create or replace function public.newsletter_me() returns boolean
language sql stable security definer set search_path = public as $$
  select coalesce((select n.subscribed from public.newsletter_subscribers n
                     join auth.users u on lower(u.email) = n.email where u.id = auth.uid()), false);
$$;
revoke all on function public.newsletter_me() from public, anon;
grant execute on function public.newsletter_me() to authenticated;

create or replace function public.newsletter_set(on_ boolean) returns boolean
language plpgsql security definer set search_path = public as $$
declare e text := (select lower(email) from auth.users where id = auth.uid());
begin
  if e is null then raise exception 'Connectez-vous d''abord'; end if;
  insert into public.newsletter_subscribers (email, user_id, subscribed, source) values (e, auth.uid(), on_, 'app')
  on conflict (email) do update set subscribed = on_, user_id = auth.uid(), updated_at = now();
  return on_;
end $$;
revoke all on function public.newsletter_set(boolean) from public, anon;
grant execute on function public.newsletter_set(boolean) to authenticated;

-- Lien « Se désabonner » de chaque e-mail (sans compte).
create or replace function public.newsletter_unsubscribe(t uuid) returns boolean
language sql security definer set search_path = public as $$
  with u as (update public.newsletter_subscribers set subscribed = false, updated_at = now() where token = t returning 1)
  select exists (select 1 from u);
$$;
grant execute on function public.newsletter_unsubscribe(uuid) to anon, authenticated;

-- 2. Envois : newsletters et notifications push -----------------------------------------------------------
create table if not exists public.broadcasts (
  id bigint generated always as identity primary key,
  kind text not null check (kind in ('mail', 'push')),
  title text not null check (char_length(title) between 1 and 150),  -- objet de l'e-mail ou titre de la notification
  body text not null default '' check (char_length(body) <= 20000),
  -- Push : mêmes publics que les messages (0010) ; test = seulement l'auteur (e-mail, ou ses téléphones).
  audience text not null default 'all' check (audience in ('all', 'free', 'premium', 'guests', 'members', 'test')),
  topic text,                     -- push : seulement les lecteurs qui suivent ce sujet
  send_at timestamptz,            -- null = brouillon
  status text not null default 'draft' check (status in ('draft', 'scheduled', 'sending', 'sent', 'failed')),
  sent int not null default 0,
  failed int not null default 0,
  opened int not null default 0,  -- push : notifications touchées
  error text,
  created_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  sent_at timestamptz
);
create index if not exists broadcasts_due on public.broadcasts (send_at) where status = 'scheduled';
alter table public.broadcasts enable row level security;
revoke all on public.broadcasts from anon, authenticated;
drop policy if exists broadcasts_admin on public.broadcasts;
create policy broadcasts_admin on public.broadcasts for all using (public.is_admin()) with check (public.is_admin());
grant select, insert, update, delete on public.broadcasts to authenticated;
-- L'auteur est noté par la base, pas par le navigateur.
create or replace function public.broadcast_author() returns trigger
language plpgsql security definer set search_path = public as $$
begin new.created_by := coalesce(auth.uid(), new.created_by); return new; end $$;
drop trigger if exists broadcast_author on public.broadcasts;
create trigger broadcast_author before insert on public.broadcasts for each row execute function public.broadcast_author();

-- Pour le moteur : les envois dont l'heure est passée, notés « en cours » pour ne partir qu'une fois.
create or replace function public.take_broadcasts() returns setof public.broadcasts
language sql security definer set search_path = public as $$
  update public.broadcasts set status = 'sending'
   where status = 'scheduled' and send_at <= now() returning *;
$$;
revoke all on function public.take_broadcasts() from public, anon, authenticated;

-- Pour le moteur : à qui envoyer. E-mail : adresse + lien de désabonnement. Push : jeton du téléphone.
create or replace function public.broadcast_targets(b bigint) returns table (target text, token text)
language plpgsql stable security definer set search_path = public as $$
declare r public.broadcasts := (select x from public.broadcasts x where x.id = b);
begin
  if r.kind = 'mail' then
    if r.audience = 'test' then
      return query select lower(u.email), null::text from auth.users u where u.id = r.created_by and u.email is not null;
    else
      return query select n.email, n.token::text from public.newsletter_subscribers n where n.subscribed;
    end if;
  else
    return query
    select distinct pd.token, null::text
      from public.push_devices pd
      left join public.profiles p on p.id = pd.user_id
     where case r.audience
             when 'test' then pd.user_id = r.created_by
             when 'free' then not coalesce(p.premium and (p.premium_until is null or p.premium_until > now()), false)
             when 'premium' then coalesce(p.premium and (p.premium_until is null or p.premium_until > now()), false)
             when 'guests' then pd.user_id is null
             when 'members' then pd.user_id is not null
             else true end
       and (r.topic is null or r.audience = 'test' or exists (select 1 from public.topic_follows f
             where f.topic = r.topic and (f.who = pd.user_id::text or (f.who = 'd:' || pd.device and pd.user_id is null))));
  end if;
end $$;
revoke all on function public.broadcast_targets(bigint) from public, anon, authenticated;

-- Notification touchée sur le téléphone : comptée (une notification envoyée il y a moins de 7 jours).
create or replace function public.broadcast_opened(b bigint) returns void
language sql security definer set search_path = public as $$
  update public.broadcasts set opened = opened + 1
   where id = b and kind = 'push' and status = 'sent' and sent_at > now() - interval '7 days' and opened < sent;
$$;
grant execute on function public.broadcast_opened(bigint) to anon, authenticated;

-- « Envoyer maintenant » : lance tout de suite le passage d'envoi (sinon il part au prochain passage, 20 min au plus).
create or replace function public.send_now() returns boolean
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'Réservé aux administrateurs'; end if;
  if not exists (select 1 from public.app_settings where key = 'GITHUB_DISPATCH_KEY' and value <> '') or to_regnamespace('net') is null
     or exists (select 1 from public.dispatch_log where workflow = 'flash.yml envois' and at > now() - interval '1 minute') then
    return false;
  end if;
  perform public.dispatch_workflow('flash.yml', '{"mode": "envois"}');
  return true;
end $$;
revoke all on function public.send_now() from public, anon;
grant execute on function public.send_now() to authenticated;

-- 3. Chiffres du back office --------------------------------------------------------------------------------
create or replace function public.broadcast_stats() returns jsonb
language plpgsql stable security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'Réservé aux administrateurs'; end if;
  return jsonb_build_object(
    'subscribers', (select count(*) from public.newsletter_subscribers where subscribed),
    'new_30', (select count(*) from public.newsletter_subscribers where subscribed and created_at > now() - interval '30 days'),
    'left_30', (select count(*) from public.newsletter_subscribers where not subscribed and updated_at > now() - interval '30 days'),
    'phones', (select count(*) from public.push_devices),
    'topics', coalesce((select jsonb_agg(distinct topic order by topic) from public.topic_follows), '[]'));
end $$;
revoke all on function public.broadcast_stats() from public, anon;
grant execute on function public.broadcast_stats() to authenticated;
