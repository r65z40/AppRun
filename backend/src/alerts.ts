/**
 * Alertes « sujet suivi » : après chaque passage du moteur (édition, mise à jour, Dernière minute),
 * la base choisit les alertes à envoyer (fonction take_topic_alerts, réglée dans le back office)
 * et on les envoie par le service de notifications d'Expo (gratuit, sans clé).
 * Jamais d'alerte pour un sujet sensible : la base les écarte avant.
 */
import { q } from './db.js';

const EXPO = 'https://exp.host/--/api/v2/push/send';
type Alert = { token: string; title: string; body: string; topic: string; item: string };

export async function sendTopicAlerts(log: (...a: unknown[]) => void = console.log): Promise<number> {
  const rows = await q<Alert>('select * from take_topic_alerts()');
  if (!rows.length) return 0;
  const { sent, dead } = await sendExpo(rows.map((r) => ({
    to: r.token, title: r.title, body: r.body, sound: 'default', channelId: 'topics',
    data: { topic: r.topic, item: r.item },
  })), (m) => log(`Alertes sujets : ${m}`));
  log(`Alertes sujets : ${sent} envoyée(s) sur ${rows.length}${dead ? `, ${dead} téléphone(s) oublié(s)` : ''}.`);
  return sent;
}

/** Envoie des notifications par Expo, par paquets de 100. Les téléphones qui ont supprimé l'app sont oubliés. */
export async function sendExpo(msgs: { to: string; [k: string]: unknown }[], log: (m: string) => void = console.log) {
  const dead: string[] = [];
  let sent = 0;
  for (let i = 0; i < msgs.length; i += 100) {
    const batch = msgs.slice(i, i + 100);
    try {
      const res = await fetch(EXPO, { method: 'POST', headers: { 'content-type': 'application/json', accept: 'application/json' }, body: JSON.stringify(batch) });
      const out = (await res.json().catch(() => null)) as { data?: { status: string; details?: { error?: string } }[] } | null;
      (out?.data ?? []).forEach((t, k) => {
        if (t.status === 'ok') sent++;
        else if (t.details?.error === 'DeviceNotRegistered') dead.push(batch[k].to);
      });
    } catch (e) {
      log(`envoi impossible (${e instanceof Error ? e.message : e})`);
    }
  }
  if (dead.length) await q('select drop_push($1)', [dead]);
  return { sent, dead: dead.length };
}
