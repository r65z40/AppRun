-- Éditions précédentes : les jours qui ont au moins une info en ligne.
-- Avant, l'app lisait editions.status = 'published', posé seulement en fin de passage du matin :
-- un passage raté ou en attente (« building », « ready ») cachait la veille, même si ses infos étaient en ligne.
create or replace function public.edition_dates() returns setof date
language sql stable security definer set search_path = public as $$
  select distinct edition_date from public.articles
   where status = 'published' and edition_date < (now() at time zone 'Europe/Paris')::date
   order by edition_date desc limit 365;
$$;
grant execute on function public.edition_dates() to anon, authenticated;
