// Modération autonome : à chaque passage de la Dernière minute, l'IA tranche les commentaires signalés.
// Masqué ou gardé, le signalement est classé et la décision part au journal (page Journal du back office).
// En cas de doute, l'IA laisse le signalement à l'équipe.
import { q } from './db.js';
import { cfg } from './config.js';
import { judgeComments, lightModel, usage } from './ai.js';

type Row = { id: string; text: string; article: string; reports: number };

/** Renvoie les décisions et les jetons consommés par la modération (comptés à part du reste du passage). */
export async function moderate(log: (...a: unknown[]) => void) {
  const none = { done: [], ai: null };
  if (!cfg.aiModeration()) return none;
  const rows = await q<Row>(
    `select c.id, c.text, a.title as article, count(r.id)::int as reports
       from comments c join reports r on r.comment_id = c.id and not r.resolved join articles a on a.id = c.article_id
      group by c.id, a.title order by min(r.created_at) limit 40`,
  );
  // Profils signalés : on juge le pseudo, jugé dans le même appel (article vide).
  const people = await q<Row>(
    `select p.id, coalesce(p.pseudo, '') as text, '' as article, count(*)::int as reports
       from profile_reports r join profiles p on p.id = r.profile_id
      group by p.id order by min(r.created_at) limit 20`,
  );
  const all = [...rows, ...people];
  if (!all.length) return none;
  const before = { calls: usage.calls, ...usage.light };
  const verdicts = await judgeComments(all.map((r, k) => ({ n: k + 1, text: r.text, article: r.article, reports: r.reports })));
  const ai = { calls: usage.calls - before.calls, input: usage.light.input - before.input, output: usage.light.output - before.output, model: lightModel() };
  const done: { text: string; decision: string; reason: string }[] = [];
  for (const v of verdicts) {
    const c = all[v.n - 1];
    if (!c || v.decision === 'unsure') continue;
    const why = `IA : ${v.reason}`.slice(0, 300);
    if (!c.article) {
      if (v.decision === 'hide') {
        await q(
          `with s as (select set_config('titre.reason', $2, true)) update profiles set pseudo = 'lecteur' || substr(md5(random()::text), 1, 6) from s where id = $1`,
          [c.id, why],
        );
      }
      await q('delete from profile_reports where profile_id = $1', [c.id]);
      done.push({ text: `pseudo « ${c.text} »`, decision: v.decision, reason: v.reason });
      log(`  ${v.decision === 'hide' ? '🚫 pseudo remplacé' : '✓ pseudo gardé'} : « ${c.text} » (${v.reason})`);
      continue;
    }
    // set_config(…, true) ne vaut que pour cette requête : la raison suit le changement jusqu'au journal.
    await q(
      `with s as (select set_config('titre.reason', $3, true)) update comments set status = $2 from s where id = $1 and status <> $2`,
      [c.id, v.decision === 'hide' ? 'hidden' : 'visible', why],
    );
    await q('update reports set resolved = true where comment_id = $1', [c.id]);
    done.push({ text: c.text, decision: v.decision, reason: v.reason });
    log(`  ${v.decision === 'hide' ? '🚫 masqué' : '✓ gardé'} : « ${c.text} » (${v.reason})`);
  }
  log(`Modération : ${rows.length} commentaire(s) et ${people.length} profil(s) signalé(s), ${done.length} tranché(s) par l'IA, ${all.length - done.length} laissé(s) à l'équipe (${ai.input + ai.output} jetons).`);
  return { done, ai };
}
