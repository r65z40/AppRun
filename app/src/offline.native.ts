// Dernière édition gardée sur le téléphone, pour l'afficher sans réseau (métro, avion).
import { File, Paths } from 'expo-file-system';

const file = () => new File(Paths.document, 'edition.json');

export async function saveOffline(s: string) {
  try { await file().write(s); } catch {}
}
export async function readOffline(): Promise<string | null> {
  try { const f = file(); return f.exists ? await f.text() : null; } catch { return null; }
}
