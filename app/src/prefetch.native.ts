// Préchargement en arrière-plan : le téléphone réveille l'app quand il le juge bon (souvent la nuit, en charge et en Wi-Fi)
// pour garder l'édition du jour et ses photos. Au réveil, l'app s'ouvre aussitôt, même sans réseau.
import * as BackgroundTask from 'expo-background-task';
import * as TaskManager from 'expo-task-manager';

const TASK = 'titre-edition';

TaskManager.defineTask(TASK, async () => {
  // Chargés ici, pas au démarrage : la personnalisation doit passer avant les écrans (Boot.tsx).
  const { bootBrand } = await import('./brand');
  await bootBrand().catch(() => {});
  const { loadEdition } = await import('./remote');
  await loadEdition(null, 30000);
});

// Toutes les 6 h au plus souvent : c'est le téléphone qui choisit le moment exact.
BackgroundTask.registerTaskAsync(TASK, { minimumInterval: 6 * 60 }).catch(() => {});
