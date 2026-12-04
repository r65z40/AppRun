// Newsletter (e-mails aux abonnés) et notifications push (téléphones qui les acceptent) : écrire, programmer,
// envoyer un essai, historique et chiffres. Le moteur envoie ce qui est prévu (backend/src/broadcast.ts).
import { useEffect, useState } from 'react';
import type { SupabaseClient } from '@supabase/supabase-js';
import { AUDIENCES, type Audience, sb } from './data';

type Kind = 'mail' | 'push';
type Status = 'draft' | 'scheduled' | 'sending' | 'sent' | 'failed';
export type Broadcast = {
  id: number; kind: Kind; title: string; body: string; audience: Audience | 'test'; topic: string | null;
  send_at: string | null; status: Status; sent: number; failed: number; opened: number; error: string | null; sent_at: string | null;
};
type Sub = { email: string; subscribed: boolean; source: string; created_at: string };
type Stats = { subscribers: number; new_30: number; left_30: number; phones: number; topics: string[] };

const STATUS: Record<Status, [string, string]> = {
  draft: ['Brouillon', ''], scheduled: ['Programmé', 'ready'], sending: ['En cours', 'ess'], sent: ['Envoyé', 'published'], failed: ['Échec', 'rejected'],
};
const int = (n: number) => n.toLocaleString('fr-FR');
const when = (iso: string | null) => (iso ? new Intl.DateTimeFormat('fr-FR', { dateStyle: 'short', timeStyle: 'short' }).format(new Date(iso)) : '');
const emails = (t: string) => [...new Set(t.toLowerCase().split(/[\s,;]+/).filter((x) => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(x)))];

/* ---------- Données : Supabase, ou démo en mémoire ---------- */
const ok = <T,>(r: { data: T | null; error: { message: string } | null }) => { if (r.error) throw new Error(r.error.message); return r.data as T; };
const real = (sb: SupabaseClient) => ({
  list: async (kind: Kind) => ok(await sb.from('broadcasts').select('*').eq('kind', kind).order('created_at', { ascending: false }).limit(100)) as Broadcast[],
  async save(b: Partial<Broadcast>) {
    const { id, ...rest } = b;
    ok(id ? await sb.from('broadcasts').update(rest).eq('id', id) : await sb.from('broadcasts').insert(rest));
  },
  async remove(id: number) { ok(await sb.from('broadcasts').delete().eq('id', id)); },
  sendNow: async () => ok(await sb.rpc('send_now')) as boolean,
  stats: async () => ok(await sb.rpc('broadcast_stats')) as Stats,
  subs: async (find: string) => ok(await sb.from('newsletter_subscribers').select('email, subscribed, source, created_at').ilike('email', `%${find}%`).order('created_at', { ascending: false }).limit(200)) as Sub[],
  allSubs: async () => ok(await sb.from('newsletter_subscribers').select('email, subscribed, source, created_at').eq('subscribed', true).limit(100000)) as Sub[],
  // Une adresse désabonnée n'est pas réinscrite par un ajout de liste.
  async addSubs(list: string[]) { ok(await sb.from('newsletter_subscribers').upsert(list.map((email) => ({ email, source: 'back office' })), { onConflict: 'email', ignoreDuplicates: true })); },
  async setSub(email: string, on: boolean) { ok(await sb.from('newsletter_subscribers').update({ subscribed: on, updated_at: new Date().toISOString() }).eq('email', email)); },
  async dropSub(email: string) { ok(await sb.from('newsletter_subscribers').delete().eq('email', email)); },
});
let demoList: Broadcast[] = [
  { id: 2, kind: 'mail', title: 'Le brief du vendredi', body: 'Bonjour,\n\n{titres}\n\n{lien}', audience: 'all', topic: null, send_at: new Date(Date.now() - 86400e3).toISOString(), status: 'sent', sent: 1284, failed: 3, opened: 0, error: null, sent_at: new Date(Date.now() - 86400e3).toISOString() },
  { id: 1, kind: 'push', title: 'Nouveau : suivez un sujet', body: 'Touchez « Suivre » sous une info pour être prévenu quand elle bouge.', audience: 'all', topic: null, send_at: new Date(Date.now() - 3 * 86400e3).toISOString(), status: 'sent', sent: 351, failed: 0, opened: 92, error: null, sent_at: new Date(Date.now() - 3 * 86400e3).toISOString() },
];
let demoSubs: Sub[] = [{ email: 'lea@exemple.fr', subscribed: true, source: 'app', created_at: new Date().toISOString() }, { email: 'tom@exemple.fr', subscribed: false, source: 'app', created_at: new Date().toISOString() }];
const data = sb ? real(sb) : {
  list: async (kind: Kind) => demoList.filter((b) => b.kind === kind),
  async save(b: Partial<Broadcast>) { demoList = b.id ? demoList.map((x) => (x.id === b.id ? { ...x, ...b } : x)) : [{ ...(b as Broadcast), id: Date.now(), sent: 0, failed: 0, opened: 0, error: null, sent_at: null }, ...demoList]; },
  async remove(id: number) { demoList = demoList.filter((b) => b.id !== id); },
  sendNow: async () => true,
  stats: async (): Promise<Stats> => ({ subscribers: demoSubs.filter((s) => s.subscribed).length, new_30: 1, left_30: 1, phones: 351, topics: ['Budget', 'Ukraine'] }),
  subs: async (find: string) => demoSubs.filter((s) => s.email.includes(find)),
  allSubs: async () => demoSubs.filter((s) => s.subscribed),
  async addSubs(list: string[]) { demoSubs = [...list.filter((e) => !demoSubs.some((s) => s.email === e)).map((email) => ({ email, subscribed: true, source: 'back office', created_at: new Date().toISOString() })), ...demoSubs]; },
  async setSub(email: string, on: boolean) { demoSubs = demoSubs.map((s) => (s.email === email ? { ...s, subscribed: on } : s)); },
  async dropSub(email: string) { demoSubs = demoSubs.filter((s) => s.email !== email); },
};

const empty = { id: 0, title: '', body: '', audience: 'all' as Audience, topic: '', at: '' };

export function BroadcastPage({ kind, say }: { kind: Kind; say: (m: string) => void }) {
  const mail = kind === 'mail';
  const [list, setList] = useState<Broadcast[]>([]);
  const [s, setS] = useState<Stats | null>(null);
  const [f, setF] = useState(empty);
  const [busy, setBusy] = useState(false);
  const err = (e: unknown) => say(e instanceof Error ? e.message : 'Action impossible');
  const load = () => { data.list(kind).then(setList).catch(err); data.stats().then(setS).catch(err); };
  useEffect(() => { load(); setF(empty); }, [kind]);

  const save = async (mode: 'send' | 'test' | 'draft') => {
    if (!f.title.trim() || (!mail && !f.body.trim())) return say(mail ? 'Il manque l’objet.' : 'Il manque le titre ou le texte.');
    const at = mode === 'draft' ? null : mode === 'test' || !f.at ? new Date().toISOString() : new Date(f.at).toISOString();
    setBusy(true);
    try {
      const b = { kind, title: f.title.trim(), body: f.body.trim(), audience: mode === 'test' ? 'test' as const : f.audience, topic: mail ? null : f.topic || null, send_at: at, status: (at ? 'scheduled' : 'draft') as Status };
      // L'essai part à part : le brouillon reste tel quel.
      await data.save(mode === 'test' || !f.id ? b : { ...b, id: f.id });
      if (mode !== 'test') setF(empty);
      const now = at && new Date(at).getTime() <= Date.now() + 60e3;
      const fast = now ? await data.sendNow().catch(() => false) : false;
      say(mode === 'draft' ? 'Brouillon enregistré.' : !now ? `Programmé pour le ${when(at)}.` : fast ? 'Envoi lancé : il part dans une minute ou deux.' : 'Envoi prévu : il part au prochain passage du moteur (20 minutes au plus).');
      load();
    } catch (e) { err(e); } finally { setBusy(false); }
  };
  const edit = (b: Broadcast) => setF({ id: b.status === 'draft' || b.status === 'scheduled' ? b.id : 0, title: b.title, body: b.body, audience: b.audience === 'test' ? 'all' : b.audience, topic: b.topic ?? '', at: '' });
  const cancel = (b: Broadcast) => data.save({ id: b.id, status: 'draft', send_at: null }).then(() => { say('Envoi annulé : il redevient un brouillon.'); load(); }).catch(err);
  const remove = (b: Broadcast) => data.remove(b.id).then(() => { say('Supprimé.'); load(); }).catch(err);
  const rows = list.filter((b) => b.audience !== 'test' || b.status !== 'sent');

  return (
    <>
      <header className="head">
        <div>
          <div className="eyebrow">Lecteurs</div>
          <h1>{mail ? 'Newsletter' : 'Notifications push'}</h1>
          <p className="muted">{mail
            ? 'Un e-mail aux lecteurs abonnés (case « Recevoir la newsletter » dans Mon compte, ou adresses ajoutées ici). Chaque e-mail porte un lien pour se désabonner. Expéditeur et serveur d’envoi : Personnalisation > E-mails.'
            : 'Une notification sur les téléphones qui les acceptent (app installée, pas la version web). Les alertes automatiques des sujets suivis se règlent dans Sujets suivis, la notification du matin dans Personnalisation > Notification.'}</p>
        </div>
      </header>

      {s ? (
        <div className="tiles">
          {mail ? (
            <>
              <div className="panel tile"><div className="muted small">Abonnés</div><div className="tile-v">{int(s.subscribers)}</div></div>
              <div className="panel tile"><div className="muted small">Nouveaux · désabonnés (30 j)</div><div className="tile-v">{int(s.new_30)} · {int(s.left_30)}</div></div>
            </>
          ) : <div className="panel tile"><div className="muted small">Téléphones qui acceptent les notifications</div><div className="tile-v">{int(s.phones)}</div></div>}
          <div className="panel tile"><div className="muted small">Envois (30 j)</div><div className="tile-v">{int(list.filter((b) => b.status === 'sent' && b.audience !== 'test' && Date.parse(b.sent_at ?? '') > Date.now() - 30 * 86400e3).length)}</div></div>
        </div>
      ) : null}

      <section className="panel addform">
        <h2>{f.id ? 'Modifier' : mail ? 'Nouvelle newsletter' : 'Nouvelle notification'}</h2>
        <label>{mail ? 'Objet de l’e-mail' : 'Titre'}<input value={f.title} maxLength={mail ? 150 : 65} onChange={(e) => setF({ ...f, title: e.target.value })} placeholder={mail ? 'L’essentiel de la semaine sur {nom}' : 'Nouveau dans l’app'} /></label>
        <label>{mail ? 'Texte' : 'Texte de la notification'}
          <textarea rows={mail ? 10 : 2} maxLength={mail ? 20000 : 180} value={f.body} onChange={(e) => setF({ ...f, body: e.target.value })}
            placeholder={mail ? 'Bonjour,\n\nVoici ce qu’il fallait retenir :\n\n{titres}\n\n{lien}' : 'Une phrase courte.'} />
          {mail ? <span className="muted small" style={{ fontWeight: 400 }}>{'{titres}'} = les 10 infos les plus importantes des dernières 24 h (jamais un sujet sensible), {'{lien}'} = bouton vers l'app, {'{nom}'} = nom de l'app. Une ligne vide sépare deux paragraphes.</span> : null}
        </label>
        <div className="row3">
          {mail ? <span /> : (
            <label>Pour qui<select value={f.audience} onChange={(e) => setF({ ...f, audience: e.target.value as Audience })}>{Object.entries(AUDIENCES).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></label>
          )}
          {mail ? <span /> : (
            <label>Seulement les lecteurs qui suivent<select value={f.topic} onChange={(e) => setF({ ...f, topic: e.target.value })}><option value="">(tous)</option>{(s?.topics ?? []).map((t) => <option key={t}>{t}</option>)}</select></label>
          )}
          <label>Quand<input type="datetime-local" value={f.at} onChange={(e) => setF({ ...f, at: e.target.value })} />
            <span className="muted small" style={{ fontWeight: 400 }}>Vide = tout de suite.</span></label>
        </div>
        <div className="actions">
          <button className="btn primary" disabled={busy} onClick={() => save('send')}>{f.at ? 'Programmer' : 'Envoyer'}</button>
          <button className="btn" disabled={busy} onClick={() => save('test')}>{mail ? 'M’envoyer un essai' : 'Essai sur mes téléphones'}</button>
          <button className="btn ghost" disabled={busy} onClick={() => save('draft')}>Garder en brouillon</button>
          {f.id ? <button className="btn ghost" onClick={() => setF(empty)}>Annuler</button> : null}
        </div>
        {!mail ? <p className="muted small">L'essai part sur les téléphones où vous êtes connecté avec ce compte dans l'app.</p> : null}
      </section>

      <h2 style={{ marginTop: 32 }}>Historique</h2>
      {rows.length ? (
        <table className="table">
          <thead><tr><th>Quand</th><th>{mail ? 'Objet' : 'Notification'}</th><th>État</th><th>Envoyés</th>{mail ? null : <th>Touchées</th>}<th></th></tr></thead>
          <tbody>{rows.map((b) => (
            <tr key={b.id}>
              <td>{when(b.sent_at ?? b.send_at)}</td>
              <td><b>{b.title}</b>{mail ? null : <div className="muted small">{b.body} · {b.audience === 'test' ? 'essai' : AUDIENCES[b.audience]}{b.topic ? ` · sujet ${b.topic}` : ''}</div>}{b.error ? <div className="small" style={{ color: 'var(--coral)' }}>{b.error}</div> : null}</td>
              <td><span className={`pill ${STATUS[b.status][1]}`}>{STATUS[b.status][0]}</span></td>
              <td>{b.status === 'sent' ? `${int(b.sent)}${b.failed ? ` (${int(b.failed)} échec${b.failed > 1 ? 's' : ''})` : ''}` : ''}</td>
              {mail ? null : <td>{b.status === 'sent' && b.sent ? `${int(b.opened)} (${Math.round((100 * b.opened) / b.sent)} %)` : ''}</td>}
              <td style={{ whiteSpace: 'nowrap' }}>
                <button className="btn ghost" onClick={() => edit(b)}>{b.status === 'draft' || b.status === 'scheduled' ? 'Modifier' : 'Reprendre'}</button>
                {b.status === 'scheduled' ? <button className="btn ghost" onClick={() => cancel(b)}>Annuler l'envoi</button> : null}
                {b.status === 'draft' || b.status === 'failed' ? <button className="btn ghost" onClick={() => remove(b)}>Supprimer</button> : null}
              </td>
            </tr>
          ))}</tbody>
        </table>
      ) : <p className="muted">Rien d'envoyé pour l'instant.</p>}

      {mail ? <Subscribers say={say} err={err} onChange={load} /> : null}
    </>
  );
}

function Subscribers({ say, err, onChange }: { say: (m: string) => void; err: (e: unknown) => void; onChange: () => void }) {
  const [find, setFind] = useState('');
  const [list, setList] = useState<Sub[]>([]);
  const [add, setAdd] = useState('');
  const load = () => data.subs(find.trim().toLowerCase()).then(setList).catch(err);
  useEffect(() => { const t = setTimeout(load, 250); return () => clearTimeout(t); }, [find]);
  const done = (m: string) => { say(m); load(); onChange(); };
  const csv = async () => {
    const all = await data.allSubs().catch((e) => { err(e); return null; });
    if (!all) return;
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([['email;inscription;origine', ...all.map((x) => `${x.email};${x.created_at.slice(0, 10)};${x.source}`)].join('\n')], { type: 'text/csv' }));
    a.download = 'abonnes-newsletter.csv';
    a.click();
  };
  return (
    <>
      <h2 style={{ marginTop: 32 }}>Abonnés</h2>
      <section className="panel addform">
        <label>Ajouter des adresses<textarea rows={3} value={add} onChange={(e) => setAdd(e.target.value)} placeholder="une@adresse.fr, autre@adresse.fr" />
          <span className="muted small" style={{ fontWeight: 400 }}>Une par ligne ou séparées par des virgules. Seulement des personnes qui ont accepté de la recevoir. Une adresse désabonnée n'est pas réinscrite.</span></label>
        <div className="actions">
          <button className="btn" onClick={() => { const l = emails(add); if (!l.length) return say('Aucune adresse valable.'); data.addSubs(l).then(() => { setAdd(''); done(`${l.length} adresse${l.length > 1 ? 's' : ''} ajoutée${l.length > 1 ? 's' : ''}.`); }).catch(err); }}>Ajouter</button>
          <button className="btn ghost" onClick={csv}>Télécharger la liste (CSV)</button>
        </div>
      </section>
      <input value={find} onChange={(e) => setFind(e.target.value)} placeholder="Chercher une adresse" style={{ maxWidth: 320, margin: '16px 0' }} />
      <table className="table">
        <thead><tr><th>Adresse</th><th>Depuis</th><th>Origine</th><th></th></tr></thead>
        <tbody>{list.map((x) => (
          <tr key={x.email} className={x.subscribed ? '' : 'off'}>
            <td>{x.email}{x.subscribed ? null : <span className="muted small"> · désabonné</span>}</td>
            <td>{when(x.created_at)}</td><td>{x.source}</td>
            <td style={{ whiteSpace: 'nowrap' }}>
              {x.subscribed ? <button className="btn ghost" onClick={() => data.setSub(x.email, false).then(() => done('Désabonné.')).catch(err)}>Désabonner</button> : null}
              <button className="btn ghost" onClick={() => data.dropSub(x.email).then(() => done('Adresse effacée.')).catch(err)}>Effacer</button>
            </td>
          </tr>
        ))}</tbody>
      </table>
      {list.length === 200 ? <p className="muted small">Les 200 plus récentes : cherchez une adresse pour trouver les autres.</p> : null}
    </>
  );
}
