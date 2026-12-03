// Lecture de la vraie édition du jour dans Supabase (API REST publique, lecture seule).
// Sans configuration ou sans réseau, l'app garde le contenu de démonstration.
import { FLASHES, PHOTOS, RUBRICS, RUBRIC_LIST } from './content';
import { C } from './theme';
import type { Article, Flash, Rubric } from './types';
import { dayLabel, isoDay } from './dates';
import { RECAP } from './brand';
import { readOffline, saveOffline } from './offline';
import { Image } from 'expo-image';

const URL = process.env.EXPO_PUBLIC_SUPABASE_URL;
const KEY = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

export const remoteConfigured = !!(URL && KEY);

type Row = {
  id: string;
  rubric_id: string;
  rank: number;
  importance: number;
  essential: boolean;
  sensitive?: boolean;
  title: string;
  key_sentence: string;
  facts: { text: string; source: string; url: string }[];
  summary: string[];
  matters?: string | null;
  angles?: { source: string; text: string }[] | null;
  photo_tag: string | null;
  photo_url: string | null;
  photo_credit?: string | null;
  published_at: string | null;
  created_at: string;
};
type Stat = { article_id: string; likes: number; dislikes?: number; views?: number; comments: number };

// Nouvelle clé « publishable » (sb_publishable_…) : seulement dans apikey. Ancienne clé « anon » (JWT) : aussi en Bearer.
const headers = (): Record<string, string> => (KEY!.startsWith('sb_') ? { apikey: KEY! } : { apikey: KEY!, Authorization: `Bearer ${KEY}` });

async function get<T>(path: string, signal: AbortSignal): Promise<T> {
  const r = await fetch(`${URL}/rest/v1/${path}`, { headers: headers(), signal });
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  return r.json() as Promise<T>;
}

const hour = (iso: string) => {
  const d = new Date(iso);
  const p = new Intl.DateTimeFormat('fr-FR', { timeZone: 'Europe/Paris', hour: 'numeric', minute: '2-digit' }).formatToParts(d);
  const h = p.find((x) => x.type === 'hour')?.value ?? '';
  const m = p.find((x) => x.type === 'minute')?.value ?? '';
  return `${Number(h)} h ${m}`;
};

/** Une ligne de la base en info de l'app. */
function toArticle(a: Row, s?: Stat, emojis?: Record<string, number>): Article {
  const media = [...new Set(a.facts.map((f) => f.source))];
  return {
    id: a.id,
    title: a.title,
    hour: hour(a.published_at ?? a.created_at),
    day: dayLabel(a.published_at ?? a.created_at),
    at: a.published_at ?? a.created_at,
    key: a.key_sentence,
    facts: a.facts.map((f) => ({ text: f.text, source: f.source, doc: f.url })),
    photo: a.photo_url ? { uri: a.photo_url } : (PHOTOS as Record<string, number>)[a.photo_tag ?? ''] ?? null,
    grad: null,
    likes: s?.likes ?? 0,
    dislikes: s?.dislikes ?? 0,
    views: s?.views ?? 0,
    comments: s?.comments ?? 0,
    summary: a.summary,
    matters: a.matters ?? undefined,
    angles: a.angles ?? undefined,
    essential: a.essential,
    sensitive: !!a.sensitive,
    importance: a.importance,
    emojis: emojis ?? {},
    media: `D'après ${media.join(', ')}`,
    credit: a.photo_url ? a.photo_credit ?? undefined : undefined,
  };
}

/** Jour spécial de loadEdition : le récap de la semaine. */
export const WEEK = 'semaine';
/** Note d'une info pour le récap, sans IA : son importance, puis ce que les lecteurs en ont fait (réactions rapportées aux vues). */
export const weekScore = (importance: number, s?: { likes?: number; dislikes?: number; comments?: number; views?: number }) => importance + (3 * ((s?.likes ?? 0) + 2 * (s?.comments ?? 0) - (s?.dislikes ?? 0))) / Math.max(10, s?.views ?? 0);

/** Charge l'édition du jour donné (sinon la dernière publiée, ou WEEK = récap des 7 derniers jours) et remplace le contenu de démo. Renvoie la date ou null. */
export async function loadEdition(day: string | null = null, timeoutMs = 4000): Promise<string | null> {
  if (!remoteConfigured) return null;
  const ctl = new AbortController();
  const t = setTimeout(() => ctl.abort(), timeoutMs);
  try {
    // Dernier jour qui a au moins une info en ligne : l'édition du jour s'affiche dès ses premières cartes,
    // sans attendre la fin du passage (avant, l'app gardait celle de la veille, datée d'aujourd'hui).
    const week = day === WEEK;
    const eds = day ? [{ edition_date: day }] : await get<{ edition_date: string }[]>('articles?select=edition_date&status=eq.published&order=edition_date.desc&limit=1', ctl.signal);
    if (!eds.length) return null;
    const date = eds[0].edition_date;
    const [found, rubs] = await Promise.all([
      get<Row[]>(week ? `articles?select=*&edition_date=gte.${isoDay(-6)}&status=eq.published&order=importance.desc&limit=80` : `articles?select=*&edition_date=eq.${date}&status=eq.published&order=rank.asc`, ctl.signal),
      get<{ id: string; name: string }[]>('rubrics?select=id,name&active=eq.true&order=position.asc', ctl.signal),
    ]);
    let rows = found;
    if (!rows.length) return null;
    // Toujours les infos les plus importantes en tête, puis les plus récentes (l'édition se complète dans la journée).
    const at = (a: Row) => a.published_at ?? a.created_at;
    if (!week) rows.sort((a, b) => b.importance - a.importance || at(b).localeCompare(at(a)));
    // Compteurs des seules infos du jour : sans filtre, la base recalculait toutes les infos depuis le début (et coupait à 1 000).
    const ids = `article_id=in.(${rows.map((r) => r.id).join(',')})`;
    const [stats, emo] = await Promise.all([
      get<Stat[]>(`article_stats?select=article_id,likes,dislikes,views,comments&${ids}`, ctl.signal)
        // Base pas encore à jour (sans la colonne views) : on garde au moins les likes.
        .catch(() => get<Stat[]>(`article_stats?select=article_id,likes,comments&${ids}`, ctl.signal))
        .catch(() => [] as Stat[]),
      get<{ article_id: string; emoji: string; n: number }[]>(`article_emoji_stats?select=article_id,emoji,n&${ids}`, ctl.signal).catch(() => []),
    ]);
    const emojis = new Map<string, Record<string, number>>();
    emo.forEach((e) => emojis.set(e.article_id, { ...emojis.get(e.article_id), [e.emoji]: e.n }));
    RUBRIC_LIST.splice(0, RUBRIC_LIST.length, ...rubs);
    const st = new Map(stats.map((s) => [s.article_id, s]));
    if (week) rows = rows.sort((a, b) => weekScore(b.importance, st.get(b.id)) - weekScore(a.importance, st.get(a.id))).slice(0, RECAP.count);
    const next: Rubric[] = rubs.map((r) => ({
      id: r.id,
      name: r.name,
      items: rows.filter((a) => a.rubric_id === r.id).map((a) => toArticle(a, st.get(a.id), emojis.get(a.id))),
    })).filter((r) => r.items.length);
    // Les infos sans photo prennent un dégradé de la palette.
    const grads = [[C.violet, C.blue, C.pink, C.night2], [C.blue, C.violet, C.sky, C.night3]];
    next.forEach((r, i) => r.items.forEach((a) => { if (!a.photo) a.grad = grads[i % 2]; }));
    RUBRICS.splice(0, RUBRICS.length, ...next);
    if (!day) {
      saveOffline(JSON.stringify({ date, rubs, next }));
      // Les photos aussi, sur le disque : l'édition s'affiche complète même sans réseau.
      Image.prefetch(rows.flatMap((a) => (a.photo_url ? [a.photo_url] : [])), 'disk').catch(() => {});
    }
    return date;
  } catch {
    // Sans réseau : la dernière édition reçue plutôt que le contenu de démo.
    return day ? null : loadSaved();
  } finally {
    clearTimeout(t);
  }
}

/** Remet la dernière édition gardée sur le téléphone, sans réseau. Renvoie sa date ou null. */
export async function loadSaved(): Promise<string | null> {
  if (!remoteConfigured) return null;
  try {
    const o = JSON.parse((await readOffline()) ?? 'null') as { date: string; rubs: typeof RUBRIC_LIST; next: Rubric[] } | null;
    if (!o) return null;
    RUBRIC_LIST.splice(0, RUBRIC_LIST.length, ...o.rubs);
    RUBRICS.splice(0, RUBRICS.length, ...o.next);
    return o.date;
  } catch { return null; }
}

/** Une info d'une édition précédente (ouverte depuis la frise d'un sujet suivi). Null si introuvable ou hors ligne. */
export async function loadArticle(id: string): Promise<Article | null> {
  if (!remoteConfigured) return null;
  const ctl = new AbortController();
  const t = setTimeout(() => ctl.abort(), 4000);
  try {
    const [row] = await get<Row[]>(`articles?select=*&id=eq.${id}&status=eq.published`, ctl.signal);
    if (!row) return null;
    const [s] = await get<Stat[]>(`article_stats?select=article_id,likes,dislikes,views,comments&article_id=eq.${id}`, ctl.signal).catch(() => []);
    const a = toArticle(row, s);
    if (!a.photo) a.grad = [C.violet, C.blue, C.pink, C.night2];
    return a;
  } catch {
    return null;
  } finally {
    clearTimeout(t);
  }
}

/** Jours des éditions passées, de la plus récente à la plus ancienne (« 2026-11-23 »). */
export async function loadEditionDates(): Promise<string[]> {
  if (!remoteConfigured) return [];
  const ctl = new AbortController();
  const t = setTimeout(() => ctl.abort(), 4000);
  try {
    // Jours ayant au moins une info en ligne (migration 0042) ; base pas encore à jour : les éditions terminées.
    const r = await fetch(`${URL}/rest/v1/rpc/edition_dates`, { method: 'POST', headers: { ...headers(), 'Content-Type': 'application/json' }, body: '{}', signal: ctl.signal });
    if (r.ok) return await r.json();
    const rows = await get<{ date: string }[]>('editions?select=date&status=eq.published&order=date.desc&limit=365', ctl.signal);
    return rows.map((r) => r.date);
  } catch {
    return [];
  } finally {
    clearTimeout(t);
  }
}

/** Réglages publics de l'équipe : commentaires ou réactions emoji. */
export async function loadConfig(): Promise<{ commentsMode: 'comments' | 'emoji' } | null> {
  if (!remoteConfigured) return null;
  try {
    const r = await fetch(`${URL}/rest/v1/rpc/app_config`, { method: 'POST', headers: { ...headers(), 'Content-Type': 'application/json' }, body: '{}' });
    if (!r.ok) return null;
    const j = await r.json();
    return { commentsMode: j?.comments_mode === 'emoji' ? 'emoji' : 'comments' };
  } catch {
    return null;
  }
}

export type AppMessage = { id: string; title: string; body: string; audience: 'all' | 'free' | 'premium' | 'guests' | 'members' };
/** Messages de l'équipe à afficher à l'ouverture (déjà filtrés : en ligne et pas expirés). */
export async function loadMessages(): Promise<AppMessage[]> {
  if (!remoteConfigured) return [];
  const ctl = new AbortController();
  const t = setTimeout(() => ctl.abort(), 4000);
  try {
    return await get<AppMessage[]>('app_messages?select=id,title,body,audience&order=created_at.desc&limit=10', ctl.signal);
  } catch {
    return [];
  } finally {
    clearTimeout(t);
  }
}

type FlashRow = { id: string; title: string; sentence: string; sources: { source: string; url: string }[]; published_at: string; sensitive?: boolean };

/** Dernière minute : remplace les flashs de démo par les vrais. Renvoie true si la liste a changé. */
export async function loadFlashes(timeoutMs = 4000): Promise<boolean> {
  if (!remoteConfigured) return false;
  const ctl = new AbortController();
  const t = setTimeout(() => ctl.abort(), timeoutMs);
  try {
    const rows = await get<FlashRow[]>('flashes?select=id,title,sentence,sources,published_at,sensitive&status=eq.published&order=published_at.desc&limit=30', ctl.signal);
    const next: Flash[] = rows.map((r) => ({ flash: true, id: `flash-${r.id}`, title: r.title, sentence: r.sentence, at: r.published_at, sources: r.sources ?? [], sensitive: !!r.sensitive }));
    const same = next.length === FLASHES.length && next.every((f, i) => f.id === FLASHES[i].id && f.title === FLASHES[i].title && f.sentence === FLASHES[i].sentence && f.sensitive === FLASHES[i].sensitive);
    if (same) return false;
    FLASHES.splice(0, FLASHES.length, ...next);
    return true;
  } catch {
    return false;
  } finally {
    clearTimeout(t);
  }
}

// Avec une vraie base, on n'affiche jamais les flashs de démonstration.
if (remoteConfigured) FLASHES.splice(0, FLASHES.length);
