// Santé du jour : si quelque chose coince (moteur, coût de l'IA, erreurs de l'app, signalements), écrit le constat
// dans health.txt. Le workflow Dernière minute en fait alors un ticket GitHub, c'est-à-dire un e-mail au propriétaire du dépôt.
import { writeFileSync } from 'node:fs';
import { pool, q } from './db.js';

type Light = { area: string; problem: string | null };
try {
  const [{ health }] = await q<{ health: Light[] }>('select public.health() as health');
  const bad = health.filter((l) => l.problem);
  if (bad.length) writeFileSync('health.txt', bad.map((l) => `- **${l.area}** : ${l.problem}`).join('\n'));
  console.log(bad.length ? `Santé : ${bad.length} point(s) à regarder.` : 'Santé : tout va bien.');
} finally {
  await pool.end();
}
