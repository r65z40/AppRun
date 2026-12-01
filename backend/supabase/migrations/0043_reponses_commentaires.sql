-- Répondre à un commentaire, sur un seul niveau : une réponse à une réponse s'accroche au commentaire d'origine.
-- Une réponse est un commentaire comme un autre : mêmes garde-fous (pseudo, 5/min, mots interdits, compte suspendu ou coupé).
alter table public.comments add column if not exists parent_id uuid references public.comments (id) on delete cascade;
create index if not exists comments_parent on public.comments (parent_id) where parent_id is not null;

create or replace function public.comment_parent() returns trigger
language plpgsql set search_path = public as $$
declare p public.comments;
begin
  if new.parent_id is null then return new; end if;
  select * into p from public.comments where id = new.parent_id;
  if p.id is null or p.article_id <> new.article_id or p.status <> 'visible' then
    raise exception 'Ce commentaire n''est plus disponible.';
  end if;
  new.parent_id := coalesce(p.parent_id, p.id);
  return new;
end $$;
drop trigger if exists comments_parent on public.comments;
create trigger comments_parent before insert on public.comments for each row execute function public.comment_parent();

-- Même lecture qu'avant (0022), avec le commentaire d'origine de chaque réponse.
drop function if exists public.article_comments(uuid);
create function public.article_comments(aid uuid)
returns table (id uuid, text text, pseudo text, created_at timestamptz, likes int, dislikes int, mine smallint, own boolean, premium boolean, badges jsonb, parent_id uuid)
language sql stable security definer set search_path = public as $$
  select c.id, c.text, coalesce(p.pseudo, 'lecteur'), c.created_at,
         coalesce(sum(case when v.value = 1 then 1 else 0 end), 0)::int,
         coalesce(sum(case when v.value = -1 then 1 else 0 end), 0)::int,
         coalesce(max(case when v.user_id = auth.uid() then v.value end), 0)::smallint,
         coalesce(c.user_id = auth.uid(), false),
         coalesce(p.premium, false),
         case when coalesce(p.show_badges, true) then public.badges_of(c.user_id) else '[]'::jsonb end,
         c.parent_id
    from public.comments c
    join public.articles a on a.id = c.article_id and a.status = 'published'
    left join public.profiles p on p.id = c.user_id
    left join public.comment_votes v on v.comment_id = c.id
   where c.article_id = aid and c.status = 'visible'
     and not exists (select 1 from public.blocks b where b.user_id = auth.uid() and b.blocked_id = c.user_id)
   group by c.id, p.pseudo, p.premium, p.show_badges
   order by c.created_at desc
   limit 200;
$$;
grant execute on function public.article_comments(uuid) to anon, authenticated;
