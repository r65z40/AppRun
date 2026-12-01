-- Changer de pseudo : une fois toutes les 6 semaines (demande de fen, 01/12).
-- Choisir son premier pseudo ne compte pas, et le premier changement est libre (corriger une faute après l'inscription).
-- L'équipe peut débloquer un membre depuis sa fiche (back office).
alter table public.profiles add column if not exists pseudo_changed_at timestamptz;

create or replace function public.pseudo_limit() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is distinct from new.id then return new; end if; -- équipe et moteur : pas de limite
  new.pseudo_changed_at := old.pseudo_changed_at;                  -- le membre ne touche pas à la date
  if new.pseudo is distinct from old.pseudo and old.pseudo is not null then
    if old.pseudo_changed_at > now() - interval '42 days' then
      raise exception 'Vous pourrez changer de pseudo à partir du %', to_char((old.pseudo_changed_at + interval '42 days') at time zone 'Europe/Paris', 'DD/MM/YYYY');
    end if;
    new.pseudo_changed_at := now();
  end if;
  return new;
end $$;
drop trigger if exists profiles_pseudo_limit on public.profiles;
create trigger profiles_pseudo_limit before update on public.profiles for each row execute function public.pseudo_limit();

create or replace function public.unlock_pseudo(uid uuid) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_moderator() then raise exception 'Réservé à l''équipe'; end if;
  update public.profiles set pseudo_changed_at = null where id = uid;
  insert into public.audit_log (actor, action, target)
  select auth.uid(), 'Changement de pseudo débloqué', coalesce(pseudo, 'lecteur sans pseudo') from public.profiles where id = uid;
end $$;
revoke all on function public.unlock_pseudo(uuid) from public, anon;
grant execute on function public.unlock_pseudo(uuid) to authenticated;
