import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { demoApi } from './demo';

export type Fact = { text: string; source: string; url: string };
export type Status = 'draft' | 'published' | 'rejected';
export type Article = {
  id: string;
  edition_date: string;
  rubric_id: string;
  status: Status;
  rank: number;
  importance: number;
  essential: boolean;
  /** Sujet triste ou choquant : jamais poussé par l'algorithme, pas de pub juste après. */
  sensitive?: boolean;
  title: string;
  key_sentence: string;
  facts: Fact[];
  summary: string[];
  /** « Pourquoi c'est important » : une phrase, affichée dans la lecture plein écran. */
  matters?: string | null;
  /** Sujet qui divise : ce sur quoi chaque média insiste (« Voir les angles » dans l'app). */
  angles?: { source: string; text: string }[] | null;
  photo_tag: string | null;
  photo_url: string | null;
  photo_credit?: string | null;
  review_notes: string[];
  model: string | null;
  published_at: string | null;
  created_at: string;
};
export type Edition = { date: string; status: 'building' | 'ready' | 'published'; published_at: string | null; stats: Record<string, unknown> };
export type Source = {
  id: string; name: string; url: string; rubric_hint: string | null; active: boolean; last_fetch_at: string | null; last_error: string | null;
  /** Suivi du moteur (migration 0018) : titres au dernier passage, dernière dépêche, échecs d'affilée, mise à l'écart automatique. */
  last_count?: number | null; last_item_at?: string | null; fail_count?: number; disabled_reason?: string | null; etag?: string | null; last_modified?: string | null;
  /** Fouille par l'IA (migration 0028) : refus trouvé, date de la vérification, réactivée exprès par l'équipe. */
  ai_refusal?: string | null; ai_checked_at?: string | null; ai_accepted?: boolean;
  /** Statistiques : titres reçus en 24 h, cartes écrites en 7 jours. */
  items_24h?: number; cards_7d?: number;
};
export type RubricHint = { id: string; name: string; ai_hint: string | null };
export type Role = 'reader' | 'moderator' | 'editor' | 'admin';
export type Profile = { id: string; pseudo: string | null; email?: string | null; role: Role; premium: boolean; banned?: boolean; suspended_until?: string | null; ban_reason?: string | null; created_at: string };
export type Comment = { id: string; article_id: string; user_id: string; text: string; status: 'visible' | 'hidden'; created_at: string; article_title?: string; pseudo?: string | null };
/** Profil signalé par n lecteurs (regroupé). */
export type ProfileReport = { profile_id: string; pseudo: string | null; n: number; last: string };
/** Note interne sur un membre, visible seulement par l'équipe. */
export type MemberNote = { id: string; note: string; created_at: string; author: { pseudo: string | null } | null };
export type Report = { id: string; comment_id: string; reason: string | null; resolved: boolean; created_at: string; comment?: Comment;
  /** Commentaires de l'auteur déjà masqués ces 30 derniers jours (sert à la gravité). */
  author_hidden?: number };
export type Flash = { id: string; status: 'published' | 'hidden'; rubric_id: string | null; importance: number; title: string; sentence: string; sources: { source: string; url: string }[]; manual: boolean; model: string | null; published_at: string; created_at: string;
  /** Sujet triste ou choquant : aucune alerte « sujet suivi ». */
  sensitive?: boolean };
export type LaunchWhat = 'edition' | 'update' | 'test' | 'flash' | 'flash_test';
export type EngineRun = {
  id: string; kind: 'edition' | 'flash'; status: 'running' | 'ok' | 'error'; started_at: string; finished_at: string | null;
  summary: string | null; stats: Record<string, unknown>; log: string[];
  details: {
    stories?: { label: string; rubric: string; importance: number; essential: boolean; sensitive?: boolean; items: { source: string; title: string }[] }[];
    left?: { source: string; title: string }[];
    cards?: { rubric: string; title: string; issues: string[]; error?: string; photo?: string; key_sentence?: string; facts?: string[]; importance?: number }[];
    /** Passage à blanc lancé depuis le back office : rien n'a été publié. */
    test?: boolean;
    flashes?: { title: string; sources: string[]; rejected?: string }[];
    /** Commentaires signalés tranchés par l'IA pendant ce passage. */
    moderation?: { text: string; decision: 'hide' | 'keep'; reason: string }[];
    moderation_ai?: { calls: number; input: number; output: number; model: string };
    /** Réglages utilisés pendant ce passage. */
    config?: Record<string, string | number | boolean>;
    /** Sujets proposés par l'IA mais écartés par les réglages. */
    dropped?: { label: string; why: string }[];
  };
};
export type Setting = { key: string; value: string; is_set: boolean; updated_at: string };
export type Me = { id: string; email: string; role: Role };
export type Reader = { id: string; pseudo: string | null; email: string; role: Role; premium: boolean; banned: boolean; suspended_until: string | null; ban_reason: string | null; created_at: string; last_seen: string | null; comments: number; hidden: number; reports: number; total: number };
export type ReaderFilter = 'all' | 'reported' | 'suspended' | 'banned' | 'team' | 'premium';
export type ReaderDetail = { likes: number; reports_made: number; blocked_by: number; days_30: number; comments: { id: string; text: string; status: Comment['status']; created_at: string; article: string; reports: number }[]; history: { at: string; action: string; detail: string | null }[] };
export type AuditEntry = { at: string; who: string; action: string; target: string | null; detail: string | null };
export type ModerationCost = { judged: number; input: number; output: number; cost: number };
export type TopArticle = { title: string; rubric_id: string; likes: number; comments: number };
export type ReadingStats = { articles: { title: string; rubric_id: string; readers: number; median_s: number | null; opened: number; finished: number }[]; days: number; reach: { n: number; days: number }[] };
export type Retention = {
  j1: { n: number; back: number }; j7: { n: number; back: number }; j30: { n: number; back: number };
  /** Par semaine de première ouverture : e = lecteurs dont le jour J+N est passé, b = revenus ce jour-là. */
  weeks: { wk: string; n: number; e1: number; b1: number; e7: number; b7: number; e30: number; b30: number }[];
  gone: { label: string; n: number }[];
};
export type AbResult = { variant: 'A' | 'B'; readers: number; e1: number; b1: number; e7: number; b7: number; seen: number | null };
export type EngineStatus = {
  paused: boolean; paused_until: string | null; paused_at: string | null; paused_by: string | null; ai_off: boolean;
  articles_today: number; flashes_today: number; last_published: string | null;
  failing_sources: { name: string; error: string | null; fails: number }[];
  /** Part des plafonds de dépense déjà utilisée, en % (absent sans plafond), et seuil d'alerte. */
  budget_day_pct?: number | null; budget_month_pct?: number | null; budget_alert?: number;
};
/** Santé du jour : un voyant par domaine, problem rempli quand quelque chose coince (même calcul que l'alerte e-mail). */
export type HealthLight = { area: string; page: string; problem: string | null; info: string | null };
/** Un réglage changé par l'équipe, avec sa valeur d'avant (null = pas réglé, valeur par défaut). */
export type SettingChange = { id: number; key: string; old_value: string | null; new_value: string | null; at: string; who: string };
export type SpendDay = { day: string; edition: number; flash: number; runs: number };
export type Dashboard = {
  active_today: number; active_7: number; active_30: number; accounts: number; accounts_7: number; premium: number;
  comments_7: number; likes_7: number; reports_open: number; banned: number; ai_today: number; ai_7: number; ai_30: number;
  last_runs: { kind: 'edition' | 'flash'; status: EngineRun['status']; started_at: string; finished_at: string | null; summary: string | null }[];
};

export const RUBRICS: Record<string, string> = {
  france: 'France', monde: 'Monde', eco: 'Économie', tech: 'High-tech', science: 'Sciences', sante: 'Santé',
  ecologie: 'Écologie', sport: 'Sport', culture: 'Culture', people: 'People',
};
/** Message affiché à l'ouverture de l'app, pour un public choisi. */
export type Audience = 'all' | 'free' | 'premium' | 'guests' | 'members';
export const AUDIENCES: Record<Audience, string> = { all: 'Tout le monde', free: 'Lecteurs gratuits', premium: 'Abonnés Premium', guests: 'Sans compte', members: 'Avec un compte' };
export type AppMessage = { id: string; title: string; body: string; audience: Audience; active: boolean; ends_at: string | null; created_at: string };
export const PHOTO_TAGS = ['train', 'neige', 'eau', 'fjord', 'facade', 'velo', 'batiment', 'sommet', 'route', 'livre'];

export interface Api {
  demo: boolean;
  me(): Promise<Me | null>;
  signIn(email: string, password: string): Promise<string | null>;
  /** Installation : vrai tant qu'aucun administrateur n'existe. */
  needsAdmin(): Promise<boolean>;
  /** Crée un compte. Renvoie un message d'erreur, 'confirm' si l'adresse doit être confirmée, ou null. */
  signUp(email: string, password: string): Promise<string | null>;
  /** Envoie le lien « mot de passe oublié ». Renvoie un message d'erreur ou null. */
  resetPassword(email: string): Promise<string | null>;
  /** Renvoie l'e-mail de confirmation d'inscription. */
  resendConfirm(email: string): Promise<string | null>;
  /** Change le mot de passe du compte connecté. */
  updatePassword(password: string): Promise<string | null>;
  settings(): Promise<Setting[]>;
  setSetting(key: string, value: string): Promise<void>;
  signOut(): Promise<void>;
  editions(): Promise<Edition[]>;
  articles(date: string): Promise<Article[]>;
  saveArticle(id: string, patch: Partial<Article>): Promise<void>;
  saveArticles(patches: { id: string; patch: Partial<Article> }[]): Promise<void>;
  setEdition(date: string, status: Edition['status']): Promise<void>;
  sources(): Promise<Source[]>;
  saveSource(s: Partial<Source> & { id?: string }): Promise<void>;
  deleteSource(id: string): Promise<void>;
  /** Rubriques et ce que l'IA range dans chacune. */
  rubrics(): Promise<RubricHint[]>;
  /** Dépense estimée de l'IA en dollars, aujourd'hui et ce mois-ci. */
  aiSpend(): Promise<{ today: number; month: number }>;
  /** Dépense estimée jour par jour, la plus récente en haut. */
  aiSpendHistory(): Promise<SpendDay[]>;
  /** Arrêt d'urgence : retire de l'app tout ce qu'un passage du moteur a publié. */
  unpublishRun(id: string): Promise<{ articles: number; flashes: number }>;
  /** Relance automatique depuis Supabase : pg_cron présent, jeton GitHub saisi, dernière relance. */
  dispatchStatus(): Promise<{ cron: boolean; token: boolean; last: string | null } | null>;
  saveRubricHint(id: string, ai_hint: string): Promise<void>;
  reports(): Promise<Report[]>;
  resolveReport(r: Report, hide: boolean): Promise<void>;
  profileReports(): Promise<ProfileReport[]>;
  /** Classe les signalements d'un profil (après avoir remis un pseudo neutre, ou non). */
  closeProfileReports(profileId: string): Promise<void>;
  comments(): Promise<Comment[]>;
  setComment(id: string, status: Comment['status']): Promise<void>;
  setBanned(userId: string, ban: boolean, reason?: string): Promise<void>;
  /** days = 0 lève la suspension. */
  suspend(userId: string, days: number, reason?: string): Promise<void>;
  /** Bannis et suspendus. */
  banned(): Promise<Profile[]>;
  dashboard(): Promise<Dashboard>;
  engineStatus(): Promise<EngineStatus>;
  health(): Promise<HealthLight[]>;
  settingHistory(): Promise<SettingChange[]>;
  topArticles(): Promise<TopArticle[]>;
  readingStats(): Promise<ReadingStats>;
  retention(): Promise<Retention>;
  abResults(): Promise<AbResult[]>;
  moderationCost(): Promise<ModerationCost>;
  readers(search: string, filter?: ReaderFilter, page?: number): Promise<Reader[]>;
  readerDetail(id: string): Promise<ReaderDetail>;
  exportReader(id: string): Promise<unknown>;
  resetPseudo(id: string): Promise<string>;
  /** Le membre peut de nouveau changer de pseudo tout de suite (sinon : une fois toutes les 6 semaines). */
  unlockPseudo(id: string): Promise<void>;
  /** Avertissement écrit, montré au membre à sa prochaine ouverture de l'app (et noté au journal). */
  warn(id: string, message: string): Promise<void>;
  notes(id: string): Promise<MemberNote[]>;
  addNote(id: string, note: string): Promise<void>;
  deleteNote(noteId: string): Promise<void>;
  deleteUser(id: string): Promise<void>;
  audit(): Promise<AuditEntry[]>;
  /** Envoie une image et renvoie son adresse publique. */
  uploadPhoto(file: File): Promise<string>;
  team(): Promise<Profile[]>;
  setRole(id: string, role: Role): Promise<void>;
  /** Par pseudo ou par adresse e-mail. */
  findProfile(q: string): Promise<Profile | null>;
  createArticle(a: Partial<Article> & { edition_date: string; rubric_id: string }): Promise<void>;
  /** Démo : simule le moteur pas à pas. Vraie base : null (le moteur tourne sur GitHub). */
  runEngine?(onStep: (s: string) => void): Promise<void>;
  /** Lance un passage du moteur sur GitHub (jeton GITHUB_DISPATCH_KEY). */
  launchEngine(what: LaunchWhat): Promise<{ ok: boolean; reason?: 'token' | 'recent' }>;
  runs(): Promise<EngineRun[]>;
  flashes(): Promise<Flash[]>;
  saveFlash(f: Partial<Flash> & { id?: string }): Promise<void>;
  messages(): Promise<AppMessage[]>;
  saveMessage(m: Partial<AppMessage> & { id?: string }): Promise<void>;
  deleteMessage(id: string): Promise<void>;
}

// Page GitHub où lancer le moteur à la main (bouton « Run workflow »).
const REPO = (import.meta.env.VITE_GITHUB_REPO as string | undefined) || 'r65z40/AppRun';
export const ENGINE_URL = `https://github.com/${REPO}/actions/workflows/edition.yml`;
export const FLASH_URL = `https://github.com/${REPO}/actions/workflows/flash.yml`;
export const SOURCES_URL = `https://github.com/${REPO}/actions/workflows/sources.yml`;

// Lien reçu par e-mail (mot de passe oublié, confirmation, lien périmé) : lu avant que Supabase ne nettoie l'adresse.
const linkHash = new URLSearchParams(location.hash.slice(1));
export const LINK = {
  recovery: linkHash.get('type') === 'recovery',
  error: linkHash.get('error_description') ? authFr(linkHash.get('error_description')!) : null,
};
/** Adresse de cette page (sans #) : les liens des e-mails y ramènent. */
const here = () => location.origin + location.pathname;
/** Messages d'erreur de connexion en français. */
export function authFr(raw: string): string {
  const m = raw.toLowerCase();
  if (m.includes('invalid login')) return 'Adresse ou mot de passe incorrect.';
  if (m.includes('not confirmed')) return 'Adresse pas encore confirmée : ouvrez le lien reçu par e-mail (pensez aux indésirables).';
  if (m.includes('already registered')) return 'Un compte existe déjà avec cette adresse : connectez-vous.';
  if (m.includes('same') && m.includes('password')) return 'Choisissez un mot de passe différent de l’ancien.';
  if (m.includes('password')) return 'Mot de passe trop court ou trop simple : 8 caractères au moins.';
  if (m.includes('expired') || m.includes('invalid') && m.includes('link') || m.includes('otp')) return 'Ce lien a expiré ou a déjà servi. Demandez-en un nouveau.';
  if (m.includes('for security purposes') || m.includes('rate limit')) return 'Trop de demandes : patientez une minute avant de recommencer.';
  if (m.includes('fetch') || m.includes('network')) return 'Pas de connexion. Réessayez.';
  return raw;
}
const URL = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const KEY = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

function ok<T>(r: { data: T | null; error: { message: string } | null }): T {
  if (r.error) throw new Error(r.error.message);
  return r.data as T;
}

function supabaseApi(sb: SupabaseClient): Api {
  const withNames = async (cs: Comment[]): Promise<Comment[]> => {
    const ids = [...new Set(cs.map((c) => c.user_id))];
    const arts = [...new Set(cs.map((c) => c.article_id))];
    const [ps, as] = await Promise.all([
      ids.length ? sb.from('profiles').select('id,pseudo').in('id', ids).then(ok<{ id: string; pseudo: string | null }[]>) : [],
      arts.length ? sb.from('articles').select('id,title').in('id', arts).then(ok<{ id: string; title: string }[]>) : [],
    ]);
    return cs.map((c) => ({ ...c, pseudo: ps.find((p) => p.id === c.user_id)?.pseudo, article_title: as.find((a) => a.id === c.article_id)?.title }));
  };
  return {
    demo: false,
    async me() {
      const { data } = await sb.auth.getUser();
      if (!data.user) return null;
      const p = await sb.from('profiles').select('role').eq('id', data.user.id).maybeSingle();
      return { id: data.user.id, email: data.user.email ?? '', role: (p.data?.role as Role) ?? 'reader' };
    },
    async signIn(email, password) {
      const { error } = await sb.auth.signInWithPassword({ email: email.trim(), password });
      return error ? authFr(error.message) : null;
    },
    async resetPassword(email) {
      if (!/^\S+@\S+\.\S+$/.test(email.trim())) return 'Saisissez d’abord votre adresse e-mail.';
      const { error } = await sb.auth.resetPasswordForEmail(email.trim(), { redirectTo: here() });
      return error ? authFr(error.message) : null;
    },
    async resendConfirm(email) {
      const { error } = await sb.auth.resend({ type: 'signup', email: email.trim(), options: { emailRedirectTo: here() } });
      return error ? authFr(error.message) : null;
    },
    async updatePassword(password) {
      if (password.length < 8) return 'Mot de passe trop court : 8 caractères au moins.';
      const { error } = await sb.auth.updateUser({ password });
      return error ? authFr(error.message) : null;
    },
    async needsAdmin() {
      const { data, error } = await sb.rpc('needs_admin');
      return !error && data === true;
    },
    async signUp(email, password) {
      if (password.length < 8) return 'Mot de passe trop court : 8 caractères au moins.';
      const { data, error } = await sb.auth.signUp({ email: email.trim(), password, options: { emailRedirectTo: here() } });
      if (error) return authFr(error.message);
      // Adresse déjà inscrite : Supabase ne renvoie pas d'erreur et n'envoie rien.
      if (data.user && data.user.identities?.length === 0) return 'Un compte existe déjà avec cette adresse : connectez-vous (ou « Mot de passe oublié »).';
      return data.session ? null : 'confirm';
    },
    settings: async () => ok(await sb.rpc('admin_settings')) as Setting[],
    async setSetting(key, value) {
      ok(await sb.rpc('set_setting', { k: key, v: value }));
    },
    async signOut() {
      await sb.auth.signOut();
    },
    editions: async () => sb.from('editions').select('*').order('date', { ascending: false }).limit(60).then(ok<Edition[]>),
    articles: async (date) => sb.from('articles').select('*').eq('edition_date', date).order('rank').then(ok<Article[]>),
    async saveArticle(id, patch) {
      ok(await sb.from('articles').update(patch).eq('id', id));
    },
    async saveArticles(patches) {
      // En parallèle : une sélection de 30 cartes se publie d'un coup.
      (await Promise.all(patches.map((p) => sb.from('articles').update(p.patch).eq('id', p.id)))).forEach(ok);
    },
    async setEdition(date, status) {
      ok(await sb.from('editions').update({ status, published_at: status === 'published' ? new Date().toISOString() : null }).eq('date', date));
    },
    async sources() {
      const list = ok(await sb.from('sources').select('*').order('name')) as Source[];
      const { data } = await sb.rpc('source_stats'); // absente avant la migration 0018 : pas de statistiques
      const st = new Map(((data ?? []) as { source_id: string; items_24h: number; cards_7d: number }[]).map((x) => [x.source_id, x]));
      return list.map((x) => ({ ...x, items_24h: st.get(x.id)?.items_24h, cards_7d: st.get(x.id)?.cards_7d }));
    },
    async deleteSource(id) { ok(await sb.from('sources').delete().eq('id', id)); },
    async aiSpend() { const s = ok(await sb.rpc('ai_spend')) as { today: number; month: number }; return { today: Number(s.today), month: Number(s.month) }; },
    aiSpendHistory: async () => (ok(await sb.rpc('ai_spend_history', { days: 30 })) as SpendDay[]).map((d) => ({ ...d, edition: Number(d.edition), flash: Number(d.flash), runs: Number(d.runs) })),
    unpublishRun: async (id) => ok(await sb.rpc('unpublish_run', { run: id })) as { articles: number; flashes: number },
    async dispatchStatus() { const { data } = await sb.rpc('dispatch_status'); return (data as { cron: boolean; token: boolean; last: string | null } | null) ?? null; },
    rubrics: async () => sb.from('rubrics').select('id, name, ai_hint').order('position').then(ok<RubricHint[]>),
    async saveRubricHint(id, ai_hint) { ok(await sb.from('rubrics').update({ ai_hint: ai_hint.trim() || null }).eq('id', id)); },
    async saveSource(s) {
      if (s.id) ok(await sb.from('sources').update(s).eq('id', s.id));
      else ok(await sb.from('sources').insert(s));
    },
    async reports() {
      const rs = ok(await sb.from('reports').select('*').eq('resolved', false).order('created_at', { ascending: false })) as Report[];
      const cids = [...new Set(rs.map((r) => r.comment_id))];
      const cs = cids.length ? await withNames(ok(await sb.from('comments').select('*').in('id', cids)) as Comment[]) : [];
      const uids = [...new Set(cs.map((c) => c.user_id))];
      const since = new Date(Date.now() - 30 * 864e5).toISOString();
      const hidden = uids.length ? ok(await sb.from('comments').select('user_id').in('user_id', uids).eq('status', 'hidden').gt('created_at', since)) as { user_id: string }[] : [];
      return rs.map((r) => {
        const comment = cs.find((c) => c.id === r.comment_id);
        return { ...r, comment, author_hidden: hidden.filter((h) => h.user_id === comment?.user_id).length };
      });
    },
    async resolveReport(r, hide) {
      if (hide) ok(await sb.from('comments').update({ status: 'hidden' }).eq('id', r.comment_id));
      ok(await sb.from('reports').update({ resolved: true }).eq('comment_id', r.comment_id));
    },
    async profileReports() {
      const rs = ok(await sb.from('profile_reports').select('profile_id, created_at, profiles(pseudo)').order('created_at', { ascending: false })) as unknown as { profile_id: string; created_at: string; profiles: { pseudo: string | null } | null }[];
      const m = new Map<string, ProfileReport>();
      rs.forEach((r) => { const g = m.get(r.profile_id); if (g) g.n++; else m.set(r.profile_id, { profile_id: r.profile_id, pseudo: r.profiles?.pseudo ?? null, n: 1, last: r.created_at }); });
      return [...m.values()].sort((a, b) => b.n - a.n);
    },
    async closeProfileReports(profileId) { ok(await sb.from('profile_reports').delete().eq('profile_id', profileId)); },
    comments: async () => withNames(ok(await sb.from('comments').select('*').order('created_at', { ascending: false }).limit(100)) as Comment[]),
    async setComment(id, status) {
      ok(await sb.from('comments').update({ status }).eq('id', id));
    },
    async setBanned(userId, ban, reason) {
      ok(await sb.rpc('set_banned', { uid: userId, ban, reason: reason ?? null }));
    },
    async suspend(userId, days, reason) {
      ok(await sb.rpc('suspend_user', { uid: userId, days, reason: reason ?? null }));
    },
    banned: async () => sb.from('profiles').select('*').or(`banned.eq.true,suspended_until.gt.${new Date().toISOString()}`).order('created_at', { ascending: false }).then(ok<Profile[]>),
    dashboard: async () => ok(await sb.rpc('dashboard')) as Dashboard,
    engineStatus: async () => ok(await sb.rpc('engine_status')) as EngineStatus,
    health: async () => ok(await sb.rpc('health')) as HealthLight[],
    settingHistory: async () => ok(await sb.rpc('setting_history_list', { lim: 200 })) as SettingChange[],
    launchEngine: async (what) => ok(await sb.rpc('launch_engine', { what })) as { ok: boolean; reason?: 'token' | 'recent' },
    topArticles: async () => ok(await sb.rpc('top_articles')) as TopArticle[],
    readingStats: async () => ok(await sb.rpc('reading_stats')) as ReadingStats,
    retention: async () => ok(await sb.rpc('retention')) as Retention,
    abResults: async () => ok(await sb.rpc('ab_results')) as AbResult[],
    moderationCost: async () => ok(await sb.rpc('moderation_cost')) as ModerationCost,
    readers: async (search, filter = 'all', page = 0) => ok(await sb.rpc('admin_users', { search, filter, page })) as Reader[],
    readerDetail: async (id) => ok(await sb.rpc('admin_user_detail', { uid: id })) as ReaderDetail,
    exportReader: async (id) => ok(await sb.rpc('admin_user_export', { uid: id })),
    resetPseudo: async (id) => ok(await sb.rpc('reset_pseudo', { uid: id })) as string,
    async unlockPseudo(id) { ok(await sb.rpc('unlock_pseudo', { uid: id })); },
    async warn(id, message) { ok(await sb.rpc('warn_user', { uid: id, msg: message })); },
    notes: async (id) => ok(await sb.from('member_notes').select('id, note, created_at, author:profiles!member_notes_author_fkey(pseudo)').eq('user_id', id).order('created_at', { ascending: false })) as unknown as MemberNote[],
    async addNote(id, note) { ok(await sb.from('member_notes').insert({ user_id: id, note: note.trim() })); },
    async deleteNote(noteId) { ok(await sb.from('member_notes').delete().eq('id', noteId)); },
    async deleteUser(id) {
      ok(await sb.rpc('delete_user', { uid: id }));
    },
    audit: async () => ok(await sb.rpc('admin_audit', { lim: 300 })) as AuditEntry[],
    async uploadPhoto(file) {
      const path = `${crypto.randomUUID()}.${file.name.split('.').pop()?.toLowerCase() || 'jpg'}`;
      ok(await sb.storage.from('photos').upload(path, file, { contentType: file.type }));
      return sb.storage.from('photos').getPublicUrl(path).data.publicUrl;
    },
    // Avec l'adresse e-mail de chacun (admin_users lit les comptes, réservé aux administrateurs).
    team: async () => (ok(await sb.rpc('admin_users', { search: '', filter: 'team', page: 0 })) as Reader[])
      .map((r): Profile => ({ id: r.id, pseudo: r.pseudo, email: r.email, role: r.role, premium: r.premium, created_at: r.created_at }))
      .sort((a, b) => a.created_at.localeCompare(b.created_at)),
    async setRole(id, role) {
      ok(await sb.from('profiles').update({ role }).eq('id', id));
    },
    async findProfile(q) {
      if (q.includes('@')) {
        const r = (ok(await sb.rpc('admin_users', { search: q, filter: 'all', page: 0 })) as Reader[]).find((x) => x.email?.toLowerCase() === q.toLowerCase());
        return r ? { id: r.id, pseudo: r.pseudo ?? r.email, role: r.role, premium: r.premium, created_at: r.created_at } : null;
      }
      return (ok(await sb.from('profiles').select('*').ilike('pseudo', q).limit(1)) as Profile[])[0] ?? null;
    },
    async createArticle(a) {
      const { data } = await sb.auth.getUser();
      ok(await sb.from('editions').upsert({ date: a.edition_date }, { onConflict: 'date', ignoreDuplicates: true }));
      const last = ok(await sb.from('articles').select('rank').eq('edition_date', a.edition_date).eq('rubric_id', a.rubric_id).order('rank', { ascending: false }).limit(1)) as { rank: number }[];
      ok(await sb.from('articles').insert({ ...a, rank: (last[0]?.rank ?? -1) + 1, edited_by: data.user?.id }));
    },
    runs: async () => sb.from('engine_runs').select('*').order('started_at', { ascending: false }).limit(40).then(ok<EngineRun[]>),
    // Les dernières 48 heures, la plus récente en haut.
    flashes: async () => sb.from('flashes').select('*').gt('published_at', new Date(Date.now() - 48 * 3600e3).toISOString()).order('published_at', { ascending: false }).then(ok<Flash[]>),
    async saveFlash(f) {
      const { data } = await sb.auth.getUser();
      if (f.id) ok(await sb.from('flashes').update({ ...f, edited_by: data.user?.id }).eq('id', f.id));
      else ok(await sb.from('flashes').insert({ ...f, manual: true, edited_by: data.user?.id }));
    },
    messages: async () => sb.from('app_messages').select('*').order('created_at', { ascending: false }).limit(50).then(ok<AppMessage[]>),
    async saveMessage(m) {
      const { data } = await sb.auth.getUser();
      if (m.id) ok(await sb.from('app_messages').update(m).eq('id', m.id));
      else ok(await sb.from('app_messages').insert({ ...m, created_by: data.user?.id }));
    },
    async deleteMessage(id) {
      ok(await sb.from('app_messages').delete().eq('id', id));
    },
  };
}

/** Client Supabase partagé (null en mode démo), aussi utilisé par premium-data.ts. */
export const sb: SupabaseClient | null = URL && KEY ? createClient(URL, KEY) : null;
export const api: Api = sb ? supabaseApi(sb) : demoApi();
