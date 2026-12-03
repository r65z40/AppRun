// Comptes lecteurs et communauté, branchés sur Supabase (Auth + API REST).
// Sans base configurée, l'app reste en mode démo et ce module ne fait rien.
import { useEffect, useState } from 'react';
import { Linking, Platform } from 'react-native';
import * as SecureStore from 'expo-secure-store';
import type { Comment, ReaderCard } from './types';

const URL = process.env.EXPO_PUBLIC_SUPABASE_URL;
const KEY = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;
export const accountsOn = !!(URL && KEY);
/** Adresse de la version web (GitHub Pages) : les liens des e-mails y mènent quand on les ouvre depuis le téléphone. */
const WEB = process.env.EXPO_PUBLIC_WEB_URL;
const back = () => {
  const to = Platform.OS === 'web' && typeof location !== 'undefined' ? location.origin + location.pathname : WEB;
  return to ? `?redirect_to=${encodeURIComponent(to)}` : '';
};

/** Ce que le lien d'un e-mail vient de faire (lu au lancement) : choisir un nouveau mot de passe, compte activé, ou lien périmé. */
export type LinkEvent = 'recovery' | 'confirmed' | { error: string } | null;
let linkEvent: LinkEvent = null;
export const takeLinkEvent = () => { const e = linkEvent; linkEvent = null; return e; };

type Session = { access: string; refresh: string; exp: number; uid: string; email: string };
export type Me = { uid: string; email: string; pseudo: string | null; premium: boolean; premiumUntil: string | null; prefs: Record<string, unknown>; showBadges: boolean };
/** Premium en cours : l'échéance est vérifiée ici aussi, sans attendre que le serveur l'éteigne. */
export const isPremium = (m: Me | null) => !!m?.premium && (!m.premiumUntil || new Date(m.premiumUntil).getTime() > Date.now());

/** Aperçu ouvert depuis le back office (version web, ?apercu=gratuit|premium|nouveau) : sans compte, rien n'est lu
 *  ni gardé sur l'appareil (chaque ouverture repart de zéro), et rien n'est compté dans les statistiques. */
// Seulement dans le cadre du back office (même site) : sinon « ?apercu=premium » donnait l'app sans pub à n'importe qui.
export const PREVIEW = Platform.OS === 'web' && typeof location !== 'undefined' && window.top !== window && document.referrer.startsWith(location.origin)
  ? new URLSearchParams(location.search).get('apercu') : null;
const mem = new Map<string, string>();

/* ---------- Stockage de la session ---------- */
const SKEY = 'titre.session';
const store = {
  async get(k = SKEY): Promise<string | null> {
    try {
      if (PREVIEW) return mem.get(k) ?? null;
      if (Platform.OS === 'web') return globalThis.localStorage?.getItem(k) ?? null;
      return await SecureStore.getItemAsync(k);
    } catch { return null; }
  },
  async set(v: string | null, k = SKEY) {
    try {
      if (PREVIEW) { v ? mem.set(k, v) : mem.delete(k); return; }
      if (Platform.OS === 'web') { v ? globalThis.localStorage?.setItem(k, v) : globalThis.localStorage?.removeItem(k); return; }
      v ? await SecureStore.setItemAsync(k, v) : await SecureStore.deleteItemAsync(k);
    } catch {}
  },
};

/** Petit stockage local (ce qui doit survivre à la fermeture de l'app, rien de secret). */
export const getLocal = (k: string) => store.get(k);
export const setLocal = (k: string, v: string | null) => store.set(v, k);

/* ---------- État partagé ---------- */
let session: Session | null = null;
let me: Me | null = null;
const subs = new Set<(m: Me | null) => void>();
const emit = () => subs.forEach((f) => f(me));
export function useMe() {
  const [m, setM] = useState<Me | null>(me);
  useEffect(() => { subs.add(setM); setM(me); return () => { subs.delete(setM); }; }, []);
  return m;
}
export const currentMe = () => me;

/* ---------- Messages d'erreur en français ---------- */
export class UserError extends Error {}
function french(raw: string): string {
  const m = raw.toLowerCase();
  if (m.includes('invalid login')) return 'Adresse ou mot de passe incorrect.';
  if (m.includes('already registered') || m.includes('already been registered')) return 'Un compte existe déjà avec cette adresse. Connectez-vous.';
  if (m.includes('not confirmed')) return 'Confirmez d’abord votre adresse avec le lien reçu par e-mail (pensez aux indésirables).';
  if (m.includes('same') && m.includes('password')) return 'Choisissez un mot de passe différent de l’ancien.';
  if (m.includes('expired') || m.includes('otp') || m.includes('invalid') && m.includes('link')) return 'Ce lien a expiré ou a déjà servi. Demandez-en un nouveau.';
  if (m.includes('for security purposes')) return 'Patientez une minute avant de redemander un e-mail.';
  if (m.includes('password') && (m.includes('least') || m.includes('short') || m.includes('weak'))) return 'Mot de passe trop court : 8 caractères au moins.';
  if (m.includes('email') && (m.includes('invalid') || m.includes('valid'))) return 'Cette adresse e-mail ne semble pas valide.';
  if (m.includes('rate limit') || m.includes('too many')) return 'Trop d’essais. Réessayez dans quelques minutes.';
  if (m.includes('profiles_pseudo_lower') || m.includes('duplicate')) return 'Ce pseudo est déjà pris.';
  if (m.includes('profiles_pseudo_format')) return 'Pseudo : 2 à 24 lettres, chiffres, points ou tirets.';
  if (m.includes('jwt') || m.includes('401')) return 'Votre session a expiré. Reconnectez-vous.';
  if (m.includes('network') || m.includes('failed to fetch')) return 'Pas de connexion. Réessayez.';
  return raw;
}

/* ---------- Appels réseau ---------- */
async function auth(path: string, body: unknown) {
  const r = await fetch(`${URL}/auth/v1/${path}`, { method: 'POST', headers: { apikey: KEY!, 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new UserError(french(j.msg || j.error_description || j.message || j.error || `HTTP ${r.status}`));
  return j;
}

function take(j: { access_token: string; refresh_token: string; expires_in?: number; expires_at?: number; user: { id: string; email: string } }) {
  session = {
    access: j.access_token,
    refresh: j.refresh_token,
    exp: j.expires_at ? j.expires_at * 1000 : Date.now() + (j.expires_in ?? 3600) * 1000,
    uid: j.user.id,
    email: j.user.email,
  };
  store.set(JSON.stringify(session));
}

async function token(): Promise<string | null> {
  if (!session) return null;
  if (session.exp - Date.now() < 60_000) {
    try { take(await auth('token?grant_type=refresh_token', { refresh_token: session.refresh })); }
    catch { await signOut(); return null; }
  }
  return session.access;
}

/** Requête vers l'API de la base, au nom du lecteur connecté s'il y en a un. */
async function api<T = unknown>(path: string, init: { method?: string; body?: unknown; prefer?: string } = {}): Promise<T> {
  // Aperçu : ni lecteur actif, ni lecture, ni affichage de pub, ni erreur comptés.
  if (PREVIEW && /^rpc\/(ping|track|ad_hits|app_error)$/.test(path)) return null as T;
  const t = await token();
  const headers: Record<string, string> = { apikey: KEY!, 'Content-Type': 'application/json' };
  if (t) headers.Authorization = `Bearer ${t}`;
  else if (!KEY!.startsWith('sb_')) headers.Authorization = `Bearer ${KEY}`;
  if (init.prefer) headers.Prefer = init.prefer;
  const r = await fetch(`${URL}/rest/v1/${path}`, { method: init.method ?? 'GET', headers, body: init.body === undefined ? undefined : JSON.stringify(init.body) });
  if (!r.ok) {
    const j = await r.json().catch(() => ({}));
    throw new UserError(french(j.message || j.details || `HTTP ${r.status}`));
  }
  const txt = await r.text();
  return (txt ? JSON.parse(txt) : null) as T;
}

async function loadMe() {
  if (!session) { me = null; return emit(); }
  const rows = await api<{ pseudo: string | null; premium: boolean; premium_until?: string | null; prefs: Record<string, unknown> | null; show_badges?: boolean }[]>(`profiles?select=*&id=eq.${session.uid}`).catch(() => []);
  me = { uid: session.uid, email: session.email, pseudo: rows[0]?.pseudo ?? null, premium: !!rows[0]?.premium, premiumUntil: rows[0]?.premium_until ?? null, prefs: rows[0]?.prefs ?? {}, showBadges: rows[0]?.show_badges !== false };
  emit();
}

/** Relit le compte (après un achat, un code promo…). */
export const reloadMe = () => loadMe();

/* ---------- Compte ---------- */

/** Au lancement : reprend la session enregistrée, ou celle du lien de confirmation reçu par e-mail. */
export async function restore() {
  if (!accountsOn) return;
  await catchReferral();
  if (Platform.OS === 'web' && typeof location !== 'undefined' && /error_description=|error_code=/.test(location.hash)) {
    // Lien d'e-mail périmé ou déjà utilisé.
    const h = new URLSearchParams(location.hash.slice(1));
    linkEvent = { error: french(h.get('error_description') ?? h.get('error_code') ?? 'Lien invalide') };
    history.replaceState(null, '', location.pathname + location.search);
    const raw = await store.get();
    if (raw) try { session = JSON.parse(raw); } catch { session = null; }
  } else if (Platform.OS === 'web' && typeof location !== 'undefined' && location.hash.includes('access_token=')) {
    const h = new URLSearchParams(location.hash.slice(1));
    linkEvent = h.get('type') === 'recovery' ? 'recovery' : 'confirmed';
    const access = h.get('access_token')!;
    try {
      const u = await fetch(`${URL}/auth/v1/user`, { headers: { apikey: KEY!, Authorization: `Bearer ${access}` } }).then((r) => r.json());
      take({ access_token: access, refresh_token: h.get('refresh_token') ?? '', expires_in: Number(h.get('expires_in') ?? 3600), user: u });
    } catch {}
    history.replaceState(null, '', location.pathname + location.search);
  } else {
    const raw = await store.get();
    if (raw) try { session = JSON.parse(raw); } catch { session = null; }
  }
  if (!session || (await token())) await loadMe();
  ping();
  // Déjà connecté quand on ouvre le lien d'un ami (compte tout neuf) : on le rattache tout de suite.
  if (me && (await pendingReferral())) claimReferral((await pendingReferral())!).catch(() => {});
}

/** Appel d'une fonction de la base (rpc), au nom du lecteur connecté s'il y en a un. */
export const rpc = <T = unknown>(fn: string, body: unknown) => api<T>(`rpc/${fn}`, { method: 'POST', body });

/** Suppression du compte par le lecteur (exigée par Apple) : tout part avec lui, puis il est déconnecté. */
export async function deleteAccount() {
  await rpc('delete_my_account', {});
  await signOut();
}

/** Page légale réglée dans le back office (null sans base ou si elle n'est pas remplie). */
export async function legalText(k: 'privacy' | 'terms' | 'notice'): Promise<string | null> {
  if (!accountsOn) return null;
  return rpc<string | null>('legal_text', { k: `LEGAL_${k.toUpperCase()}` });
}

/** Identifiant de l'appareil, tiré au hasard une fois pour toutes (rien de personnel). */
export async function deviceId() {
  let d = await store.get('titre.device');
  if (!d) { d = Math.random().toString(36).slice(2) + Date.now().toString(36); await store.set(d, 'titre.device'); }
  return d;
}

/** Compte l'appareil comme lecteur actif du jour (identifiant tiré au hasard, rien de personnel). */
async function ping() {
  const d = await deviceId();
  api('rpc/ping', { method: 'POST', body: { d } }).catch(() => {});
}

/** Création de compte. Renvoie 'confirm' si Supabase demande de confirmer l'adresse par e-mail. */
/** ref : code d'un ami tapé dans le formulaire (sinon celui du lien d'invitation). */
export async function signUp(email: string, password: string, ref?: string): Promise<'ok' | 'confirm'> {
  if (password.length < 8) throw new UserError('Mot de passe trop court : 8 caractères au moins.');
  ref = ref?.trim() ? cleanCode(ref) : (await pendingReferral()) ?? undefined;
  const j = await auth(`signup${back()}`, { email: email.trim(), password, ...(ref ? { data: { ref } } : {}) });
  // Le code part avec l'inscription : la base rattache le filleul à son parrain toute seule.
  if (ref) await store.set(null, RKEY);
  // Adresse déjà inscrite : Supabase répond « vérifiez vos e-mails » sans rien envoyer. On le dit clairement.
  const ids = (j.user ?? j).identities;
  if (Array.isArray(ids) && ids.length === 0) throw new UserError('Un compte existe déjà avec cette adresse. Connectez-vous, ou touchez «\u00a0Mot de passe oublié\u00a0».');
  if (!j.access_token) return 'confirm';
  take(j);
  await loadMe();
  return 'ok';
}

export async function signIn(email: string, password: string) {
  take(await auth('token?grant_type=password', { email: email.trim(), password }));
  await loadMe();
}

export async function signOut() {
  const t = session?.access;
  session = null;
  me = null;
  store.set(null);
  emit();
  if (t) fetch(`${URL}/auth/v1/logout`, { method: 'POST', headers: { apikey: KEY!, Authorization: `Bearer ${t}` } }).catch(() => {});
}

export async function resetPassword(email: string) {
  if (!/^\S+@\S+\.\S+$/.test(email.trim())) throw new UserError('Cette adresse e-mail ne semble pas valide.');
  await auth(`recover${back()}`, { email: email.trim() });
}

/** Renvoie l'e-mail de confirmation d'inscription. */
export async function resendConfirm(email: string) {
  await auth(`resend${back()}`, { type: 'signup', email: email.trim() });
}

/** Nouveau mot de passe (après le lien « mot de passe oublié », ou depuis Mon compte). */
export async function updatePassword(password: string) {
  if (password.length < 8) throw new UserError('Mot de passe trop court : 8 caractères au moins.');
  const t = await token();
  if (!t) throw new UserError('Le lien a expiré. Redemandez « Mot de passe oublié ».');
  const r = await fetch(`${URL}/auth/v1/user`, { method: 'PUT', headers: { apikey: KEY!, Authorization: `Bearer ${t}`, 'Content-Type': 'application/json' }, body: JSON.stringify({ password }) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new UserError(french(j.msg || j.error_description || j.message || `HTTP ${r.status}`));
}

export async function setPseudo(p: string) {
  const v = p.trim();
  if (!/^[A-Za-z0-9._-]{2,24}$/.test(v)) throw new UserError('Pseudo : 2 à 24 lettres, chiffres, points ou tirets, sans espace.');
  if (!(await api<boolean>('rpc/pseudo_free', { method: 'POST', body: { p: v } }))) throw new UserError('Ce pseudo est déjà pris.');
  await api(`profiles?id=eq.${session!.uid}`, { method: 'PATCH', body: { pseudo: v } });
  await loadMe();
}

/* ---------- Communauté ---------- */

/** Les infos de la vraie base ont un identifiant UUID ; celles de la démo, non. */
export const isLive = (id: string) => accountsOn && /^[0-9a-f-]{36}$/.test(id);

/** Réglages du lecteur (rubriques, nombre d'infos, heure, goûts) : ils le suivent sur tous ses appareils. */
export async function savePrefs(prefs: Record<string, unknown>) {
  if (!session) return;
  await api(`profiles?id=eq.${session.uid}`, { method: 'PATCH', body: { prefs } });
  if (me) me = { ...me, prefs };
}

/** Mes likes (1) et dislikes (-1), par info. */
export async function myReactions(): Promise<Record<string, 1 | -1>> {
  if (!session) return {};
  const rows = await api<{ article_id: string; value: 1 | -1 }[]>(`reactions?select=article_id,value&user_id=eq.${session.uid}`).catch(() => []);
  return Object.fromEntries(rows.map((r) => [r.article_id, r.value]));
}

export async function react(articleId: string, v: -1 | 0 | 1) {
  if (v) await api('reactions?on_conflict=user_id,article_id', { method: 'POST', body: { user_id: session!.uid, article_id: articleId, value: v }, prefer: 'resolution=merge-duplicates' });
  else await api(`reactions?user_id=eq.${session!.uid}&article_id=eq.${articleId}`, { method: 'DELETE' });
}

/** Mes réactions emoji, par info. */
export async function myEmojis(): Promise<Record<string, string>> {
  if (!session) return {};
  const rows = await api<{ article_id: string; emoji: string }[]>(`article_emojis?select=article_id,emoji&user_id=eq.${session.uid}`).catch(() => []);
  return Object.fromEntries(rows.map((r) => [r.article_id, r.emoji]));
}

export async function setEmoji(articleId: string, emoji: string | null) {
  if (emoji) await api('article_emojis?on_conflict=user_id,article_id', { method: 'POST', body: { user_id: session!.uid, article_id: articleId, emoji }, prefer: 'resolution=merge-duplicates' });
  else await api(`article_emojis?user_id=eq.${session!.uid}&article_id=eq.${articleId}`, { method: 'DELETE' });
}

const COLORS = ['#7B5CFF', '#3D7BFF', '#C86BFA', '#4fb0ff', '#9a7bff', '#FF8A7A', '#5ad1b5'];
const colorOf = (s: string) => COLORS[[...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7) % COLORS.length];
function ago(iso: string) {
  const min = Math.max(0, Math.round((Date.now() - new Date(iso).getTime()) / 60000));
  if (min < 1) return 'à l’instant';
  if (min < 60) return `il y a ${min} min`;
  const h = Math.round(min / 60);
  return h < 24 ? `il y a ${h} h` : `il y a ${Math.round(h / 24)} j`;
}

type Row = { id: string; text: string; pseudo: string; created_at: string; likes: number; dislikes: number; mine: number; own: boolean; premium?: boolean; badges?: Comment['badges']; parent_id?: string | null };
export async function loadComments(articleId: string): Promise<Comment[]> {
  const rows = await api<Row[]>('rpc/article_comments', { method: 'POST', body: { aid: articleId } });
  // L'app ajoute elle-même le vote du lecteur aux compteurs : on le retire des totaux reçus.
  return rows.map((r, i): Comment => ({
    id: r.id,
    who: r.pseudo,
    color: colorOf(r.pseudo),
    text: r.text,
    likes: r.likes - (r.mine === 1 ? 1 : 0),
    dislikes: r.dislikes - (r.mine === -1 ? 1 : 0),
    ago: ago(r.created_at),
    mine: (r.mine as -1 | 0 | 1) ?? 0,
    order: i,
    own: r.own,
    premium: !!r.premium,
    badges: r.badges,
    parent: r.parent_id ?? undefined,
  }));
}

/** Fiche d'un lecteur (badges, infos lues, temps gagné), depuis un de ses commentaires ; sans commentaire : la mienne. */
export async function readerCard(commentId?: string): Promise<ReaderCard | null> {
  return api<ReaderCard | null>('rpc/reader_card', { method: 'POST', body: commentId ? { cid: commentId } : {} }).catch(() => null);
}

/** Montrer ou cacher mes badges aux autres lecteurs. */
export async function setShowBadges(show: boolean) {
  await api(`profiles?id=eq.${session!.uid}`, { method: 'PATCH', body: { show_badges: show } });
  if (me) { me = { ...me, showBadges: show }; emit(); }
}

export async function postComment(articleId: string, text: string, parent?: string) {
  await api('comments', { method: 'POST', body: { article_id: articleId, user_id: session!.uid, text: text.trim(), ...(parent ? { parent_id: parent } : {}) } });
}

export async function voteComment(commentId: string, v: -1 | 0 | 1) {
  if (v) await api('comment_votes?on_conflict=user_id,comment_id', { method: 'POST', body: { user_id: session!.uid, comment_id: commentId, value: v }, prefer: 'resolution=merge-duplicates' });
  else await api(`comment_votes?user_id=eq.${session!.uid}&comment_id=eq.${commentId}`, { method: 'DELETE' });
}

export async function reportComment(commentId: string) {
  try {
    await api('reports?on_conflict=comment_id,user_id', { method: 'POST', body: { comment_id: commentId, user_id: session!.uid }, prefer: 'resolution=ignore-duplicates' });
  } catch (e) {
    // Seul cas refusé par la base : compte suspendu ou banni.
    if (e instanceof UserError && e.message.includes('row-level security')) throw new UserError('Votre compte ne peut pas signaler pour le moment.');
    throw e;
  }
}

/** Avertissement de l'équipe pas encore lu (le plus ancien d'abord). */
export async function myWarning(): Promise<{ id: string; message: string } | null> {
  if (!session) return null;
  const l = await api<{ id: string; message: string }[]>(`warnings?select=id,message&user_id=eq.${session.uid}&seen_at=is.null&order=created_at.asc&limit=1`).catch(() => []);
  return l[0] ?? null;
}

export async function warningSeen(id: string) {
  await api('rpc/warning_seen', { method: 'POST', body: { wid: id } }).catch(() => {});
}

/** Signaler le profil (pseudo) de l'auteur de ce commentaire. */
export async function reportProfile(commentId: string) {
  await api('rpc/report_profile', { method: 'POST', body: { cid: commentId } });
}

/** Ne plus voir les commentaires de l'auteur de ce commentaire. */
export async function blockAuthor(commentId: string) {
  await api('rpc/block_author', { method: 'POST', body: { cid: commentId } });
}

export async function blockedCount(): Promise<number> {
  if (!session) return 0;
  return (await api<unknown[]>(`blocks?select=blocked_id&user_id=eq.${session.uid}`).catch(() => [])).length;
}

export async function unblockAll() {
  await api(`blocks?user_id=eq.${session!.uid}`, { method: 'DELETE' });
}

export async function deleteComment(commentId: string) {
  await api(`comments?id=eq.${commentId}`, { method: 'DELETE' });
}


/* ---------- Premium ---------- */

export type Plan = { id: string; name: string; period: 'month' | 'year' | 'lifetime'; price_cents: number; currency: string; trial_days: number; apple_product_id: string | null; google_product_id: string | null; highlight: string | null };
export type MySub = { premium: boolean; until: string | null; status: string | null; source: string | null; plan: string | null; auto_renew: boolean; expires_at: string | null };

/** Offres en vente, dans l'ordre choisi dans le back office. */
export async function loadPlans(): Promise<Plan[]> {
  if (!accountsOn) return [];
  return api<Plan[]>('plans?select=*&active=eq.true&order=position.asc').catch(() => []);
}

export async function mySubscription(): Promise<MySub | null> {
  if (!session) return null;
  return api<MySub>('rpc/my_subscription', { method: 'POST', body: {} }).catch(() => null);
}

/** Code promo : renvoie le nombre de jours offerts, ou lève une erreur lisible. */
export async function redeemCode(code: string): Promise<number> {
  const r = await api<{ days?: number; error?: string }>('rpc/redeem_code', { method: 'POST', body: { c: code.trim() } });
  if (r?.error) throw new UserError(r.error);
  await loadMe();
  return r.days ?? 0;
}


/* ---------- Parrainage ---------- */

export type Referral = {
  enabled: boolean; code?: string; link?: string; share_text?: string; confirmed?: number; pending?: number; days_earned?: number;
  referrer_days?: number; referee_days?: number; confirm_reads?: number; referred_by?: string | null; can_claim?: boolean;
  next_badge?: { label: string; icon: string; color: string; threshold: number } | null;
};
const RKEY = 'titre.ref';
const cleanCode = (c: string) => c.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 12);

/** Code d'un ami lu dans le lien d'invitation (…?parrain=CODE), gardé jusqu'à la création du compte. */
async function catchReferral() {
  try {
    const url = Platform.OS === 'web' && typeof location !== 'undefined' ? location.href : await Linking.getInitialURL();
    const m = url?.match(/[?&]parrain=([A-Za-z0-9]{4,12})/);
    if (!m) return;
    await store.set(cleanCode(m[1]), RKEY);
    if (Platform.OS === 'web' && typeof location !== 'undefined') {
      const u = new globalThis.URL(location.href);
      u.searchParams.delete('parrain');
      history.replaceState(null, '', u.toString());
    }
  } catch {}
}
export const pendingReferral = () => store.get(RKEY);

/** Mon lien d'invitation et mes filleuls (le code est créé à la première ouverture). */
export async function myReferral(): Promise<Referral | null> {
  if (!session) return null;
  return api<Referral>('rpc/my_referral', { method: 'POST', body: {} }).catch(() => null);
}

/** Lien à partager : adresse réglée dans le back office, sinon la version web de l'app. */
export function referralLink(r: Referral) {
  const base = (r.link || WEB || (Platform.OS === 'web' && typeof location !== 'undefined' ? location.origin + location.pathname : '')).replace(/\/?$/, '/');
  return `${base}?parrain=${r.code}`;
}

/** Code tapé à la main (ou lien ouvert après l'inscription). Renvoie le pseudo du parrain. */
export async function claimReferral(code: string): Promise<string> {
  const r = await api<{ ok?: boolean; referrer?: string | null; error?: string }>('rpc/claim_referral', { method: 'POST', body: { c: cleanCode(code) } });
  await store.set(null, RKEY);
  if (r?.error) throw new UserError(r.error);
  await loadMe();
  return r?.referrer ?? 'votre ami';
}
