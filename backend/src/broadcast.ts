// Newsletter et notifications push préparées dans le back office (Lecteurs > Newsletter, > Notifications push).
// Envoie celles dont l'heure est passée. Tourne avec la Dernière minute (toutes les 20 min) ou tout de suite
// avec « Envoyer maintenant ». E-mails : serveur d'envoi (SMTP) réglé dans Personnalisation > E-mails.
import './settings.js';
import nodemailer from 'nodemailer';
import { pool, q } from './db.js';
import { sendExpo } from './alerts.js';
import { brand, newsletter } from './mail-template.js';

const env = (k: string) => (process.env[k] ?? '').trim();
type B = { id: string; kind: 'mail' | 'push'; title: string; body: string };
type T = { target: string; token: string | null };

async function push(b: B) {
  const to = await q<T>('select * from broadcast_targets($1)', [b.id]);
  const { sent } = await sendExpo(to.map((t) => ({ to: t.target, title: b.title, body: b.body, sound: 'default', data: { broadcast: Number(b.id) } })));
  return { sent, failed: to.length - sent };
}

async function mail(b: B) {
  const [host, user, pass, address] = ['SMTP_HOST', 'SMTP_USER', 'SMTP_PASS_KEY', 'MAIL_SENDER_EMAIL'].map(env);
  if (!host || !user || !pass || !address) throw new Error("Serveur d'envoi pas réglé : back office > Personnalisation > E-mails.");
  const port = Number(env('SMTP_PORT') || 587);
  const app = env('PAGES_URL');
  const name = brand().name;
  // {titres} : les infos les plus importantes des dernières 24 h, jamais un sujet sensible.
  const titles = (await q<{ title: string }>(
    `select title from articles where status = 'published' and not sensitive and published_at > now() - interval '24 hours'
      order by importance desc, published_at desc limit 10`)).map((r) => r.title);
  const to = await q<T>('select * from broadcast_targets($1)', [b.id]);
  // shortcut: envoi un par un, quelques milliers d'adresses par passage (10 min) ; au-delà, passer par un service d'envoi en masse.
  const tr = nodemailer.createTransport({ host, port, secure: port === 465, auth: { user, pass }, pool: true });
  let sent = 0;
  for (const t of to) {
    const unsub = t.token ? `${app}?desabo=${t.token}` : app;
    const m = newsletter(b.body, titles, app, unsub);
    try {
      await tr.sendMail({ from: { name: env('MAIL_SENDER_NAME') || name, address }, to: t.target, subject: b.title.replaceAll('{nom}', name), html: m.html, text: m.text, list: { unsubscribe: unsub } });
      sent++;
    } catch (e) {
      console.log(`Newsletter : ${t.target.replace(/^(.).*@/, '$1…@')} refusée (${e instanceof Error ? e.message : e})`);
    }
  }
  tr.close();
  return { sent, failed: to.length - sent };
}

async function main() {
  const due = await q<B>('select id, kind, title, body from take_broadcasts()');
  if (!due.length) return console.log('Envois : rien de prévu.');
  for (const b of due) {
    try {
      const r = await (b.kind === 'mail' ? mail(b) : push(b));
      await q("update broadcasts set status = 'sent', sent = $2, failed = $3, sent_at = now() where id = $1", [b.id, r.sent, r.failed]);
      console.log(`Envois : « ${b.title} » ${r.sent} envoyé(s), ${r.failed} échec(s).`);
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      await q("update broadcasts set status = 'failed', error = $2, sent_at = now() where id = $1", [b.id, msg.slice(0, 300)]);
      console.log(`Envois : « ${b.title} » impossible : ${msg}`);
    }
  }
}

main().catch((e) => console.log('Envois :', e instanceof Error ? e.message : e)).finally(() => pool.end());
